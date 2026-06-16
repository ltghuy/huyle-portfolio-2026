import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The scenes are heavily generated SVG art; unused-import lint noise from the
  // module-graph codegen shouldn't block production builds. TypeScript errors
  // are still enforced via `tsc` / the build's type checker.
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
