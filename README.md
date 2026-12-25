# Developday 개발 노트

[GitHub Pages](https://develupday.github.io/developday.github.io/)에서 저장소의 MDX 노트와 [Developday Stories](https://blog.developday.com/) 공개 글을 함께 검색한다. Stories 글을 누르면 운영 사이트의 원문으로 이동한다.

## 로컬 실행

Node.js 24와 npm을 사용한다.

```sh
npm ci
npm run sync
npm run dev
```

처음 실행할 때 동기화를 생략하면 저장소 글만 보인다. 이전에 동기화했다면 마지막으로 만든 색인을 사용한다. 개발 서버를 다시 시작하면 바뀐 색인을 읽는다.

## 글 관리

- GitHub 노트는 `content/posts/*.mdx`에 작성한다. 파일 이름이 글 주소가 된다. 머리말에 title, date(YYYY-MM-DD), summary, tags를 넣는다. 이전 주소는 aliases 배열로 유지할 수 있다. 신뢰할 수 있는 저장소 파일만 MDX로 렌더링한다.
- Stories 글은 운영 사이트에서 관리한다. 동기화 시 인증 없이 공개 목록의 첫 페이지를 한 번 요청한다. 최신 100편 안에서 PUBLIC, PUBLISHED이고 발행 시각이 지난 글만 포함한다. 전체 글은 상단 Stories 링크에서 볼 수 있다.
- API 응답에는 본문과 작성자 정보도 들어 있다. 색인에는 ID, 제목, 요약, 태그, 발행 시각, 출처만 남긴다. 생성한 `content/stories.json`은 Git에 커밋하지 않는다.
- GitHub 노트만 담은 [JSON Feed](https://develupday.github.io/developday.github.io/feed.json)를 빌드할 때 생성한다. Stories에서 역방향으로 표시하려면 배포 후 이 주소를 구독하고 items의 url, title, content_text, date_published, tags를 사용한다. Stories 원문을 피드에 다시 넣지 않는다.

## 검증과 배포

```sh
npm run check
npm run sync
export PAGES_BASE_PATH=/developday.github.io
export PAGES_URL=https://develupday.github.io/developday.github.io
npm run build
node scripts/verify-export.mjs
```

루트 도메인에서는 PAGES_BASE_PATH를 비워 둔다. PAGES_URL은 하위 경로까지 포함하며 끝에 슬래시를 붙이지 않는다. 정적 결과물은 out에 생성된다.

GitHub Actions는 main 변경 시, 수동 실행 시(main), 6시간 간격으로 동기화와 빌드를 실행한다. Pages 설정에서 실제 배포 경로를 받는다. 검사나 동기화에 실패하면 배포 단계가 실행되지 않는다. 글을 비공개로 전환한 경우 이전에 공개된 제목과 요약이 다음 성공한 배포까지 남을 수 있다. 즉시 갱신하려면 main에서 Developday Pages 워크플로를 수동 실행하고 성공 여부를 확인한다.

## 추천, 탐색과 실습

Python 3.12 환경에서 다음 명령으로 추천 데이터를 생성한다. 모델 파일은 첫 실행에 내려받고 고정된 체크섬을 검증한다. 배포 시 Actions 캐시를 사용한다.

```sh
python3 -m pip install -r scripts/requirements.txt
npm run sync
npm run recommend
npm run build
```

- 다국어 paraphrase-multilingual-MiniLM-L12-v2의 Xenova ONNX 양자화 모델로 제목, 요약과 태그를 임베딩한다. 각 글에서 자기 자신을 제외하고 코사인 유사도가 0.30 이상인 상위 세 편을 추천한다. 모델과 벡터는 브라우저로 전송하지 않는다.
- 질문형 검색은 브라우저에서 정확한 단어 일치를 먼저 검사하고, 실패하면 한국어 조사와 기술 용어 사전을 사용해 관련도 순으로 정렬한다. 외부 질문 전송은 없다.
- 공개 저장소, 기술별 학습 순서, 코드 실습은 lib/discovery.ts의 태그와 자동 매칭된다. 실습실은 examples의 같은 파일을 실행하고 읽기 전용 소스로 표시한다.
- 작업 브랜치와 main 모두 정적 내보내기 후 Chromium 1440·320px 및 WebKit 390px 테스트를 진행한다. QA_URL은 마지막 슬래시를 포함한 테스트 사이트의 주소다. 스크린샷은 pages-screens 아티팩트로 7일 보관한다. main에서만 배포한다.

## Stories 측 연결

integration/GitHubNotes.tsx는 Next.js 서버 컴포넌트다. Stories의 서버 레이아웃이나 글 상세 서버 페이지에서 Suspense로 감싸고 tags에 해당 글의 태그를 전달한다. GitHub의 고정 도메인과 노트 경로만 허용하며 일치하는 태그가 많은 글부터 세 편을 노출한다. 피드는 15분마다 재검증하고 실패 시 노트 홈과 실습실 링크만 표시한다. 원본 글과 댓글은 양쪽에서 각각 관리한다.

2026-12-25 최초 배포 예외로 20시 37분 KST에 대조한 16편의 공개 색인을 사용한다. push 시 일시 연결 장애가 두 번 이어진 경우에만 원본 해시와 시각을 확인한다. 21시 37분 KST에 만료된다. 정기 갱신과 수동 실행에서는 예외를 적용하지 않는다.
