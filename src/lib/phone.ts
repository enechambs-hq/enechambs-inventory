/**
 * A Nigerian number the way staff type it: 0XXXXXXXXXX.
 *
 * The API stores customer phones as +234XXXXXXXXXX, so a saved customer picked in the sale form arrives in that shape
 * while the form only takes 11 digits. Anything that is not a full +234 number is returned as its bare digits, for the
 * form's own check to judge.
 */
export function toLocalPhone(raw: string | null | undefined): string {
  const digits = (raw ?? '').replace(/\D/g, '');
  const national = /^234([1-9]\d{9})$/.exec(digits);
  return national ? `0${national[1]}` : digits;
}
