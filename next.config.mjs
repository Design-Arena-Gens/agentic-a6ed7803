/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: {
      allowedOrigins: ["https://agentic-a6ed7803.vercel.app"]
    }
  }
};

export default nextConfig;
