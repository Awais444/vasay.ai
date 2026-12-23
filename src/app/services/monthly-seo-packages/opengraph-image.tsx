import { brandOg, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Monthly SEO packages from Smart Solutions";

export default function OgImage() {
  return brandOg("Monthly SEO packages", "Services · SEO");
}
