export type PackageCategory =
  | "Car Ownership"
  | "Car Rental"
  | "Bikes"
  | "Wireless OBD & Voice";

export interface TrackerPackage {
  slug: string;
  name: string;
  type: string;
  categories: PackageCategory[];
  price: number;
  amc: number;
  taxIncluded: true;
  installation: "Hardwired" | "Plug & Play (OBD-II)" | "Hardwired + Cabin Mic";
  vehicleType: "Car / SUV" | "Motorcycle" | "Car / SUV (OBD-II)";
  isFlagship?: boolean;
  image: string;
  shortDesc: string;
  highlights: string[];
  comparison: {
    geofence: string;
    voice: string;
    engineKill: string;
    reports: string;
    recovery: string;
  };
  features: string[];
}

export const PACKAGE_FILTERS: readonly ("All" | PackageCategory)[] = [
  "All",
  "Car Ownership",
  "Car Rental",
  "Bikes",
  "Wireless OBD & Voice",
] as const;

export const PACKAGES: TrackerPackage[] = [
  {
    slug: "rmt-rental",
    name: "RMT Rental",
    type: "Rental",
    categories: ["Car Rental"],
    price: 15000,
    amc: 10000,
    taxIncluded: true,
    installation: "Hardwired",
    vehicleType: "Car / SUV",
    image: "/images/device-wired-tracker.jpg",
    shortDesc:
      "Hardwired GPS/GSM car security with engine control and 24/7 control room monitoring.",
    highlights: [
      "Real-Time GPS/GSM Tracking",
      "Engine Kill/Release (Conditional)",
      "Geofence Alert (One City)",
      "24/7 Control Room & App Access",
    ],
    comparison: {
      geofence: "One City",
      voice: "No",
      engineKill: "Yes (Conditional)",
      reports: "Trip, History",
      recovery: "Via Mobile App (Client Pays)",
    },
    features: [
      "Tracking through GPS/GSM System",
      "Multi-Layers Maps",
      "Real Time Monitoring",
      "Geofence Alert (One City)",
      "Battery Tempering Alert",
      "Engine Kill/Release (Conditional)",
      "Web and Mobile Access",
      "Ignition On/Off Notifications",
      "Trip Report",
      "History Report",
      "Recovery Assistance via Mobile Application (Client Will pay Recovery Charges)",
      "24/7 Control Room",
    ],
  },
  {
    slug: "rmt-obd-rental-wireless",
    name: "RMT OBD Rental (Wireless)",
    type: "Rental (Wireless)",
    categories: ["Car Rental", "Wireless OBD & Voice"],
    price: 15000,
    amc: 10000,
    taxIncluded: true,
    installation: "Plug & Play (OBD-II)",
    vehicleType: "Car / SUV (OBD-II)",
    image: "/images/hero-obd-wireless.jpg",
    shortDesc:
      "Zero wire-cutting OBD-II wireless tracker with live maps, geofence, and 24/7 control room.",
    highlights: [
      "Plug & Play OBD-II (Zero Wire Cut)",
      "Real-Time GPS/GSM Monitoring",
      "Battery Tempering Alert",
      "Web & Mobile App Access",
    ],
    comparison: {
      geofence: "One City",
      voice: "No",
      engineKill: "No",
      reports: "Trip, History",
      recovery: "Yes (Client Pays)",
    },
    features: [
      "Tracking through GPS/GSM System",
      "Multi-Layers Maps",
      "Real Time Monitoring",
      "Geofence Alert (One City)",
      "Battery Tempering Alert",
      "Web and Mobile Access",
      "Ignition On/Off Notifications",
      "Trip Report",
      "History Report",
      "Recovery Assistance (Client Will pay Recovery Charges)",
      "24/7 Control Room",
    ],
  },
  {
    slug: "rmt-bike-rental",
    name: "RMT Bike Rental",
    type: "Bike Rental",
    categories: ["Bikes"],
    price: 9000,
    amc: 8000,
    taxIncluded: true,
    installation: "Hardwired",
    vehicleType: "Motorcycle",
    image: "/images/hero-motorcycle.jpg",
    shortDesc:
      "Compact motorcycle GPS security starting at PKR 9,000 with engine kill and instant alerts.",
    highlights: [
      "Motorcycle-Grade GPS/GSM Unit",
      "Engine Kill/Release (Conditional)",
      "Ignition & Tamper Alerts",
      "24/7 Control Room Support",
    ],
    comparison: {
      geofence: "One City",
      voice: "No",
      engineKill: "Yes (Conditional)",
      reports: "Trip, History",
      recovery: "Yes (Client Pays)",
    },
    features: [
      "Tracking through GPS/GSM System",
      "Multi-Layers Maps",
      "Real Time Monitoring",
      "Geofence Alert (One City)",
      "Battery Tempering Alert",
      "Engine Kill/Release (Conditional)",
      "Web and Mobile Access",
      "Ignition On/Off Notifications",
      "Trip Report",
      "History Report",
      "Recovery Assistance (Client Will pay Recovery Charges)",
      "24/7 Control Room",
    ],
  },
  {
    slug: "rmt-bike-ownership",
    name: "RMT Bike Ownership",
    type: "Bike Ownership",
    categories: ["Bikes"],
    price: 12000,
    amc: 8000,
    taxIncluded: true,
    installation: "Hardwired",
    vehicleType: "Motorcycle",
    image: "/images/hero-motorcycle.jpg",
    shortDesc:
      "Full hardware ownership for motorcycles with remote engine immobilization and trip logs.",
    highlights: [
      "Full Hardware Ownership",
      "Engine Kill/Release (Conditional)",
      "Geofence & Battery Tamper Alert",
      "Web & Mobile App Access",
    ],
    comparison: {
      geofence: "One City",
      voice: "No",
      engineKill: "Yes (Conditional)",
      reports: "Trip, History",
      recovery: "Yes (Client Pays)",
    },
    features: [
      "Tracking through GPS/GSM System",
      "Multi-Layers Maps",
      "Real Time Monitoring",
      "Geofence Alert (One City)",
      "Battery Tempering Alert",
      "Engine Kill/Release (Conditional)",
      "Web and Mobile Access",
      "Ignition On/Off Notifications",
      "Trip Report",
      "History Report",
      "Recovery Assistance (Client Will pay Recovery Charges)",
      "24/7 Control Room",
    ],
  },
  {
    slug: "rmt-basic-ownership",
    name: "RMT Basic Ownership",
    type: "Ownership",
    categories: ["Car Ownership"],
    price: 18000,
    amc: 10000,
    taxIncluded: true,
    installation: "Hardwired",
    vehicleType: "Car / SUV",
    image: "/images/device-wired-tracker.jpg",
    shortDesc:
      "Essential car ownership package with engine control, tamper alerts, and recovery assistance.",
    highlights: [
      "Full Device Ownership",
      "Engine Kill/Release (Conditional)",
      "Recovery Assistance Included",
      "24/7 Control Room Monitoring",
    ],
    comparison: {
      geofence: "One City",
      voice: "No",
      engineKill: "Yes (Conditional)",
      reports: "Trip, History",
      recovery: "Included",
    },
    features: [
      "Tracking through GPS/GSM System",
      "Multi-Layers Maps",
      "Real Time Monitoring",
      "Geofence Alert (One City)",
      "Battery Tempering Alert",
      "Engine Kill/Release (Conditional)",
      "Web and Mobile Access",
      "Ignition On/Off Notifications",
      "Trip Report",
      "History Report",
      "Recovery Assistance",
      "24/7 Control Room",
    ],
  },
  {
    slug: "rmt-signature-ownership",
    name: "RMT Signature Ownership",
    type: "Ownership",
    categories: ["Car Ownership"],
    price: 25000,
    amc: 12000,
    taxIncluded: true,
    installation: "Hardwired",
    vehicleType: "Car / SUV",
    image: "/images/hero-executive-car.jpg",
    shortDesc:
      "Enhanced vehicle security adding over-speed alerts and detailed event reporting.",
    highlights: [
      "Over Speed Notifications",
      "Event, Trip & History Reports",
      "Engine Kill/Release (Conditional)",
      "Recovery Assistance & 24/7 Room",
    ],
    comparison: {
      geofence: "One City",
      voice: "No",
      engineKill: "Yes (Conditional)",
      reports: "Event, Trip, History",
      recovery: "Included",
    },
    features: [
      "Tracking through GPS/GSM System",
      "Multi-Layers Maps",
      "Real Time Monitoring",
      "Geofence Alert (One City)",
      "Battery Tempering Alert",
      "Engine Kill/Release (Conditional)",
      "Web and Mobile Access",
      "Ignition On/Off Notifications",
      "Over Speed Notifications",
      "Event Report",
      "Trip Report",
      "History Report",
      "Recovery Assistance",
      "24/7 Control Room",
    ],
  },
  {
    slug: "rmt-executive-ownership",
    name: "RMT Executive Ownership",
    type: "Ownership (Flagship / Most Popular)",
    categories: ["Car Ownership"],
    price: 32000,
    amc: 14000,
    taxIncluded: true,
    installation: "Hardwired",
    vehicleType: "Car / SUV",
    isFlagship: true,
    image: "/images/hero-executive-car.jpg",
    shortDesc:
      "Flagship telematics suite with city + province geofencing, idle/stop analytics, and maintenance alerts.",
    highlights: [
      "Geofence Alert (One City + Province)",
      "Idle, Stop, Event & Trip Reports",
      "Vehicle Maintenance Alert",
      "Engine Kill/Release & 24/7 Room",
    ],
    comparison: {
      geofence: "One City + Province",
      voice: "No",
      engineKill: "Yes (Conditional)",
      reports: "Event, Trip, History, Idle, Stop",
      recovery: "Included",
    },
    features: [
      "Tracking through GPS/GSM System",
      "Multi-Layers Maps",
      "Real Time Monitoring",
      "Geofence Alert (One City + Province)",
      "Battery Tempering Alert",
      "Engine Kill/Release (Conditional)",
      "Web and Mobile Access",
      "Ignition On/Off Notifications",
      "Over Speed Notifications",
      "Event Report",
      "Trip Report",
      "History Report",
      "Idle Report",
      "Stop Report",
      "Vehicle Maintenance Alert through Notification",
      "Recovery Assistance",
      "24/7 Control Room",
    ],
  },
  {
    slug: "rmt-obd-voice-ownership-wireless",
    name: "RMT OBD Voice Ownership (Wireless)",
    type: "Ownership (Wireless + Voice)",
    categories: ["Wireless OBD & Voice"],
    price: 20000,
    amc: 10000,
    taxIncluded: true,
    installation: "Plug & Play (OBD-II)",
    vehicleType: "Car / SUV (OBD-II)",
    image: "/images/hero-obd-wireless.jpg",
    shortDesc:
      "Wireless OBD-II ownership unit with built-in one-way cabin voice monitoring and zero wire cutting.",
    highlights: [
      "Plug & Play OBD-II (Zero Wire Cut)",
      "One Way Communication (Voice)",
      "Full Hardware Ownership",
      "Recovery Assistance & 24/7 Room",
    ],
    comparison: {
      geofence: "One City",
      voice: "One Way Communication",
      engineKill: "No",
      reports: "Trip, History",
      recovery: "Included",
    },
    features: [
      "Tracking through GPS/GSM System",
      "Multi-Layers Maps",
      "Real Time Monitoring",
      "Geofence Alert (One City)",
      "Battery Tempering Alert",
      "One Way Communication",
      "Web and Mobile Access",
      "Ignition On/Off Notifications",
      "Trip Report",
      "History Report",
      "Recovery Assistance",
      "24/7 Control Room",
    ],
  },
  {
    slug: "rmt-voice-wired-ownership",
    name: "RMT Voice Wired Ownership",
    type: "Ownership (Wired + Voice)",
    categories: ["Wireless OBD & Voice"],
    price: 18000,
    amc: 10000,
    taxIncluded: true,
    installation: "Hardwired + Cabin Mic",
    vehicleType: "Car / SUV",
    image: "/images/device-voice-tracker.jpg",
    shortDesc:
      "Concealed hardwired GPS tracker combining engine kill control with one-way cabin voice monitoring.",
    highlights: [
      "One Way Communication (Voice)",
      "Engine Kill/Release (Conditional)",
      "Full Hardware Ownership",
      "Recovery Assistance & 24/7 Room",
    ],
    comparison: {
      geofence: "One City",
      voice: "One Way Communication",
      engineKill: "Yes (Conditional)",
      reports: "Trip, History",
      recovery: "Included",
    },
    features: [
      "Tracking through GPS/GSM System",
      "Multi-Layers Maps",
      "Real Time Monitoring",
      "Geofence Alert (One City)",
      "Battery Tempering Alert",
      "Engine Kill/Release (Conditional)",
      "One Way Communication",
      "Web and Mobile Access",
      "Ignition On/Off Notifications",
      "Trip Report",
      "History Report",
      "Recovery Assistance",
      "24/7 Control Room",
    ],
  },
];

export function getPackageBySlug(slug: string): TrackerPackage | undefined {
  return PACKAGES.find((pkg) => pkg.slug === slug);
}

export function getRelatedPackages(currentSlug: string, limit = 3): TrackerPackage[] {
  const current = getPackageBySlug(currentSlug);
  if (!current) return PACKAGES.slice(0, limit);
  const sameCategory = PACKAGES.filter(
    (p) =>
      p.slug !== currentSlug &&
      p.categories.some((c) => current.categories.includes(c))
  );
  const others = PACKAGES.filter(
    (p) => p.slug !== currentSlug && !sameCategory.includes(p)
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export const CORPORATE_ACCESS_PLANS = [
  {
    name: "Web Portal + Mobile App",
    price: 6000,
    badge: "Complete Access",
    description:
      "Unified desktop fleet portal and iOS/Android mobile app credentials for financed or corporate vehicles.",
    features: [
      "Live Multi-Layer Map Tracking",
      "Desktop Web Portal Dashboard",
      "iOS & Android Mobile App",
      "Trip & History Report Downloads",
    ],
  },
  {
    name: "Web Portal Only",
    price: 3000,
    badge: "Desktop Suite",
    description:
      "Browser-based monitoring portal built for fleet coordinators and bank-leased vehicle administrators.",
    features: [
      "Browser-Based Live Tracking",
      "Multi-Vehicle Fleet Overview",
      "Trip & Route History Logs",
      "24/7 Control Room Coordination",
    ],
  },
  {
    name: "Mobile App Only",
    price: 3000,
    badge: "On-The-Go",
    description:
      "Direct smartphone visibility with ignition alerts and real-time location pins for authorized drivers.",
    features: [
      "iOS & Android Native Access",
      "Real-Time Pin & Route View",
      "Ignition On/Off Notifications",
      "Direct Control Room Contact",
    ],
  },
] as const;
