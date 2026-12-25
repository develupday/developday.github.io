// 변경: 배포 도메인과 하위 경로를 canonical URL과 피드에서 공유한다.
export const siteUrl = (process.env.PAGES_URL || "http://localhost:3000").replace(/\/$/, "");
