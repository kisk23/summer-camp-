export function getStrapiURL() {
  const BASE_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL || "http://localhost:1337";
    return BASE_URL;
}