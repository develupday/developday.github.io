/** @type {import('next').NextConfig} */
const nextConfig = (() => {
    // ✅ GitHub Actions 환경에서 레포 정보로 basePath 자동 설정
    // - 유저 페이지: <username>.github.io  => basePath ""
    // - 프로젝트 페이지: <username>.github.io/<repo> => basePath "/<repo>"
    const repo = process.env.GITHUB_REPOSITORY?.split("/")[1] || "";
    const isUserPage = repo.endsWith(".github.io");
    const basePath = isUserPage ? "" : `/${repo}`;

    return {
        output: "export",
        trailingSlash: true,

        // ✅ GitHub Pages는 next/image 최적화 서버가 없으니 필수
        images: { unoptimized: true },

        // ✅ 프로젝트 페이지면 정적 리소스 경로도 basePath로 맞춰야 404 안남
        basePath,
        assetPrefix: basePath,

        // (선택) 빌드 로그 줄이기
        eslint: { ignoreDuringBuilds: true },
        typescript: { ignoreBuildErrors: false },
    };
})();

export default nextConfig;
