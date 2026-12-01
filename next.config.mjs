/** @type {import('next').NextConfig} */
const nextConfig = {
  // Force metadata to be rendered in <head> for all user agents.
  // This avoids streamed metadata blocks appearing later in the body.
  htmlLimitedBots: /.*/,
  // Blog files are read at runtime when pages regenerate.
  outputFileTracingIncludes: {
    "/*": ["./content/blog/**/*"],
  },
};

export default nextConfig;
