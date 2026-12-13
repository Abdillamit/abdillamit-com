// Content from the repository for running without a database: the same
// projects and posts that `npm run seed` puts into Payload, shaped like
// Payload documents so the pages do not need to know the difference.

import fs from "node:fs/promises"
import path from "node:path"

import config from "@payload-config"
import { convertMarkdownToLexical, editorConfigFactory } from "@payloadcms/richtext-lexical"
import { cache } from "react"

import type { Locale } from "@/i18n/routing"
import { seedProjects } from "@/payload/seed-data"
import type { Post, Project } from "@/payload-types"

const blogDir = path.join(process.cwd(), "content/blog")

// The day the content was moved into the repository; stands in for
// createdAt and updatedAt, which only a database keeps
const contentDate = "2026-10-30T00:00:00.000Z"

export const localProjects = cache((locale: Locale): Project[] =>
  [...seedProjects]
    .sort((a, b) => a.order - b.order)
    .map((project, index) => {
      const text = project.content[locale]
      return {
        id: index + 1,
        title: project.title,
        slug: project.slug,
        order: project.order,
        tone: project.tone,
        company: "Mancho Devs",
        stack: project.stack,
        kind: text.kind,
        tagline: text.tagline,
        summary: text.summary,
        intro: text.intro,
        role: text.role || null,
        period: text.period || null,
        description: null,
        cover: null,
        gallery: [],
        highlights: text.highlights.map((item, row) => ({
          id: `${project.slug}-h${row}`,
          title: item.title,
          text: item.text,
        })),
        layers: text.layers.map((layer, row) => ({
          id: `${project.slug}-l${row}`,
          tag: project.layerTags[row] ?? "",
          title: layer.title,
          sub: layer.sub,
        })),
        links: project.links.map((link, row) => ({
          id: `${project.slug}-k${row}`,
          ...link,
        })),
        createdAt: contentDate,
        updatedAt: contentDate,
        _status: "published",
      }
    })
)

// Front matter of the posts: flat `key: value` lines
function parseMarkdown(source: string) {
  const match = source.replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  const meta: Record<string, string> = {}
  if (!match) return { meta, body: source.trim() }
  const [, head = "", body = ""] = match
  for (const line of head.split("\n")) {
    const colon = line.indexOf(":")
    if (colon === -1) continue
    meta[line.slice(0, colon).trim()] = line
      .slice(colon + 1)
      .trim()
      .replace(/^"(.*)"$/, "$1")
  }
  return { meta, body: body.trim() }
}

const readPostFile = async (locale: Locale, file: string) => {
  // A post without a translation falls back to Russian, like Payload does
  for (const dir of [locale, "ru"]) {
    try {
      return await fs.readFile(path.join(blogDir, dir, file), "utf8")
    } catch {
      continue
    }
  }
  return null
}

export const localPosts = cache(async (locale: Locale): Promise<Post[]> => {
  const files = (await fs.readdir(path.join(blogDir, "ru"))).filter(file => file.endsWith(".md"))
  const editorConfig = await editorConfigFactory.default({ config: await config })

  const posts: Post[] = []
  for (const [index, file] of files.entries()) {
    const source = await readPostFile(locale, file)
    if (!source) continue
    const slug = file.replace(/\.md$/, "")
    const { meta, body } = parseMarkdown(source)
    const publishedAt = new Date(meta.pubDate ?? contentDate).toISOString()
    posts.push({
      id: index + 1,
      title: meta.title ?? slug,
      description: meta.description || null,
      slug,
      publishedAt,
      content: convertMarkdownToLexical({ editorConfig, markdown: body }) as Post["content"],
      cover: null,
      createdAt: publishedAt,
      updatedAt: publishedAt,
      _status: "published",
    })
  }
  return posts.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
})
