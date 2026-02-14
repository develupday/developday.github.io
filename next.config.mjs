/** @type {import('next').NextConfig} */
const nextConfig = {
    output: "export",
    images: { unoptimized: true },
    trailingSlash: true,

    // user/organization pages (developday.github.io)에서는 basePath/assetPrefix 쓰지 않음
    // basePath: "/developday.github.io",
    // assetPrefix: "/developday.github.io/",
};

export default nextConfig;
