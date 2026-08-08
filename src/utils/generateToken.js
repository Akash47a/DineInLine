/**
 * Generates a unique 6-character alphanumeric order token prefixed with DL-
 * Example: DL-A4829X
 */
export function generateToken() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let token = '';
  for (let i = 0; i < 6; i++) {
    token += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `DL-${token}`;
}
