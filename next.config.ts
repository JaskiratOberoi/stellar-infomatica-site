import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Next names two folders after the build. A new name each time makes the FTP deploy
  // delete the old ones, which fails (550) when the server no longer has them.
  generateBuildId: () => "site",
};

export default nextConfig;
