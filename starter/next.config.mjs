/** @type {import('next').NextConfig} */
const nextConfig = {
  // Compile `@ohhwells/bridge/site` (RSC shell shipped as source) and keep client boundaries.
  transpilePackages: ["@ohhwells/bridge"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
