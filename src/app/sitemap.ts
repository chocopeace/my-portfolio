import type { MetadataRoute } from "next";
import { SITE_URL } from "@/constants/site";

export default function sitemap(): MetadataRoute.Sitemap {
    return [{ url: new URL("/", SITE_URL).href }];
}
