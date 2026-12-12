// The only file you need to edit to wire the site up.
window.SCAZY = {
  // Installer link. Pre-releases are skipped by /releases/latest, so beta builds link the tag directly.
  downloadUrl: "https://github.com/usmankhan-23/scazy-releases/releases/latest/download/Scazy-setup.exe",
  version: "v0.10.0 beta",
  // Free key from https://web3forms.com (enter your email, they send the key). Leave empty to use the mailto fallback.
  web3formsKey: "",
  // Where feedback is emailed if there is no key yet.
  fallbackEmail: "",
  // Pro payments (upgrade.html). NayaPay ID or phone number buyers send money to,
  // and the name they should see on it. Leave empty to hide the payment form.
  nayapayId: "",
  nayapayName: "",
  // Prices in rupees and days of Pro, docs/PLANS.md.
  plans: [
    { id: "month", label: "1 month", price: 299, days: 30 },
    { id: "semester", label: "Semester (4 months)", price: 999, days: 120 },
    { id: "year", label: "1 year", price: 2499, days: 365 }
  ]
};
