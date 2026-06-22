/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // 1. Tambahkan ini di baris paling luar untuk mengaktifkan mode HTML statis
  images: {
    unoptimized: true, // 2. Tambahkan ini agar Next.js tidak error saat nge-render gambar eksternal di hosting biasa
    remotePatterns: [
      {
        hostname: "portfolio-image-store.s3.ap-south-1.amazonaws.com",
      },
      {
        hostname: "res.cloudinary.com",
      },
    ],
  },
};

export default nextConfig;