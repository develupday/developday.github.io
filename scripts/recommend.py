"""공개된 글의 제목·요약·태그만 임베딩하고 관련 글 ID만 반환한다."""
import hashlib
import json
import os
from pathlib import Path
import shutil
import sys
from urllib.request import urlopen

import numpy as np
from onnxruntime import InferenceSession, SessionOptions
from tokenizers import Tokenizer

BASE = "https://huggingface.co/Xenova/paraphrase-multilingual-MiniLM-L12-v2/resolve/2c4055b12046f11709e9df2c122e59ffbdc2f900/"
CACHE = Path(os.environ.get("MODEL_DIR", ".models"))


def asset(name, checksum):
    CACHE.mkdir(exist_ok=True)
    path = CACHE / Path(name).name
    if not path.exists():
        tmp = path.with_suffix(".tmp")
        with urlopen(BASE + name, timeout=90) as response, tmp.open("wb") as out:
            shutil.copyfileobj(response, out)
        tmp.replace(path)
    with path.open("rb") as file:
        if hashlib.file_digest(file, "sha256").hexdigest() != checksum:
            raise ValueError(f"Unexpected model file: {path.name}")
    return str(path)


def encode(texts):
    tokenizer = Tokenizer.from_file(asset("tokenizer.json", "b60b6b43406a48bf3638526314f3d232d97058bc93472ff2de930d43686fa441"))
    tokenizer.enable_truncation(max_length=128)
    tokenizer.enable_padding()
    options = SessionOptions()
    options.intra_op_num_threads = 2
    model = InferenceSession(asset("onnx/model_quantized.onnx", "66fc00f5f29afcaff34092e1bdd20008ca3918265a82fb9695a551e510cc4ebc"),
                             options, providers=["CPUExecutionProvider"])
    batches = []
    for start in range(0, len(texts), 16):
        batch = tokenizer.encode_batch(texts[start:start+16])
        ids = np.array([item.ids for item in batch], dtype=np.int64)
        mask = np.array([item.attention_mask for item in batch], dtype=np.int64)
        hidden, = model.run(None, {"input_ids": ids, "attention_mask": mask, "token_type_ids": np.zeros_like(ids)})
        pooled = (hidden * mask[:, :, None]).sum(axis=1)
        batches.append(pooled / np.maximum(np.linalg.norm(pooled, axis=1, keepdims=True), 1e-9))
    return np.concatenate(batches)


posts = json.load(sys.stdin)
vectors = encode([p["text"] for p in posts])
scores = vectors @ vectors.T
output = {}
for i, row in enumerate(scores):
    candidates = [posts[j]["url"] for j in np.argsort(-row) if j != i and row[j] >= 0.30]
    output[posts[i]["url"]] = candidates[:3]
json.dump(output, sys.stdout, ensure_ascii=False)
