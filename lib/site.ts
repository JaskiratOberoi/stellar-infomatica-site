export const SUPPORT_EMAIL = "support@stellarinfomatica.com";
export const DEMO_MAILTO = `mailto:${SUPPORT_EMAIL}?subject=Demonstration%20request%20%E2%80%94%20Stellar%20Infomatica`;

/* Short product names for tabs and tight spaces. */
export const shortName = (name: string) =>
  name === "Stock Management System" ? "SMS" : name.replace(/^Stellar /, "");
