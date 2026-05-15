/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "randomuser.me",
      },
      {
        protocol: "https",
        hostname: "encrypted-tbn0.gstatic.com",
      },
      {
        protocol: "https",
        hostname: "www.birlaopenminds.com",
      },
      {
        protocol: "https",
        hostname: "xavo.com",
      },
      {
        protocol: "https",
        hostname: "cdn-attachments.timesofmalta.com",
      },
    ],
  },
};

export default nextConfig;