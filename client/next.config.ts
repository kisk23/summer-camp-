import type { NextConfig } from "next";

const nextConfig: NextConfig = { 
  sassOptions: {
    silenceDeprecations: ['legacy-js-api', 'import'],
  },
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "1337",
        pathname: "/uploads/**/*",
      }
    ],
    // Add this to allow localhost images in development
    dangerouslyAllowSVG: true,
    unoptimized: process.env.NODE_ENV === 'development', // Optional: speeds up dev
  }
};

export default nextConfig;