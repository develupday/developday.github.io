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
