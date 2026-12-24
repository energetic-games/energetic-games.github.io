/** @type {(phase: string) => import('next').NextConfig} */
export default function nextConfig(phase) {
  const isDev = phase === "phase-development-server";

  return {
    // Keep dev server isolated in .next-dev so it never collides with `next build` (.next -> ./out).
    ...(isDev ? { distDir: ".next-dev" } : {}),
    output: isDev ? undefined : "export",
    trailingSlash: true,
    images: {
      unoptimized: true,
    },
  };
}
