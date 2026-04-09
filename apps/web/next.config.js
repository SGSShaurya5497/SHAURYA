/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@tessella/ui", "@tessella/types"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

module.exports = nextConfig;
