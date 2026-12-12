import createMDX from "@next/mdx";

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["ts", "tsx", "mdx"],
  devIndicators: false,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "i.ytimg.com" },
      { protocol: "https", hostname: "img.youtube.com" },
      { protocol: "https", hostname: "i.vimeocdn.com" },
      { protocol: "https", hostname: "drive.google.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
    ],
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/seedance', destination: 'https://seedance-field-guide.vercel.app/seedance' },
        { source: '/seedance/:path*', destination: 'https://seedance-field-guide.vercel.app/seedance/:path*' },
        { source: '/miniarborpress', destination: 'https://miniarborpress.vercel.app/miniarborpress/' },
        { source: '/miniarborpress/:path*', destination: 'https://miniarborpress.vercel.app/miniarborpress/:path*' },
      ],
    };
  },
};

const withMDX = createMDX();

export default withMDX(nextConfig);
