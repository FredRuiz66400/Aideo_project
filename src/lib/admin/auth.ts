export function isAdminApiRequest(request: Request): boolean {
  const expected = process.env.AIDEO_ADMIN_API_KEY;
  if (!expected) return false;
  const provided = request.headers.get("x-admin-key");
  return Boolean(provided && provided === expected);
}
