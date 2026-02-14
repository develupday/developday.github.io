/** @type {import('next').NextConfig} */
const nextConfig = {
    output: "export",
    images: { unoptimized: true },
    trailingSlash: true,

    // ✅ GitHub Pages(user site: developday.github.io)에서는 basePath/assetPrefix 쓰지 않는다.
    // basePath: "/developday.github.io",
    // assetPrefix: "/developday.github.io/",
};

export default nextConfig;
