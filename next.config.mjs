// 변경: 프로젝트 Pages는 하위 경로, 로컬과 독립 도메인은 루트에서 서비스한다.
const basePath = process.env.PAGES_BASE_PATH ?? "";

/** @type {import('next').NextConfig} */
const nextConfig = {
    basePath,
    output: "export",
    images: { unoptimized: true },
    trailingSlash: true,
    devIndicators: false,
};

export default nextConfig;
