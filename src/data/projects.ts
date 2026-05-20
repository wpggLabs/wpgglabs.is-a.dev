export type Project = {
  id: string;
  name: string;
  description: string;
  identity: string;
  stack: string[];
  platforms: string[];
  status: string;
  index: string;
};

export const projects: Project[] = [
  {
    id: "quickreceipt",
    name: "QuickReceipt",
    identity: "receipt utility",
    description: "Clean receipt PDFs from mobile.",
    stack: ["Expo", "React Native", "RevenueCat"],
    platforms: ["iOS", "Android"],
    status: "live",
    index: "01",
  },
  {
    id: "driverwatch-nyc",
    name: "DriverWatch NYC",
    identity: "monitoring app",
    description: "TLC status and push monitoring.",
    stack: ["Expo", "Supabase", "TypeScript"],
    platforms: ["iOS", "Android"],
    status: "active build",
    index: "02",
  },
  {
    id: "finishdose",
    name: "FinishDose",
    identity: "reminder app",
    description: "Offline-first reminder loop.",
    stack: ["Capacitor", "TypeScript"],
    platforms: ["iOS", "Android", "Web"],
    status: "hardening",
    index: "03",
  },
  {
    id: "meteor-shield",
    name: "Meteor Shield",
    identity: "game prototype",
    description: "Arcade defense experiment.",
    stack: ["Phaser", "TypeScript"],
    platforms: ["Web"],
    status: "prototype",
    index: "04",
  },
];
