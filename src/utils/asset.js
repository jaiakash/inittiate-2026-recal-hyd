// Resolves a relative static asset path (e.g. "images/avatars/x.jpg") against
// the app's deployed base URL. Needed because pages now live at different URL
// depths (/, /attendee, /posters) -- a plain relative path like
// "images/inittiate_logo.png" would resolve differently depending on which
// page rendered it. Leaves absolute URLs (http://, https://, e.g. Gravatar)
// untouched.
export function asset(path) {
  if (!path) return path;
  if (/^https?:\/\//.test(path)) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
}
