/**
 * Encode text into a URL-safe hash (reversible encoding, not encryption).
 * Safe for URLs, query params, localStorage, DB. Works in browser + Node.
 */

/**
 * Encode text into a URL-safe hash
 * @param {string} text - Original text (supports Unicode e.g. emoji)
 * @returns {string} URL-safe Base64 string
 */
export function encodeHash(text) {
  // Step 1: UTF-8 encode
  const utf8Bytes = new TextEncoder().encode(text);

  // Step 2: Convert to Base64 (chunked to avoid call stack size with large input)
  let binary = '';
  for (let i = 0; i < utf8Bytes.length; i++) {
    binary += String.fromCharCode(utf8Bytes[i]);
  }
  let base64 = typeof btoa !== 'undefined' ? btoa(binary) : Buffer.from(binary, 'binary').toString('base64');

  // Step 3: Make URL safe
  return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/**
 * Decode hash back to original text
 * @param {string} hash - URL-safe Base64 string from encodeHash
 * @returns {string} Original text
 */
export function decodeHash(hash) {
  // Step 1: Revert URL-safe Base64
  let base64 = hash.replace(/-/g, '+').replace(/_/g, '/');

  // Step 2: Pad Base64 if needed
  while (base64.length % 4) {
    base64 += '=';
  }

  // Step 3: Decode Base64
  const binary = typeof atob !== 'undefined' ? atob(base64) : Buffer.from(base64, 'base64').toString('binary');
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));

  // Step 4: UTF-8 decode
  return new TextDecoder().decode(bytes);
}
