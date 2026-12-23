/**
 * The receipt page is opened from a blob: URL, which the browser treats as part of this app: a script in it could read
 * the signed-in user's token. A receipt needs none, so this policy turns scripts off for it whatever the HTML contains.
 *
 * It goes ahead of the receipt's own markup because a policy only covers what comes after it.
 */
const POLICY = "default-src 'none'; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'";

export function lockReceiptHtml(html: string): string {
  return `<!DOCTYPE html><meta charset="UTF-8"><meta http-equiv="Content-Security-Policy" content="${POLICY}">${html}`;
}
