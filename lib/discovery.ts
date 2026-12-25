import type { Post } from "./catalog";

export const repository = "https://github.com/develupday/developday.github.io";
export const projects = [
    { name: "Developday", summary: "Next.js 정적 사이트 · React 실습 · 다국어 문장 추천",
        url: repository, tags: ["react", "nextjs", "github-pages", "blog", "정적 리소스", "캐시"] },
    { name: "RESTful Web Service", summary: "REST와 SOAP의 통신 방식 비교, HTTP와 서비스 설계",
        url: "https://github.com/develupday/restful-web-service/tree/main/chapter_1",
        tags: ["http", "msa", "jwt", "oauth", "세션", "아키텍처"] },
    { name: "Codezero", summary: "Jekyll과 Chirpy로 구성한 이전 GitHub Pages 블로그",
        url: "https://github.com/develupday/codezero.github.io", tags: ["github-pages", "blog", "정적 리소스"] },
];

export const labs = [
    { id: "keys", title: "목록에서 첫 주문을 지우면?", file: "OrderKeys.tsx", tags: ["key", "리스트 렌더링"] },
    { id: "clock", title: "같은 주문, 다른 날짜", file: "OrderTime.tsx", tags: ["시간대", "하이드레이션"] },
    { id: "focus", title: "삭제 후 키보드 포커스 복원", file: "RestoreFocus.tsx", tags: ["포커스 관리", "키보드 접근성"] },
];

export const tracks = [
    { name: "React", steps: [
        ["상태와 컴포넌트", "useState", "key"], ["입력과 접근성", "포커스 관리", "한글 입력", "금액 입력"],
        ["렌더링과 시간대", "시간대", "하이드레이션"], ["서버 데이터", "TanStack Query", "useEffect"],
    ] },
    { name: "백엔드", steps: [
        ["인증과 세션", "JWT", "세션"], ["데이터베이스", "PostgreSQL", "인덱스"],
        ["서비스 경계", "MSA", "아키텍처"], ["파일 저장", "S3", "파일 업로드"],
    ] },
    { name: "배포와 운영", steps: [
        ["정적 배포", "github-pages", "정적 리소스"], ["UI 패키지", "Storybook"],
        ["무중단 배포", "Kubernetes"], ["장애 추적", "OpenTelemetry", "모니터링"],
    ] },
];

export function hasTopic(post: Post, topics: string[]) {
    return topics.some(topic => post.tags.some(tag => tag.toLowerCase() === topic.toLowerCase()));
}
