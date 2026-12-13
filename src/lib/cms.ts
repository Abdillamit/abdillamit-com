// Whether the site has a database. Without DATABASE_URI and PAYLOAD_SECRET
// the pages read the starting content from the repository
// (src/payload/seed-data.ts and content/blog), the admin panel is off and
// the contact page shows only direct contacts.
export const hasCms = Boolean(process.env.DATABASE_URI && process.env.PAYLOAD_SECRET)
