import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";
import { createRequire } from "node:module";
import { renderToStaticMarkup } from "react-dom/server";

// 변경: Stories에 복사할 독립 서버 컴포넌트를 실제 React로 렌더링한다.
const source = readFileSync("integration/GitHubNotes.tsx", "utf8");
const { outputText } = ts.transpileModule(source, {
    compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
});
function adapter(fetcher) {
    const exports = {};
    new Function("exports", "require", "fetch", outputText)(exports, createRequire(import.meta.url), fetcher);
    return exports;
}

const root = "https://develupday.github.io/developday.github.io/";
function note(slug, tags = []) {
    const url = root + "posts/" + slug + "/";
    return { id: url, url, title: slug, tags };
}

test("역방향 피드에서 외부 주소·중복·변조 항목 제거", () => {
    const valid = note("time-zone");
    const items = [valid, valid, note("../admin"), { ...valid, id: "foo" }, { url: "https://example.org/test/" }];
    assert.deepEqual(adapter().parseNotes({ items }), [{ title: valid.title, url: valid.url, tags: [] }]);
});

test("역방향 피드에서 태그 일치 우선순위 및 장애 시 기본 링크 확인", async () => {
    const items = [note("first"), note("second", ["React"])];
    const notes = adapter(async () => Response.json({ items }));
    const html = renderToStaticMarkup(await notes.default({ tags: ["react"] }));
    assert(html.indexOf("second") >= 0 && html.indexOf("second") < html.indexOf("first"));
    const offline = adapter(async () => new Response(null, { status: 503 }));
    const fallback = renderToStaticMarkup(await offline.default({}));
    assert(fallback.includes(root + "labs/") && !fallback.includes("/posts/"));
});
