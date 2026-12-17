// Upload an image and set it as an article's cover.
// Usage: node --env-file=.env.local scripts/set-post-cover.mjs <post-slug> <image-file> "<alt text>"
import { createReadStream } from "node:fs";
import { basename } from "node:path";
import { createClient } from "@sanity/client";

const [slug, file, alt] = process.argv.slice(2);
if (!slug || !file || !alt) { console.error('Usage: set-post-cover.mjs <slug> <file> "<alt>"'); process.exit(1); }
const client = createClient({ projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID, dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production", token: process.env.SANITY_API_WRITE_TOKEN, apiVersion: "2025-01-01", useCdn: false });
const asset = await client.assets.upload("image", createReadStream(file), { filename: basename(file) });
const id = await client.fetch(`*[_type=="post" && slug.current==$slug][0]._id`, { slug });
if (!id) { console.error("No post with slug", slug); process.exit(1); }
await client.patch(id).set({ coverImage: { _type: "image", asset: { _type: "reference", _ref: asset._id }, alt } }).commit();
console.log(`Cover set on ${id}: ${asset.url}`);
