// Rewrites Cloudinary URLs to ImageKit URLs.
// Requires Cloudinary to be added as a web server origin in ImageKit dashboard.
//
// Setup in ImageKit:
//   1. Go to External Storage > Add Origin
//   2. Origin type: "Web Server"
//   3. Base URL: https://res.cloudinary.com/<your_cloud_name>
//   4. Save, then attach this origin to your URL endpoint
//
// After that, a Cloudinary URL like:
//   https://res.cloudinary.com/abc123/image/upload/v1/menu/cake.jpg
// becomes:
//   https://ik.imagekit.io/your_id/image/upload/v1/menu/cake.jpg

const IMAGEKIT_URL_ENDPOINT = process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT || "";

export function rewriteImageUrl(url: string | null | undefined): string {
  if (!url) return "";

  // Already an ImageKit URL — no change needed
  if (url.includes("ik.imagekit.io")) return url;

  // Rewrite Cloudinary URLs
  const cloudinaryMatch = url.match(/https?:\/\/res\.cloudinary\.com\/[^/]+(\/.*)/);
  if (cloudinaryMatch && IMAGEKIT_URL_ENDPOINT) {
    return IMAGEKIT_URL_ENDPOINT + cloudinaryMatch[1];
  }

  // Supabase storage or any other URL — return as-is
  return url;
}
