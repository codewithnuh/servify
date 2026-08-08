/**
 * Client-safe formatter for the downloadable codes.txt file.
 * Kept free of node imports and "server-only" so client components
 * can build the download content without crossing the boundary.
 */
export function formatCodesFile(email: string, codes: string[]): string {
  const lines = [
    "SERVIFY — RECOVERY CODES",
    "=========================",
    "",
    `Account email: ${email}`,
    `Generated on: ${new Date().toLocaleString("en-GB")}`,
    "",
    "Keep this file somewhere safe and private.",
    "",
    "How these work:",
    "  • Log in with your email and password as usual.",
    "  • If you ever can't use your password (forgot it or the",
    "    session expired), sign in on the login page with one of",
    "    these codes instead.",
    "  • Each code works exactly ONCE, then it is permanently used.",
    "  • When every code has been used, you must log in with your",
    "    password and regenerate a new set from your account page.",
    "",
    "Your codes:",
    "",
    ...codes.map((code) => `  ${code}`),
    "",
    "────────────────────────────",
    "Do not share these codes with anyone. Anyone who has them",
    "can access your account.",
  ];
  return lines.join("\n");
}
