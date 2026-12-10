import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/es",
        destination: "/",
        permanent: true,
      },
      {
        source: "/es/:path*",
        destination: "/:path*",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/",
          destination: "/es",
        },
        {
          source:
            "/:path((?!en(?:/|$)|es(?:/|$)|_next(?:/|$)|api(?:/|$)|images(?:/|$)|favicon\\.ico$|robots\\.txt$|sitemap\\.xml$).*)",
          destination: "/es/:path",
        },
      ],
    };
  },
};

export default nextConfig;
