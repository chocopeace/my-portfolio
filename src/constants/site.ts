const defaultSiteUrl = process.env.NODE_ENV === "production"
    ? "https://my-portfolio-lyart-mu-20.vercel.app"
    : "http://localhost:3005";

export const SITE_URL = new URL(process.env.SITE_URL ?? defaultSiteUrl);
