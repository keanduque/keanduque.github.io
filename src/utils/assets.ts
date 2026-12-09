export function getImage(path?: string | null): string {
  if (!path) return "";

  // External images, including Sanity CDN
  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  const base = import.meta.env.BASE_URL;

  // Already resolved paths
  if (path.startsWith(base) || path.startsWith("/")) {
    return path;
  }

  // Paths that already include the portfolio directory
  if (path.startsWith("portfolio/")) {
    return `${base}${path}`;
  }

  // Local portfolio images
  return `${base}portfolio/${path}`;
}
