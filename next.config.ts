import { withPayload } from "@payloadcms/next/withPayload"
import type { NextConfig } from "next"
import createNextIntlPlugin from "next-intl/plugin"

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts")

// Images from the bucket's public address may go through next/image
const mediaHost = (() => {
  try {
    return process.env.S3_PUBLIC_URL
      ? new URL(process.env.S3_PUBLIC_URL)
      : undefined
  } catch {
    return undefined
  }
})()

const hasDatabase = Boolean(process.env.DATABASE_URI && process.env.PAYLOAD_SECRET)

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Without a database the posts are read from content/blog at run time
  outputFileTracingIncludes: { "/**": ["./content/blog/**/*"] },
  // The old Gatsby site had a separate resume page; it is now part of About
  async redirects() {
    return [
      // Without a database there is no admin panel (see src/lib/cms.ts)
      ...(hasDatabase
        ? []
        : [{ source: "/admin/:path*", destination: "/", permanent: false }]),
      { source: "/resume", destination: "/en/about#resume", permanent: true },
      {
        source: "/:locale(ru|en|ky)/resume",
        destination: "/:locale/about#resume",
        permanent: true,
      },
    ]
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: mediaHost
      ? [
          {
            protocol: mediaHost.protocol.replace(":", "") as "http" | "https",
            hostname: mediaHost.hostname,
          },
        ]
      : [],
  },
}

export default withPayload(withNextIntl(nextConfig), {
  devBundleServerPackages: false,
})
