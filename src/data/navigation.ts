export const navLinks = [
  { href: "#projects", label: "Projects" },
  { href: "#philosophy", label: "Philosophy" },
  { href: "#stack", label: "Stack" },
  { href: "#contact", label: "Contact" },
] as const;

export const legalLinks = [
  {
    app: "QuickReceipt",
    privacy: "/privacy/quickreceipt",
    terms: "/terms/quickreceipt",
  },
  {
    app: "DriverWatch NYC",
    privacy: "/privacy/driverwatch-nyc",
    terms: "/terms/driverwatch-nyc",
  },
  {
    app: "FinishDose",
    privacy: "/privacy/finishdose",
    terms: "/terms/finishdose",
  },
] as const;
