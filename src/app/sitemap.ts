import type { MetadataRoute } from "next"

import { routing } from "@/i18n/routing"
import { getSlugs } from "@/lib/payload"
import { siteUrl } from "@/lib/site"

// Every page in every language, so search engines find the projects and posts
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, posts] = await Promise.all([getSlugs("projects"), getSlugs("posts")])

  const paths = [
    { path: "", lastModified: undefined },
    { path: "/projects", lastModified: undefined },
    { path: "/about", lastModified: undefined },
    { path: "/blog", lastModified: undefined },
    { path: "/contact", lastModified: undefined },
    ...projects.map(({ slug, updatedAt }) => ({ path: `/projects/${slug}`, lastModified: updatedAt })),
    ...posts.map(({ slug, updatedAt }) => ({ path: `/blog/${slug}`, lastModified: updatedAt })),
  ]

  return paths.flatMap(({ path, lastModified }) =>
    routing.locales.map(locale => ({
      url: `${siteUrl}/${locale}${path}`,
      lastModified: lastModified ?? undefined,
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map(other => [other, `${siteUrl}/${other}${path}`]),
        ),
      },
    })),
  )
}
