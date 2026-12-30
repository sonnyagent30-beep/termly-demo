/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static: no server, no database, no payments, no login.
  output: "export",
  // Must match the repository name the site is deployed under.
  // A mismatch returns HTTP 200 with no stylesheet at all.
  basePath: "/termly-demo",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
