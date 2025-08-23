/** @type {import('next').NextConfig} */
const nextConfig = {
     experimental: {
    serverActions: {
      bodySizeLimit: '10mb',
    },
  },
  reactStrictMode: true,
  images: {
    domains: ["res.cloudinary.com"], // Cloudinary এর hostname
  },
};

export default nextConfig;
