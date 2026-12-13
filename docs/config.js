// The only file you need to edit to wire the site up.
window.SCAZY = {
  // Installer link. Pre-releases are skipped by /releases/latest, so beta builds link the tag directly.
  downloadUrl: "https://github.com/usmankhan-23/scazy-releases/releases/latest/download/Scazy-setup.exe",
  // Fallback shown if GitHub can't be reached. main.js replaces it with the newest release tag by itself.
  version: "v0.18.0",
  // Free key from https://web3forms.com (enter your email, they send the key). Leave empty to use the mailto fallback.
  web3formsKey: "",
  // Where feedback is emailed if there is no key yet.
  fallbackEmail: "",
  // Pro payments (upgrade.html): buyers pay on NayaPay, then send the receipt on
  // WhatsApp. Feedback also goes to WhatsApp while web3formsKey is empty.
  whatsapp: "923209442741",
  nayapayId: "+92 320 9442741",
  nayapayName: "Muhammad Usman Khan",
  // Prices in rupees and days of Pro, docs/PLANS.md.
  plans: [
    { id: "month", label: "1 month", price: 299, days: 30 },
    { id: "semester", label: "Semester (4 months)", price: 999, days: 120 },
    { id: "year", label: "1 year", price: 2499, days: 365 }
  ]
};
