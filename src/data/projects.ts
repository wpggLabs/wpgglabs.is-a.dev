export type Project = {
  id: string;
  name: string;
  description: string;
  stack: string[];
  index: string;
};

export const projects: Project[] = [
  {
    id: "quickreceipt",
    name: "QuickReceipt",
    description:
      "Privacy-first receipt maker for rideshare drivers and businesses.",
    stack: ["Expo", "React Native", "RevenueCat"],
    index: "01",
  },
  {
    id: "driverwatch-nyc",
    name: "DriverWatch NYC",
    description:
      "NYC TLC monitoring utility with alerts, renewals, and exam prep.",
    stack: ["Expo", "Supabase", "TypeScript"],
    index: "02",
  },
  {
    id: "finishdose",
    name: "FinishDose",
    description:
      "Minimal medicine reminder focused on simplicity and privacy.",
    stack: ["Vite", "Capacitor"],
    index: "03",
  },
  {
    id: "meteor-shield",
    name: "Meteor Shield",
    description:
      "Experimental sci-fi arcade defense game built with Phaser.",
    stack: ["Phaser", "TypeScript"],
    index: "04",
  },
];
