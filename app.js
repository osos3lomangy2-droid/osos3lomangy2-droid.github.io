const PROJECTS = [
  {
    index: "01",
    domain: "Healthcare · In Active Development · Flutter + Odoo ERP",
    title: "Enaya Hospital & Extended Care Platform",
    summary:
      "Multi-role healthcare platform currently under active development for Patients, Doctors, and Nurses (outpatient clinics, extended care, and home visits), connected to a custom Odoo ERP module in staging.",
    facts: [
      { label: "Client Scope", value: "39 modular Flutter features across Patient, Doctor & Nurse workflows" },
      { label: "Backend", value: "Custom Odoo module (enaya_hospital) with 40+ REST endpoints & QWeb PDFs" },
      { label: "Accessibility", value: "WCAG 2.1 AA contrast, 48dp touch targets, protected 997 call & AR/EN RTL" },
      { label: "Verification", value: "44 Flutter test files covering design tokens, roles, overflow & l10n" }
    ],
    tags: ["Flutter", "BLoC / Cubit", "Clean Architecture", "Odoo ERP", "Python", "OWL + Leaflet", "WCAG 2.1 AA"],
    repos: [
      { label: "GitHub Repository", url: "https://github.com/osos3lomangy2-droid/enaya-app" }
    ],
    scopeNote:
      "Current status (In Development): Core Flutter screens and the custom Odoo module (enaya_hospital) are implemented and testable in the preview build. Online payments, live CCHI/NPHIES insurance integration, and remaining clinical workflows are still under active development. Live Odoo testing note: The Odoo 19 server runs locally during development rather than on a public cloud host — to test the Android APK live alongside Odoo, open the active local Wi-Fi or temporary Cloudflare Tunnel link shared during the review session and enter that same URL in the app's login-screen server field.",
    media: [
      {
        label: "Patient Suite",
        kind: "spread",
        route: "enaya-app / patient-portal",
        srcs: ["assets/enaya/01_patient.png", "assets/enaya/02_appointments.png", "assets/enaya/03_ehr.png"],
        caption: "Patient Overview, Appointments Booking & Electronic Health Record (click any screen to zoom)"
      },
      {
        label: "Doctor Station",
        kind: "desktop",
        route: "enaya-app / doctor-dashboard",
        srcs: ["assets/enaya/07_doctor.png"],
        caption: "Doctor clinical dashboard with clinic queue, inpatient metrics, and prescription actions"
      },
      {
        label: "Nurse Station",
        kind: "desktop",
        route: "enaya-app / nurse-station",
        srcs: ["assets/enaya/08_nurse.png"],
        caption: "Nurse shift station tracking bed occupancy and urgent ward alerts"
      },
      {
        label: "Billing & Dark",
        kind: "spread",
        route: "enaya-app / billing-and-theme",
        srcs: ["assets/enaya/04_invoices.png", "assets/enaya/05_account.png", "assets/enaya/06_dark.png"],
        caption: "ZATCA-ready billing view, Family/Insurance profile & High-Contrast Dark Mode"
      },
      {
        label: "Mobile Vitals",
        kind: "spread",
        route: "enaya-app / mobile-vitals",
        srcs: ["assets/enaya/09_vitals.png", "assets/enaya/03_ehr.png", "assets/enaya/06_dark.png"],
        caption: "Nurse bedside vitals capture with color-blind-safe VitalBadge indicators"
      },
      {
        label: "Care Plan & Rx",
        kind: "spread",
        route: "enaya-app / extended-care-and-rx",
        srcs: [
          "assets/enaya/cycle/care_04_doctor_inpatients.png",
          "assets/enaya/cycle/care_05_care_plan.png",
          "assets/enaya/cycle/care_06_prescriptions.png"
        ],
        caption: "Doctor inpatient ward rounds, multidisciplinary 65% recovery Care Plan & digital E-Prescriptions"
      },
      {
        label: "Beds & Discharge",
        kind: "spread",
        route: "enaya-app / ward-and-transition",
        srcs: [
          "assets/enaya/cycle/care_02_home_care_booking.png",
          "assets/enaya/cycle/17_nurse_mobile_bed_map.png",
          "assets/enaya/cycle/care_07_discharge_plan.png"
        ],
        caption: "Home Care booking, hydrated 6-bed Nursing Ward Map & 75%-readiness Hospital-to-Home Discharge"
      },
      {
        label: "Odoo ERP Suite",
        kind: "spread",
        route: "enaya-odoo / clinical-and-cfo",
        srcs: [
          "assets/enaya/odoo/01_odoo_command_center.png",
          "assets/enaya/odoo/06_odoo_bed_map.png",
          "assets/enaya/odoo/09_odoo_live_fleet_map.png"
        ],
        caption: "Odoo 19 Command Center (15 KPIs + Live Inbox), Extended Care Ward Bed Map & Live Riyadh Fleet Dispatch Map"
      },
      {
        label: "Odoo Billing & CFO",
        kind: "spread",
        route: "enaya-odoo / nphies-and-cfo",
        srcs: [
          "assets/enaya/odoo/04_odoo_appointments.png",
          "assets/enaya/odoo/10_odoo_nphies_preauth.png",
          "assets/enaya/odoo/11_odoo_cfo_dashboard.png"
        ],
        caption: "Odoo Appointments Schedule, NPHIES Insurance Pre-Authorizations (Bupa Arabia) & CFO Unit Economics Dashboard"
      },
      {
        label: "Cycle 1: Patient Live",
        kind: "video",
        route: "enaya-app / 01_patient_demo.mp4",
        srcs: ["assets/enaya/cycles/01_patient_demo.mp4"],
        caption: "Patient Cycle Live (34s on OPPO + Live Odoo): Ali Sayed (MRN/2026/00001), Home Care booking, visit tracking, EHR & Invoices"
      },
      {
        label: "Cycle 2: Doctor",
        kind: "video",
        route: "enaya-app / 02_doctor_demo.mp4",
        srcs: ["assets/enaya/cycles/02_doctor_demo.mp4"],
        caption: "Doctor Cycle: 2x2 Clinical Tools Grid (KPIs, Alerts), Deduplicated Clinic Queue, Inpatients & Profile"
      },
      {
        label: "Cycle 3: Nurse",
        kind: "video",
        route: "enaya-app / 03_nurse_demo.mp4",
        srcs: ["assets/enaya/cycles/03_nurse_demo.mp4"],
        caption: "Nurse Cycle: 3x2 Nursing Tools Grid (Wound Care, Fluid Balance), Ward Bed Map & Bedside Vitals Capture"
      },
      {
        label: "Cycle 4: Ambulance",
        kind: "video",
        route: "enaya-app / 04_ambulance_demo.mp4",
        srcs: ["assets/enaya/cycles/04_ambulance_demo.mp4"],
        caption: "Ambulance & Maps Cycle (Live Device): Patient Locations Map, Field Trip Route & 3D In-App Navigation"
      },
      {
        label: "Cycle 5: Odoo ERP",
        kind: "video",
        route: "enaya-odoo / 05_odoo_cycle_demo.mp4",
        srcs: ["assets/enaya/cycles/05_odoo_cycle_demo.mp4"],
        caption: "Odoo 19 Hospital Backend Cycle (32s): Command Center (15 KPIs), Appointments, Bed Map, Admissions, Vitals, Live Fleet Map, Billing & NPHIES"
      },
      {
        label: "Care Cycle MP4",
        kind: "video",
        route: "enaya-app / care_cycle_full.mp4",
        srcs: ["assets/enaya/care_cycle_full.mp4"],
        caption: "35s End-to-End Care Walkthrough across Intake, Doctor, Nurse Ward, Rx, Discharge & ZATCA Billing"
      },
      {
        label: "Demo Video",
        kind: "video",
        route: "enaya-app / walkthrough.mp4",
        srcs: ["assets/enaya/demo.mp4"],
        caption: "Multi-screen product walkthrough across Patient, Doctor, and Nurse workflows"
      }
    ]
  },
  {
    index: "02",
    domain: "Field Service · 3 Flutter Apps + Firebase",
    title: "Alalameya Maintenance Ecosystem",
    summary:
      "End-to-end field maintenance platform uniting three dedicated Flutter applications — Customer App, Field Technician App, and Operations & Dispatcher Dashboard — synchronized via Cloud Firestore and Cloud Functions v2.",
    facts: [
      { label: "Customer App", value: "18 features, smart diagnostic triage, Moyasar payments & webhooks, PDF & ZATCA QR receipts" },
      { label: "Technician App", value: "10 features, live GPS trip map, itemized work orders, offline sync & PDPL-safe notifications" },
      { label: "Admin Cockpit", value: "Live Firebase Hosting portal, Riyadh Zones radar, Notification Center, Customer 360 & AMC contracts" },
      { label: "Cloud Backend", value: "Cloud Firestore real-time streams & Doha (me-central2) Cloud Functions v2 with PDPL disclosure" }
    ],
    tags: ["Flutter", "Shadcn UI", "BLoC", "Cloud Firestore", "Cloud Functions v2", "Moyasar", "Google Maps"],
    repos: [
      { label: "Live Dashboard", url: "https://alalameya-maintenace-sa.web.app/" },
      { label: "All Releases & APKs", url: "https://github.com/osos3lomangy2-droid/osos3lomangy2-droid.github.io/releases" },
      { label: "Admin Dashboard", url: "https://github.com/osos3lomangy2-droid/alameya_dashboard" },
      { label: "Technician App", url: "https://github.com/osos3lomangy2-droid/alameya_technician" },
      { label: "Customer App", url: "https://github.com/Osama-Abdel-Nabi-Rushdi/alameya_mentainance" }
    ],
    scopeNote: null,
    media: [
      {
        label: "Live Dispatcher",
        kind: "desktop",
        route: "alameya-dashboard / dispatcher-radar",
        srcs: ["assets/alameya/02_dispatcher.png"],
        caption: "Riyadh Zones radar, smart technician matching (96%), SLA alerts & cash custody limits"
      },
      {
        label: "Admin Cockpit",
        kind: "desktop",
        route: "alameya-dashboard / executive-cockpit",
        srcs: ["assets/alameya/01_cockpit.png"],
        caption: "Executive cockpit with SLA escalations, digital revenue, and urgent dispatch queue"
      },
      {
        label: "Requests Table",
        kind: "desktop",
        route: "alameya-dashboard / requests",
        srcs: ["assets/alameya/03_requests.png"],
        caption: "Filterable maintenance requests DataTable2 with bulk technician assignment"
      },
      {
        label: "Analytics",
        kind: "desktop",
        route: "alameya-dashboard / reports",
        srcs: ["assets/alameya/04_reports.png"],
        caption: "7-day revenue trend, order volume bars, status breakdown & top technicians"
      },
      {
        label: "AMC Contracts",
        kind: "desktop",
        route: "alameya-dashboard / contracts",
        srcs: ["assets/alameya/05_contracts.png"],
        caption: "Annual Maintenance Contracts (ARR tracking, covered HVAC/electrical assets & visit schedules)"
      },
      {
        label: "Technician App",
        kind: "spread",
        route: "alameya-technician / mobile",
        srcs: ["assets/alameya/06_tech_light.png", "assets/alameya/07_tech_dark.png", "assets/alameya/08_tech_wo.png"],
        caption: "Technician queue (Light & Dark Mode) and itemized work-order builder with offline drafts"
      },
      {
        label: "Customer App",
        kind: "spread",
        route: "alameya-customer / orders",
        srcs: ["assets/alameya/09_cust_light.png", "assets/alameya/10_cust_dark.png"],
        caption: "Customer real-time order tracking & Moyasar payment confirmation (Light & Dark)"
      },
      {
        label: "Schedule & Gantt",
        kind: "spread",
        route: "alameya-ecosystem / full-cycle",
        srcs: [
          "assets/alameya/cycle/cust_cycle_01_datetime.png",
          "assets/alameya/cycle/tech_cycle_02_details.png",
          "assets/alameya/cycle/cust_cycle_02_order_details.png"
        ],
        caption: "End-to-end slot booking (10:00-12:00), technician dispatch window & real-time ETA audit trail"
      },
      {
        label: "Cycle 1: Customer",
        kind: "video",
        route: "alameya-customer / cycle1_customer_journey.mp4",
        srcs: ["assets/alameya/cycles/01_cycle1_customer_journey.mp4"],
        caption: "Cycle 01 (57s): Smart diagnostics, slot booking & live 3D Google Maps tracking synced with dispatcher & tech (Arabic voiceover — unmute)"
      },
      {
        label: "Cycle 2: Dispatch",
        kind: "video",
        route: "alameya-dashboard / cycle2_operations_dispatch.mp4",
        srcs: ["assets/alameya/cycles/02_cycle2_operations_dispatch.mp4"],
        caption: "Cycle 02 (47s): 5 Riyadh dispatch zones radar, 96% Smart Match & live phone GPS map sync (Arabic voiceover — unmute)"
      },
      {
        label: "Cycle 3: Technician",
        kind: "video",
        route: "alameya-technician / cycle3_technician_offline.mp4",
        srcs: ["assets/alameya/cycles/03_cycle3_technician_offline.mp4"],
        caption: "Cycle 03 (46s): Field technician app, night GPS navigation map, work orders & offline Hive drafts (Arabic voiceover — unmute)"
      },
      {
        label: "Cycle 4: AMC",
        kind: "video",
        route: "alameya-dashboard / cycle4_governance_loyalty.mp4",
        srcs: ["assets/alameya/cycles/04_cycle4_governance_loyalty.mp4"],
        caption: "Cycle 04 (48s): Annual Maintenance Contracts (AMC), preventive visit schedules & governance (Arabic voiceover — unmute in player)"
      },
      {
        label: "Full-Cycle Sync",
        kind: "video",
        route: "alameya-ecosystem / full_cycle.mp4",
        srcs: ["assets/alameya/full_cycle.mp4"],
        caption: "Synchronized 3-App Video: Customer Request -> Dispatcher Gantt -> Tech Trip -> ZATCA Work Order"
      }
    ]
  },
  {
    index: "03",
    domain: "Smart Infrastructure · Node.js + Flutter",
    title: "SolarVision EMS (Solar Street-Lighting)",
    summary:
      "Full-stack IoT device inventory and operations management platform built with a hardened Express 5 / MongoDB REST API and a dark-mode Flutter enterprise dashboard.",
    facts: [
      { label: "Security", value: "Argon2 password hashing, JWT refresh session rotation, RBAC & Helmet" },
      { label: "API Design", value: "Modular Express 5 controllers, Zod validation, Pino logging & Swagger UI" },
      { label: "Test Suite", value: "18 Jest + Supertest suites (68/68 passing) with mongodb-memory-server" },
      { label: "Dashboard UI", value: "Projects, Gateways, Lighting Units & Users RBAC grids with FL Chart" }
    ],
    tags: ["Node.js", "Express 5", "MongoDB", "Argon2", "JWT + RBAC", "Jest / Supertest", "Flutter", "FL Chart"],
    repos: [
      { label: "GitHub Repository", url: "https://github.com/osos3lomangy2-droid/solar_energy" }
    ],
    scopeNote:
      "Current milestone: Covers physical device inventory (Projects, Gateways, Lighting Units), RBAC, and audit logs. Live hardware telemetry and remote dimming control are planned for a later phase.",
    media: [
      {
        label: "Dashboard",
        kind: "desktop",
        route: "solarvision-ems / overview",
        srcs: ["assets/solar/01_dashboard.png"],
        caption: "Executive KPIs, area/bar/donut inventory charts, and asset distribution"
      },
      {
        label: "Lighting Units",
        kind: "desktop",
        route: "solarvision-ems / lighting-units",
        srcs: ["assets/solar/02_units.png"],
        caption: "Enterprise data grid for Lighting Units with assignment filters and project links"
      },
      {
        label: "Gateways",
        kind: "desktop",
        route: "solarvision-ems / gateways",
        srcs: ["assets/solar/03_gateways.png"],
        caption: "LoRaWAN gateway inventory with coordinates, serial tracking & assignment status"
      },
      {
        label: "Projects",
        kind: "desktop",
        route: "solarvision-ems / projects",
        srcs: ["assets/solar/04_projects.png"],
        caption: "Solar infrastructure project directory with geolocation and dependency checks"
      },
      {
        label: "Users & RBAC",
        kind: "desktop",
        route: "solarvision-ems / users",
        srcs: ["assets/solar/05_users.png"],
        caption: "Role-based user administration backed by Argon2 & JWT session rotation"
      },
      {
        label: "Auth",
        kind: "desktop",
        route: "solarvision-ems / login",
        srcs: ["assets/solar/06_login.png"],
        caption: "Minimalist sign-in screen connected to Express 5 authentication endpoints"
      },
      {
        label: "Demo Video",
        kind: "video",
        route: "solarvision-ems / walkthrough.mp4",
        srcs: ["assets/solar/demo.mp4"],
        caption: "SolarVision EMS full dashboard and inventory walkthrough"
      }
    ]
  },
  {
    index: "04",
    domain: "Offline-First GIS · Flutter + Drift",
    title: "Pole Location App (Field Asset Registry)",
    summary:
      "Offline-first Android & iOS field engineering utility enabling technicians to capture, map, validate, and export utility pole coordinates in zero-connectivity environments.",
    facts: [
      { label: "Persistence", value: "Drift (SQLite) local database with strict Clean Architecture layers" },
      { label: "GIS & GPS", value: "Configurable accuracy threshold, duplicate ID guards & Google Maps polylines" },
      { label: "Data Exchange", value: "Bulk Excel (.xlsx) import/export pipelines with native share workflows" },
      { label: "Code Quality", value: "Freezed immutable models, GetIt/Injectable DI & GoRouter" }
    ],
    tags: ["Flutter", "Drift (SQLite)", "Freezed", "BLoC / Cubit", "Geolocator", "Google Maps", "Excel Export"],
    repos: [
      { label: "GitHub Repository", url: "https://github.com/osos3lomangy2-droid/poll_location_app" }
    ],
    scopeNote: null,
    media: [
      {
        label: "Field Workflow",
        kind: "spread",
        route: "pole-location-app / core-flow",
        srcs: ["assets/poll/01_home.png", "assets/poll/02_list.png", "assets/poll/03_details.png"],
        caption: "Field launchpad, Drift SQLite pole registry & GPS coordinate inspection"
      },
      {
        label: "Settings & Dark",
        kind: "spread",
        route: "pole-location-app / settings-dark",
        srcs: ["assets/poll/04_settings.png", "assets/poll/05_list_dark.png", "assets/poll/06_home_dark.png"],
        caption: "GPS accuracy threshold configuration & Dark Mode for night field inspections"
      },
      {
        label: "Demo Video",
        kind: "video",
        route: "pole-location-app / walkthrough.mp4",
        srcs: ["assets/poll/demo.mp4"],
        caption: "Pole Location App multi-screen offline workflow"
      }
    ]
  },
  {
    index: "05",
    domain: "Multi-App E-Commerce · Flutter + Firebase + Supabase",
    title: "Furnitchi (Vernici) E-Commerce Ecosystem",
    summary:
      "Two-app furniture and home-decor commerce platform uniting a bilingual AR/EN customer storefront (Cloud Firestore, Moyasar checkout with delivery slots, return requests & inline search) with a live Firebase-hosted Admin & Dispatch Portal.",
    facts: [
      { label: "Customer App", value: "Clean Architecture + BLoC/Cubit, inline Home search, return requests, Crashlytics & offline banner" },
      { label: "Payments & Delivery", value: "Moyasar checkout with scheduled delivery slots, ZATCA receipts & Google Maps Saudi addressing" },
      { label: "Admin & Dispatch Web", value: "Live Firebase portal with 7-day revenue pulse, Courier Dispatcher map, Zones, Coupons & Ctrl+K search" },
      { label: "Cloud & Media", value: "Cloud Firestore (me-central2), Firebase Storage / Functions, Notifications Center & AR/EN RTL" }
    ],
    tags: ["Flutter", "Clean Architecture", "BLoC / Cubit", "Cloud Firestore", "Firebase Hosting", "Moyasar", "Google Maps", "AR / EN"],
    repos: [
      { label: "Customer App", url: "https://github.com/osos3lomangy2-droid/furnitchi-app" },
      { label: "Admin Portal", url: "https://furnitchi-store.web.app/" }
    ],
    scopeNote:
      "Live deployment: The Furnitchi Admin & Live Dispatch Portal is hosted live on Firebase Hosting (furnitchi-store.web.app), paired with the updated Android customer app.",
    media: [
      {
        label: "Storefront",
        kind: "spread",
        route: "furnitchi-app / home-shop",
        srcs: ["assets/furnitchi/01_home.png", "assets/furnitchi/02_shop.png"],
        caption: "Vernici / Furnithi Homes hero showcase, category shortcuts & filtered product grid"
      },
      {
        label: "Product & Cart",
        kind: "spread",
        route: "furnitchi-app / detail-cart",
        srcs: ["assets/furnitchi/03_product_detail.png", "assets/furnitchi/04_cart.png"],
        caption: "Architectural product detail sheet & live SAR subtotal/shipping cart summary"
      },
      {
        label: "Wishlist",
        kind: "spread",
        route: "furnitchi-app / favorites",
        srcs: ["assets/furnitchi/05_favorites.png", "assets/furnitchi/02_shop.png"],
        caption: "Favorites curation synced with ProductsDisplayCubit & catalog search"
      },
      {
        label: "Admin Editor",
        kind: "desktop",
        route: "furnitchi_admin / product-editor",
        srcs: ["assets/furnitchi/06_admin_editor.png"],
        caption: "Furnitchi Admin product editor with Supabase image gallery, pricing, stock & homepage featured toggles"
      },
      {
        label: "Demo Video",
        kind: "video",
        route: "furnitchi / walkthrough.mp4",
        srcs: ["assets/furnitchi/demo.mp4"],
        caption: "End-to-end walkthrough across Furnitchi Customer Storefront and Admin Catalog Editor"
      }
    ]
  },
  {
    index: "06",
    domain: "Home Healthcare · Flutter + Odoo 19 + Next.js",
    title: "Enaya Home Care Platform",
    summary:
      "Dedicated home healthcare & rehabilitation platform focused exclusively on in-home services — Home Nursing, Physiotherapy & Rehab, Caregivers, Home Lab, and Home Doctor — backed by a standalone Odoo 19 module and Shorebird OTA delivery.",
    facts: [
      { label: "Mobile App", value: "30 modular Flutter features (BLoC/Cubit, Editorial Minimalism UI, guest browsing & Shorebird OTA)" },
      { label: "Odoo 19 Backend", value: "Standalone enaya_home_care module with 68 REST endpoints, CRM/ROAS campaigns & Omnichannel webhooks" },
      { label: "Care Verticals", value: "Home Nursing, Rehab Sessions, Caregivers, Home Lab, Care Packages, Equipment Loans & Live Tracking" },
      { label: "Quality & Portal", value: "40 Flutter test files (WCAG 2.1 AA, RTL/LTR & overflow checks) + Next.js 15 companion web portal" }
    ],
    tags: ["Flutter", "BLoC / Cubit", "Clean Architecture", "Odoo 19", "Shorebird OTA", "Next.js 15", "WCAG 2.1 AA", "AR / EN"],
    repos: [
      { label: "GitHub Repository", url: "https://github.com/osos3lomangy2-droid/enaya_home_care" }
    ],
    scopeNote:
      "Release automation: Connected to GitHub Actions (enaya-home-care-latest) so every version bump in pubspec.yaml automatically builds and updates the APK download link here.",
    media: [
      {
        label: "Booking & Packages",
        kind: "spread",
        route: "enaya_home_care / booking-and-packages",
        srcs: [
          "assets/enaya-home-care/01_booking_service.png",
          "assets/enaya-home-care/02_booking_checkout.png",
          "assets/enaya-home-care/03_packages_light.png"
        ],
        caption: "3-step Home Care booking wizard, Saudi VAT / promo checkout & active care packages (click any phone to zoom)"
      },
      {
        label: "Tracking, Rehab & Lab",
        kind: "spread",
        route: "enaya_home_care / clinical-verticals",
        srcs: [
          "assets/enaya-home-care/06_live_tracking.png",
          "assets/enaya-home-care/05_rehab_sessions.png",
          "assets/enaya-home-care/04_home_lab.png"
        ],
        caption: "Live field specialist ETA radar, Physiotherapy FIM rehabilitation tracker & Home Lab barcode workflow"
      },
      {
        label: "Caregivers & Dark Mode",
        kind: "spread",
        route: "enaya_home_care / caregivers-dark",
        srcs: [
          "assets/enaya-home-care/07_caregivers.png",
          "assets/enaya-home-care/08_packages_dark.png",
          "assets/enaya-home-care/09_home_lab_dark.png"
        ],
        caption: "Home caregiver shift booking and WCAG 2.1 AA high-contrast Dark Mode across packages & lab screens"
      }
    ]
  }
];

const activeMediaState = {};
let currentLang = localStorage.getItem("portfolio_lang") === "ar" ? "ar" : "en";
let lcActiveVidIdx = 0;
let LIVE_RELEASES = {};

function renderProjectReleasesHtml(projectIndex) {
  const entries = Object.values(LIVE_RELEASES).filter((r) => r.projectIndex === projectIndex);
  if (!entries.length) return "";
  const pills = entries
    .map((r) => {
      const isPublished = r.status === "published";
      const label = currentLang === "ar" ? r.labelAr || r.labelEn : r.labelEn;
      const href = isPublished ? r.downloadUrl || r.releaseUrl : r.releaseUrl || "#";
      const arrow = r.buildKind === "web_demo" ? "↗" : isPublished ? "↓" : "↗";
      const statusCls = isPublished ? "" : "is-pending";
      const title = isPublished
        ? `Release v${r.version}${r.updatedAt ? ` (${r.updatedAt.slice(0, 10)})` : ""}`
        : `Linked release (${r.releaseTag}) — triggers on version bump`;
      return `<a class="release-pill ${statusCls}" href="${href}" target="_blank" rel="noopener" title="${title}"><span class="release-dot"></span><span>${label}</span><span class="release-ver">v${r.version}</span><span>${arrow}</span></a>`;
    })
    .join("");
  return `<div class="release-links" aria-label="Latest Releases">${pills}</div>`;
}

async function loadReleasesManifest() {
  try {
    const res = await fetch(`./releases.json?v=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json();
    if (data && data.releases) {
      LIVE_RELEASES = data.releases;
      renderProjects();
    }
  } catch (_) {
    // Silent fallback when opened via file:// or offline
  }
}

const EN_STATIC_UI = {};
const EN_META = {
  title: document.title,
  description: document.querySelector('meta[name="description"]')?.getAttribute("content") || ""
};
const EN_CAP_LISTS = {};

function snapshotEnglishBaseline() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    EN_STATIC_UI[el.dataset.i18n] = el.textContent;
  });
  ["cap1List", "cap2List", "cap3List"].forEach((id) => {
    const ul = document.getElementById(id);
    if (ul) {
      EN_CAP_LISTS[id] = Array.from(ul.querySelectorAll("li")).map((li) => li.textContent);
    }
  });
}

function getUiStr(key, fallback) {
  if (currentLang === "ar" && window.PORTFOLIO_AR?.ui?.[key] !== undefined) {
    return window.PORTFOLIO_AR.ui[key];
  }
  return EN_STATIC_UI[key] !== undefined ? EN_STATIC_UI[key] : fallback;
}

function getLocalizedProject(proj) {
  if (currentLang !== "ar") return proj;
  const tr = window.PORTFOLIO_AR?.projects?.[proj.index];
  if (!tr) return proj;
  return {
    ...proj,
    domain: tr.domain || proj.domain,
    title: tr.title || proj.title,
    summary: tr.summary || proj.summary,
    facts: tr.facts || proj.facts,
    repos: proj.repos.map((r, i) => ({ ...r, label: tr.repos?.[i] || r.label })),
    scopeNote: tr.scopeNote !== undefined ? tr.scopeNote : proj.scopeNote,
    media: proj.media.map((m, i) => ({
      ...m,
      label: tr.media?.[i]?.label || m.label,
      caption: tr.media?.[i]?.caption || m.caption
    }))
  };
}

function renderProjects() {
  const container = document.getElementById("projectsContainer");
  container.innerHTML = "";

  const prefix = currentLang === "ar" ? getUiStr("projectPrefix", "مشروع") : "PROJECT";
  const expandLabel = currentLang === "ar" ? getUiStr("expandBtn", "تكبير") : "Expand";
  const badgeText = getUiStr("videoBadge", "MP4");

  PROJECTS.forEach((rawProj, pIdx) => {
    const proj = getLocalizedProject(rawProj);
    const savedMediaIdx = activeMediaState[pIdx] || 0;
    const article = document.createElement("article");
    article.className = "case-study";

    const factsHtml = proj.facts
      .map((f) => `<li><strong>${f.label}</strong><span>${f.value}</span></li>`)
      .join("");
    const tagsHtml = proj.tags.map((t) => `<span class="tech-tag">${t}</span>`).join("");

    const thumbsHtml = proj.media
      .map((m, mIdx) => {
        const preview =
          m.kind === "video"
            ? `<div class="thumb-preview"><span class="thumb-video-badge">${badgeText}</span></div>`
            : `<div class="thumb-preview">${m.srcs.slice(0, 3).map((s) => `<img src="${s}" alt="" loading="lazy" />`).join("")}</div>`;
        return `
          <button type="button" class="thumb-btn ${mIdx === savedMediaIdx ? "active" : ""}" data-proj="${pIdx}" data-media="${mIdx}">
            ${preview}
            <span class="thumb-label">${m.label}</span>
          </button>`;
      })
      .join("");

    article.innerHTML = `
      <div class="case-info">
        <div class="case-meta">
          <span class="case-index">${prefix} ${proj.index}</span>
          <span class="case-domain">${proj.domain}</span>
        </div>
        <h3 class="case-title">${proj.title}</h3>
        <p class="case-summary">${proj.summary}</p>
        <ul class="case-facts">${factsHtml}</ul>
        <div class="tech-tags">${tagsHtml}</div>
        ${renderProjectReleasesHtml(proj.index)}
        ${proj.scopeNote ? `<p class="scope-note">${proj.scopeNote}</p>` : ""}
      </div>
      <div class="media-panel">
        <div class="media-toolbar">
          <span class="media-toolbar-title" id="route-${pIdx}"></span>
          <button type="button" class="zoom-btn" data-zoom-proj="${pIdx}">${expandLabel}</button>
        </div>
        <div class="media-stage" id="stage-${pIdx}"></div>
        <div class="thumb-strip">${thumbsHtml}</div>
        <div class="media-caption">
          <span id="caption-${pIdx}"></span>
          <span id="counter-${pIdx}"></span>
        </div>
      </div>
    `;

    container.appendChild(article);
    setMedia(pIdx, savedMediaIdx);
  });
}

function setMedia(projIdx, mediaIdx) {
  const proj = getLocalizedProject(PROJECTS[projIdx]);
  const item = proj.media[mediaIdx];
  activeMediaState[projIdx] = mediaIdx;

  const stage = document.getElementById(`stage-${projIdx}`);
  const route = document.getElementById(`route-${projIdx}`);
  const caption = document.getElementById(`caption-${projIdx}`);
  const counter = document.getElementById(`counter-${projIdx}`);
  const zoomBtn = document.querySelector(`[data-zoom-proj="${projIdx}"]`);

  document.querySelectorAll(`.thumb-btn[data-proj="${projIdx}"]`).forEach((btn, idx) => {
    btn.classList.toggle("active", idx === mediaIdx);
  });

  route.textContent = item.route;
  caption.textContent = item.caption;
  counter.textContent = `${mediaIdx + 1} / ${proj.media.length}`;

  if (item.kind === "video") {
    stage.innerHTML = `<video src="${item.srcs[0]}" controls autoplay muted loop playsinline></video>`;
    zoomBtn.style.display = "none";
  } else if (item.kind === "desktop") {
    stage.innerHTML = `
      <div class="desktop-frame">
        <div class="desktop-chrome">
          <span class="chrome-dot"></span>
          <span class="chrome-dot"></span>
          <span class="chrome-dot"></span>
          <span class="chrome-label">${item.label}</span>
        </div>
        <img src="${item.srcs[0]}" alt="${proj.title} — ${item.label}" />
      </div>`;
    stage.querySelector("img").addEventListener("click", () =>
      openLightbox(item.srcs[0], `${proj.title} — ${item.caption}`)
    );
    zoomBtn.style.display = "inline-block";
  } else {
    const phonesHtml = item.srcs
      .map(
        (s, idx) =>
          `<div class="phone-frame" data-src="${s}" data-idx="${idx}"><img src="${s}" alt="${proj.title} screen ${idx + 1}" /></div>`
      )
      .join("");
    stage.innerHTML = `<div class="phone-spread">${phonesHtml}</div>`;
    stage.querySelectorAll(".phone-frame").forEach((frame) => {
      frame.addEventListener("click", () =>
        openLightbox(frame.dataset.src, `${proj.title} — ${item.caption}`)
      );
    });
    zoomBtn.style.display = "inline-block";
  }
}

function openLightbox(src, caption) {
  const lb = document.getElementById("lightbox");
  document.getElementById("lightboxImg").src = src;
  document.getElementById("lightboxImg").alt = caption;
  document.getElementById("lightboxCaption").textContent = caption;
  lb.classList.add("open");
}

function closeLightbox() {
  document.getElementById("lightbox").classList.remove("open");
}

function setupInteractions() {
  document.getElementById("projectsContainer").addEventListener("click", (e) => {
    const thumb = e.target.closest(".thumb-btn");
    if (thumb) {
      setMedia(Number(thumb.dataset.proj), Number(thumb.dataset.media));
      return;
    }
    const zoom = e.target.closest("[data-zoom-proj]");
    if (zoom) {
      const pIdx = Number(zoom.dataset.zoomProj);
      const mIdx = activeMediaState[pIdx] || 0;
      const proj = getLocalizedProject(PROJECTS[pIdx]);
      const item = proj.media[mIdx];
      if (item.kind !== "video") {
        openLightbox(item.srcs[0], `${proj.title} — ${item.caption}`);
      }
    }
  });

  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightbox").addEventListener("click", (e) => {
    if (e.target.id === "lightbox") closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  const toggleBtn = document.getElementById("themeToggle");
  const saved = localStorage.getItem("portfolio_theme") || "light";
  if (saved === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  }
  toggleBtn.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const next = isDark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("portfolio_theme", next);
    updateThemeButtonText();
  });

  const langBtn = document.getElementById("langToggle");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      applyLanguage(currentLang === "ar" ? "en" : "ar");
    });
  }

  ["copyEmailHero", "copyEmailFooter"].forEach((id) => {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.email);
        const key = id === "copyEmailHero" ? "copyEmail" : "copyEmailFooter";
        btn.textContent = currentLang === "ar" ? getUiStr("copied", "تم النسخ") : "Copied";
        setTimeout(() => {
          btn.textContent = getUiStr(key, "Copy Email");
        }, 1800);
      } catch {
        window.location.href = `mailto:${btn.dataset.email}`;
      }
    });
  });
}

const LIFECYCLE_STAGES = [
  {
    num: "01",
    actor: "Customer",
    shortTitle: "Select Time Slot",
    shortSub: "pending · 10:00-12:00",
    activeKey: "cust",
    cust: {
      src: "assets/alameya/cycle/cust_cycle_01_datetime.png",
      badge: "Booking · 10:00 - 12:00",
      foot: "DateTimeSelectionCubit validates >= 2h lead time before Moyasar checkout."
    },
    dash: {
      src: "assets/alameya/02_dispatcher.png",
      badge: "Queue Incoming",
      foot: "Pending request enters North Riyadh zone queue with SLA countdown timer."
    },
    tech: {
      src: "assets/alameya/cycle/tech_01_requests.png",
      badge: "Standby Roster",
      foot: "Field technician awaits dispatcher slot assignment on active shift."
    },
    headline: "Stage 01 — Customer Books Service & Preferred Maintenance Window",
    description:
      "The Customer App validates available morning/evening slots via DateTimeSelectionCubit (enforcing a 2-hour minimum lead time), confirms payment, and writes requests/REQ-8841 with status: pending.",
    firestoreDoc: "requests/REQ-8841 -> { status: \"pending\", scheduledDate: \"2026-12-07\", timeRange: \"10:00-12:00\", location: \"Al Yasmin, Riyadh\" }"
  },
  {
    num: "02",
    actor: "Coordinator",
    shortTitle: "Smart Match Radar",
    shortSub: "96% score · Riyadh",
    activeKey: "dash",
    cust: {
      src: "assets/alameya/09_cust_light.png",
      badge: "Paid · Awaiting Tech",
      foot: "Customer sees paid booking confirmation in realtime Orders stream."
    },
    dash: {
      src: "assets/alameya/02_dispatcher.png",
      badge: "Smart Match 96%",
      foot: "Riyadh Zone radar ranks nearest HVAC technician by Haversine distance & load."
    },
    tech: {
      src: "assets/alameya/cycle/tech_01_requests.png",
      badge: "Shift Available",
      foot: "Technician telemetry heartbeat streams battery, speed & cash custody state."
    },
    headline: "Stage 02 — Operations Coordinator Reviews Radar & Smart Match",
    description:
      "The Dispatcher Web Cockpit plots REQ-8841 inside the North Riyadh zone polygon, detects SLA urgency, and computes a 96% Smart Match recommendation factoring specialty match, live distance, and unsettled cash limits.",
    firestoreDoc: "SmartMatchEngine -> score(distance: 2.5km, specialty: HVAC, custody: 650/2000 SAR) = 96%"
  },
  {
    num: "03",
    actor: "Coordinator",
    shortTitle: "Gantt Slot Assign",
    shortSub: "assigned · 10:30 AM",
    activeKey: "dash",
    cust: {
      src: "assets/alameya/09_cust_light.png",
      badge: "Assigned · FCM Alert",
      foot: "Cloud Functions v2 triggers instant push notification on status transition."
    },
    dash: {
      src: "assets/alameya/cycle/dash_cycle_02_gantt.png",
      badge: "Gantt Conflict Check",
      foot: "Coordinator assigns REQ-8841 onto technician timeline with overlap guard."
    },
    tech: {
      src: "assets/alameya/cycle/tech_01_requests.png",
      badge: "Assigned · 10:30 AM",
      foot: "Job REQ-8841 appears in technician queue with 'Start Request' action."
    },
    headline: "Stage 03 — Coordinator Assigns Window on Timeline & Triggers Push",
    description:
      "Assigning via DispatcherRepo writes status: assigned, appends an immutable request_status_logs entry, and fires a Cloud Functions v2 FCM trigger notifying the technician's device.",
    firestoreDoc: "requests/REQ-8841 -> { status: \"assigned\", technicianId: \"tech-1\", technicianName: \"Ahmed Al-Otaibi\" } + request_status_logs"
  },
  {
    num: "04",
    actor: "Technician",
    shortTitle: "Checks Time & Moves",
    shortSub: "on_the_way · GPS",
    activeKey: "tech",
    cust: {
      src: "assets/alameya/cycle/cust_cycle_02_order_details.png",
      badge: "Tech Departed",
      foot: "Customer Order Details card activates live ETA & distance indicator."
    },
    dash: {
      src: "assets/alameya/cycle/dash_cycle_02_gantt.png",
      badge: "Status -> En Route",
      foot: "Timeline block flips to blue 'En Route' & polyline draws to customer pin."
    },
    tech: {
      src: "assets/alameya/cycle/tech_cycle_02_details.png",
      badge: "7/12 · 10:00-12:00",
      foot: "Technician inspects exact visit window, opens Google Maps & taps 'Arrived'."
    },
    headline: "Stage 04 — Technician Verifies Visit Window & Starts GPS Route",
    description:
      "On RequestDetailsScreen, the technician reviews the customer's exact booked slot (7/12/2026 · 10:00 - 12:00), opens navigation to حي الياسمين, and streams live coordinates to technicians_live.",
    firestoreDoc: "technicians_live/+966550111222 -> { status: \"en_route\", activeRequestId: \"REQ-8841\", lat: 24.805, lng: 46.630 }"
  },
  {
    num: "05",
    actor: "Customer",
    shortTitle: "Live ETA & Audit",
    shortSub: "2.5 km · 8 min",
    activeKey: "cust",
    cust: {
      src: "assets/alameya/cycle/cust_cycle_02_order_details.png",
      badge: "2.5 km · 8 mins",
      foot: "Geolocator computes live distance while RequestStatusLogCubit renders trail."
    },
    dash: {
      src: "assets/alameya/02_dispatcher.png",
      badge: "Live Route Vector",
      foot: "Coordinator monitors route telemetry and speed across fleet radar."
    },
    tech: {
      src: "assets/alameya/cycle/tech_cycle_02_details.png",
      badge: "Arriving on Site",
      foot: "One-tap WhatsApp / phone escalation & arrival confirmation button."
    },
    headline: "Stage 05 — Customer Tracks Live Technician Distance & Audit Log",
    description:
      "Customer OrderDetailsScreen streams watchRequestById and RequestStatusLogRepo in parallel: calculating 2.5 km • 8 mins distance/ETA while showing every status change by Customer, Coordinator, and Technician.",
    firestoreDoc: "request_status_logs -> [pending(customer 09:12), assigned(admin 09:18), on_the_way(technician 10:02)]"
  },
  {
    num: "06",
    actor: "Technician",
    shortTitle: "Work Order & ZATCA",
    shortSub: "completed · QR",
    activeKey: "tech",
    cust: {
      src: "assets/alameya/cycle/cust_cycle_02_order_details.png",
      badge: "ZATCA TLV QR Paid",
      foot: "Digital invoice button unlocks ZATCA Base64 TLV QR & thermal roll PDF."
    },
    dash: {
      src: "assets/alameya/04_reports.png",
      badge: "Revenue Logged",
      foot: "Executive reports aggregate completed job revenue & tech cash custody."
    },
    tech: {
      src: "assets/alameya/08_tech_wo.png",
      badge: "Work Order Submitted",
      foot: "Technician logs spare parts + installation cost (offline Hive draft sync)."
    },
    headline: "Stage 06 — On-Site Work Order Pricing & ZATCA QR Settlement",
    description:
      "Upon arrival, CreateWorkOrderScreen itemizes parts & installation labor (persisted locally via Hive drafts against weak signal). Settlement generates a compliant ZATCA TLV QR invoice and updates KPI analytics.",
    firestoreDoc: "work_orders/WO-8841 -> { itemsTotal: 195.0, installation: 120.0, vat: 15%, zatcaQr: base64Tlv }"
  }
];

let lcActiveIdx = 0;
let lcAutoTimer = null;
let lcAutoPlaying = true;
let lcViewMode = "interactive";

function getLocalizedLifecycleStage(raw, idx) {
  if (currentLang !== "ar") return raw;
  const tr = window.PORTFOLIO_AR?.lifecycleStages?.[idx];
  if (!tr) return raw;
  return {
    ...raw,
    actor: tr.actor || raw.actor,
    shortTitle: tr.shortTitle || raw.shortTitle,
    shortSub: tr.shortSub || raw.shortSub,
    cust: { ...raw.cust, badge: tr.custBadge || raw.cust.badge, foot: tr.custFoot || raw.cust.foot },
    dash: { ...raw.dash, badge: tr.dashBadge || raw.dash.badge, foot: tr.dashFoot || raw.dash.foot },
    tech: { ...raw.tech, badge: tr.techBadge || raw.tech.badge, foot: tr.techFoot || raw.tech.foot },
    headline: tr.headline || raw.headline,
    description: tr.description || raw.description
  };
}

function renderLifecycle() {
  const stepsEl = document.getElementById("lcSteps");
  const gridEl = document.getElementById("lcStageGrid");
  const telEl = document.getElementById("lcTelemetry");
  if (!stepsEl || !gridEl || !telEl) return;

  stepsEl.innerHTML = LIFECYCLE_STAGES.map((raw, idx) => {
    const s = getLocalizedLifecycleStage(raw, idx);
    return `
      <button class="lc-step-btn ${idx === lcActiveIdx ? "active" : ""}" type="button" role="tab" aria-selected="${idx === lcActiveIdx}" data-lc-step="${idx}">
        <div class="lc-step-top">
          <span class="lc-step-num">${s.num}</span>
          <span class="lc-step-actor">${s.actor}</span>
        </div>
        <span class="lc-step-title">${s.shortTitle}</span>
        <span class="lc-step-sub">${s.shortSub}</span>
      </button>
    `;
  }).join("");

  const cur = getLocalizedLifecycleStage(LIFECYCLE_STAGES[lcActiveIdx], lcActiveIdx);
  const actorTitles = currentLang === "ar"
    ? window.PORTFOLIO_AR.ui.actors
    : { cust: "Customer App (Flutter)", dash: "Coordinator Web Cockpit", tech: "Technician App (Flutter)" };
  const cards = [
    { key: "cust", title: actorTitles.cust, wide: false, data: cur.cust },
    { key: "dash", title: actorTitles.dash, wide: true, data: cur.dash },
    { key: "tech", title: actorTitles.tech, wide: false, data: cur.tech }
  ];

  gridEl.innerHTML = cards
    .map(
      (c) => `
      <div class="lc-actor-card ${c.wide ? "lc-actor-card--wide" : ""} ${cur.activeKey === c.key ? "is-primary" : ""}">
        <div class="lc-actor-head">
          <span class="lc-actor-name">${c.title}</span>
          <span class="lc-actor-badge">${c.data.badge}</span>
        </div>
        <div class="lc-actor-viewport">
          <img src="${c.data.src}" alt="${c.title} — ${cur.shortTitle}" data-lc-zoom="${c.data.src}" data-lc-cap="${c.title}: ${cur.headline}" />
        </div>
        <div class="lc-actor-foot">${c.data.foot}</div>
      </div>
    `
    )
    .join("");

  const fsLabel = currentLang === "ar"
    ? getUiStr("firestoreLabel", "حالة Firestore والانتقال المتزامن")
    : "Synchronized Firestore & Domain Transition";

  telEl.innerHTML = `
    <div class="lc-tel-narrative">
      <strong>${cur.headline}</strong>
      <p>${cur.description}</p>
    </div>
    <div class="lc-tel-code">
      <span class="lc-tel-code-label">${fsLabel}</span>
      <code>${cur.firestoreDoc}</code>
    </div>
  `;
}

function setLifecycleStep(idx, stopAuto) {
  lcActiveIdx = (idx + LIFECYCLE_STAGES.length) % LIFECYCLE_STAGES.length;
  if (stopAuto && lcAutoPlaying) {
    lcAutoPlaying = false;
    stopLifecycleTimer();
    const btn = document.getElementById("lcAutoToggle");
    if (btn) btn.textContent = currentLang === "ar" ? getUiStr("lcPlay", "تشغيل العرض") : "Play Cycle";
  }
  renderLifecycle();
}

function startLifecycleTimer() {
  stopLifecycleTimer();
  lcAutoTimer = setInterval(() => {
    if (lcViewMode === "interactive" && lcAutoPlaying) {
      setLifecycleStep(lcActiveIdx + 1, false);
    }
  }, 4000);
}

function stopLifecycleTimer() {
  if (lcAutoTimer) {
    clearInterval(lcAutoTimer);
    lcAutoTimer = null;
  }
}

const LC_VIDEO_CHAPTERS = [
  {
    label: "Cycle 01 · Customer (57s)",
    src: "assets/alameya/cycles/01_cycle1_customer_journey.mp4",
    caption: "Cycle 01 (57s): Smart diagnostics, slot booking & live 3D Google Maps GPS tracking (Arabic voiceover — unmute in player)"
  },
  {
    label: "Cycle 02 · Dispatch (47s)",
    src: "assets/alameya/cycles/02_cycle2_operations_dispatch.mp4",
    caption: "Cycle 02 (47s): 5 Riyadh Zones Radar, 96% Smart Match & live phone GPS sync (Arabic voiceover — unmute in player)"
  },
  {
    label: "Cycle 03 · Technician (46s)",
    src: "assets/alameya/cycles/03_cycle3_technician_offline.mp4",
    caption: "Cycle 03 (46s): Field Technician App, night navigation map, work orders & offline drafts (Arabic voiceover — unmute in player)"
  },
  {
    label: "Cycle 04 · AMC & Loyalty (48s)",
    src: "assets/alameya/cycles/04_cycle4_governance_loyalty.mp4",
    caption: "Cycle 04 (48s): Annual Maintenance Contracts (AMC), Preventive Schedules & Governance (Arabic voiceover — unmute in player)"
  },
  {
    label: "3-App Sync (15s)",
    src: "assets/alameya/full_cycle.mp4",
    caption: "Synchronized 3-App Walkthrough: Request Slot -> Dispatcher Smart-Match & Gantt -> Tech Trip -> ZATCA Work Order"
  }
];

function getLocalizedLifecycleChapter(ch, idx) {
  if (currentLang !== "ar") return ch;
  const tr = window.PORTFOLIO_AR?.lifecycleChapters?.[idx];
  return tr ? { ...ch, label: tr.label || ch.label, caption: tr.caption || ch.caption } : ch;
}

function renderLifecycleChapters(shouldPlay) {
  const chaptersEl = document.getElementById("lcVideoChapters");
  const vidPlayer = document.getElementById("lcVideoPlayer");
  const vidCapEl = document.getElementById("lcVideoCaption");
  const vidPathEl = document.getElementById("lcVideoPath");
  if (!chaptersEl) return;

  chaptersEl.innerHTML = LC_VIDEO_CHAPTERS.map((raw, idx) => {
    const ch = getLocalizedLifecycleChapter(raw, idx);
    return `<button type="button" class="lc-chapter-btn ${idx === lcActiveVidIdx ? "active" : ""}" role="tab" aria-selected="${idx === lcActiveVidIdx}" data-lc-vid="${idx}">${ch.label}</button>`;
  }).join("");

  const cur = getLocalizedLifecycleChapter(LC_VIDEO_CHAPTERS[lcActiveVidIdx], lcActiveVidIdx);
  if (vidPlayer && cur) {
    if (vidPlayer.getAttribute("src") !== cur.src) {
      vidPlayer.src = cur.src;
    }
    if (vidCapEl) vidCapEl.textContent = cur.caption;
    if (vidPathEl) vidPathEl.textContent = cur.src;
    if (shouldPlay) {
      vidPlayer.currentTime = 0;
      vidPlayer.play().catch(() => {});
    }
  }
}

function setupLifecycle() {
  const stepsEl = document.getElementById("lcSteps");
  const gridEl = document.getElementById("lcStageGrid");
  const autoBtn = document.getElementById("lcAutoToggle");
  const modeInt = document.getElementById("lcModeInteractive");
  const modeVid = document.getElementById("lcModeVideo");
  const intWrap = document.getElementById("lcInteractiveWrap");
  const vidWrap = document.getElementById("lcVideoWrap");
  const vidPlayer = document.getElementById("lcVideoPlayer");
  const chaptersEl = document.getElementById("lcVideoChapters");

  if (!stepsEl) return;

  if (chaptersEl) {
    renderLifecycleChapters(false);
    chaptersEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-lc-vid]");
      if (!btn) return;
      lcActiveVidIdx = Number(btn.dataset.lcVid);
      renderLifecycleChapters(true);
    });
  }

  stepsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-lc-step]");
    if (!btn) return;
    setLifecycleStep(Number(btn.dataset.lcStep), true);
  });

  gridEl.addEventListener("click", (e) => {
    const img = e.target.closest("[data-lc-zoom]");
    if (!img) return;
    if (lcAutoPlaying) {
      lcAutoPlaying = false;
      stopLifecycleTimer();
      if (autoBtn) autoBtn.textContent = currentLang === "ar" ? getUiStr("lcPlay", "تشغيل العرض") : "Play Cycle";
    }
    openLightbox(img.dataset.lcZoom, img.dataset.lcCap);
  });

  if (autoBtn) {
    autoBtn.addEventListener("click", () => {
      lcAutoPlaying = !lcAutoPlaying;
      autoBtn.textContent = lcAutoPlaying
        ? (currentLang === "ar" ? getUiStr("lcPause", "إيقاف العرض") : "Pause Cycle")
        : (currentLang === "ar" ? getUiStr("lcPlay", "تشغيل العرض") : "Play Cycle");
      if (lcAutoPlaying) {
        startLifecycleTimer();
      } else {
        stopLifecycleTimer();
      }
    });
  }

  function switchMode(nextMode) {
    lcViewMode = nextMode;
    const isVid = nextMode === "video";
    modeInt.classList.toggle("active", !isVid);
    modeInt.setAttribute("aria-selected", String(!isVid));
    modeVid.classList.toggle("active", isVid);
    modeVid.setAttribute("aria-selected", String(isVid));
    intWrap.hidden = isVid;
    vidWrap.hidden = !isVid;
    if (autoBtn) autoBtn.hidden = isVid;
    if (isVid && vidPlayer) {
      vidPlayer.currentTime = 0;
      vidPlayer.play().catch(() => {});
    } else if (vidPlayer) {
      vidPlayer.pause();
    }
  }

  if (modeInt && modeVid) {
    modeInt.addEventListener("click", () => switchMode("interactive"));
    modeVid.addEventListener("click", () => switchMode("video"));
  }

  renderLifecycle();
  startLifecycleTimer();
}

const CARE_CYCLE_STAGES = [
  {
    num: "01",
    actor: "Patient",
    shortTitle: "Intake & Booking",
    shortSub: "EN-84920 · 10:00 AM",
    roleBadge: "PHASE 01 · PATIENT PORTAL & INTAKE",
    headline: "Patient Overview & Clinic Appointment Scheduling",
    story:
      "Patient Muhammad Al-Shammari (EN-84920) opens the bilingual dashboard with protected 997 Emergency access and schedules a Geriatric Extended Care visit with Dr. Khalid Al-Qahtani.",
    bullets: [
      "Dashboard surfaces upcoming appointment, MRN badge, and conditional invoice alert",
      "BookAppointmentScreen binds Dr. Khalid Al-Qahtani, 10:00 AM slot & clinical symptom chips",
      "WCAG 2.1 AA touch targets (>= 48dp) with verified Cairo + Tajawal RTL typography"
    ],
    apiDoc: "POST /api/hospital/appointments  ->  BookingCubit -> Odoo Clinic Queue",
    screens: [
      { src: "assets/enaya/cycle/02_tab_overview.png", label: "Patient Portal & 997 Guard", wide: false, primary: false },
      { src: "assets/enaya/cycle/09_book_appointment.png", label: "Appointment & Symptom Triage", wide: false, primary: true }
    ]
  },
  {
    num: "02",
    actor: "Patient / Family",
    shortTitle: "Home Care Request",
    shortSub: "Nursing · Family ID",
    roleBadge: "PHASE 02 · HOME HEALTH & FAMILY LINKAGE",
    headline: "Home-Care Dispatch & Beneficiary Selection",
    story:
      "When outpatient care shifts home, patients or registered family members book bedside nursing, physiotherapy, or lab blood draws in a 3-step guided flow.",
    bullets: [
      "Selects between self or dependent relatives via integrated Family Profile",
      "Chooses preferred clinical crew gender, visit date window & national address pin",
      "Supports Mada, Apple Pay, POS on arrival, or approved Insurance pre-authorization"
    ],
    apiDoc: "POST /api/hospital/home-care/book  ->  Assigns Field Team & Vehicle",
    screens: [
      { src: "assets/enaya/cycle/care_02_home_care_booking.png", label: "Home Care Package & Family Switcher", wide: false, primary: true },
      { src: "assets/enaya/cycle/02_tab_overview.png", label: "Live Home Care Status Card", wide: false, primary: false }
    ]
  },
  {
    num: "03",
    actor: "Doctor",
    shortTitle: "Cockpit & Queue",
    shortSub: "6 Visits · 4 Ward Beds",
    roleBadge: "PHASE 03 · ATTENDING PHYSICIAN WORKSTATION",
    headline: "Doctor Control Cockpit & Live Clinic Consultations",
    story:
      "Bookings sync immediately into Dr. Khalid Al-Qahtani's desktop command center and mobile consultation queue, uniting outpatient triage and inpatient alerts.",
    bullets: [
      "Desktop cockpit displays live counts: 6 Clinic Consults, 4 Inpatients, 1 Critical Alert",
      "Mobile Consultations queue shows EN-84920 symptoms before opening exam & lab orders",
      "Quick access to High-Alert Meds Double-Check, Clinical KPIs & Home-Visit GPS"
    ],
    apiDoc: "GET /api/hospital/dashboard/stats + /appointments  ->  Real-Time Sync",
    screens: [
      { src: "assets/enaya/cycle/12_doctor_desktop_dashboard.png", label: "Doctor Desktop Cockpit", wide: true, primary: true },
      { src: "assets/enaya/cycle/14_doctor_mobile_consultations.png", label: "Mobile Clinic Queue", wide: false, primary: true }
    ]
  },
  {
    num: "04",
    actor: "Doctor / Rehab",
    shortTitle: "Ward & Care Plan",
    shortSub: "Room 204 · 65% Goal",
    roleBadge: "PHASE 04 · EXTENDED CARE & MULTIDISCIPLINARY PLAN",
    headline: "Inpatient Bedside Rounds & Shared Recovery Plan",
    story:
      "For extended-care admission (Room 204 - Bed 1), the Doctor tracks live BP/SpO2 alongside the shared multidisciplinary Care Plan (65% completion across Rehab & Nursing).",
    bullets: [
      "Doctor Inpatients tab streams vital signs (124/80 BP, 74 bpm, 98% SpO2) & active plan",
      "CarePlanScreen unifies Physician supervision with Physiotherapy mobility goals",
      "Interactive daily exercise checklist tracks completed home/ward rehabilitation tasks"
    ],
    apiDoc: "GET /api/hospital/care-plans/active + /extended-care/my-status",
    screens: [
      { src: "assets/enaya/cycle/care_04_doctor_inpatients.png", label: "Doctor Extended-Care Rounds", wide: false, primary: true },
      { src: "assets/enaya/cycle/care_05_care_plan.png", label: "Multidisciplinary Recovery Plan", wide: false, primary: true }
    ]
  },
  {
    num: "05",
    actor: "Nurse",
    shortTitle: "Beds & Vitals",
    shortSub: "BED-204 · SpO2 98%",
    roleBadge: "PHASE 05 · NURSING STATION & BED TELEMETRY",
    headline: "Ward Bed Map & Triple-Coded Vitals Recording",
    story:
      "Nurse Maryam Al-Salem monitors the 6-bed extended-care wing on desktop & tablet/mobile, inspects occupied beds, and logs bedside vital signs that update clinical thresholds.",
    bullets: [
      "Nurse Shift Cockpit links Morse Fall Risk, Braden Wound Care, Fluid Balance & Respiratory",
      "Live Bed Map shows EN-84920 in BED-204, 3 other occupied beds & 2 sanitized vacant beds",
      "Color-blind-safe triple-coded VitalBadges (icon + label + color) flag Hypertension"
    ],
    apiDoc: "GET /extended-care/beds + POST /vitals/record  ->  Triggers Clinical Alerts",
    screens: [
      { src: "assets/enaya/cycle/15_nurse_desktop_station.png", label: "Nurse Desktop Station", wide: true, primary: false },
      { src: "assets/enaya/cycle/17_nurse_mobile_bed_map.png", label: "Hydrated Bed Map", wide: false, primary: true },
      { src: "assets/enaya/cycle/18_nurse_mobile_vitals.png", label: "Vitals Capture Form", wide: false, primary: true }
    ]
  },
  {
    num: "06",
    actor: "Pharmacy / EHR",
    shortTitle: "Rx & Medical EHR",
    shortSub: "RX/00501 · CBC Lab",
    roleBadge: "PHASE 06 · E-PRESCRIPTIONS & PATIENT EHR VAULT",
    headline: "Digital Prescriptions Synced with Patient EHR",
    story:
      "Ordered medications flow directly into PrescriptionsScreen and the Patient EHR Vault alongside diagnostic Blood Count and Kidney/Liver lab panels.",
    bullets: [
      "PrescriptionsScreen renders Amlodipine 5mg & Metformin 500mg dosages & refill counts",
      "Patients request prescription refills per medication line directly from the phone",
      "Unified EHR merges active prescriptions, CBC / Renal panels & Extended Care status"
    ],
    apiDoc: "GET /api/hospital/prescriptions + POST /prescriptions/refill-request",
    screens: [
      { src: "assets/enaya/cycle/care_06_prescriptions.png", label: "E-Prescriptions & Refills", wide: false, primary: true },
      { src: "assets/enaya/cycle/04_tab_medical_record.png", label: "Patient EHR & Lab Panels", wide: false, primary: false }
    ]
  },
  {
    num: "07",
    actor: "Discharge Team",
    shortTitle: "Discharge Ready",
    shortSub: "DSC/2601 · 75% Clear",
    roleBadge: "PHASE 07 · SAFE HOSPITAL-TO-HOME TRANSITION",
    headline: "Clinical Discharge Readiness & Family Training Gate",
    story:
      "Before patient discharge, physicians and nurses verify medication reconciliation, home equipment delivery, scheduled first home-nurse visit, and caregiver sign-off.",
    bullets: [
      "Visual readiness meter (75%) prevents premature discharge before safety checks",
      "Confirms home oxygen/mobility equipment & post-discharge nursing schedule are locked",
      "One-tap family readiness confirmation commits DSC/2026/02601 back to Odoo ERP"
    ],
    apiDoc: "POST /api/hospital/discharge-plans/confirm-readiness  ->  DSC/2026/02601",
    screens: [
      { src: "assets/enaya/cycle/care_07_discharge_plan.png", label: "Discharge Readiness Checklist", wide: false, primary: true },
      { src: "assets/enaya/cycle/care_05_care_plan.png", label: "Linked Follow-Up Care Plan", wide: false, primary: false }
    ]
  },
  {
    num: "08",
    actor: "Billing & Dark",
    shortTitle: "ZATCA & Theme",
    shortSub: "INV-0891 · WCAG AA",
    roleBadge: "PHASE 08 · ZATCA SETTLEMENT & ACCESSIBLE UX",
    headline: "ZATCA-Ready Financial Closure & High-Contrast Dark Mode",
    story:
      "All clinical encounters consolidate in My Invoices with VAT-compliant PDFs, Mada/Apple Pay checkout, and full High-Contrast Dark Mode for clinical night shifts.",
    bullets: [
      "Conditional Invoice Alert highlights INV-2026-0891 alongside historical paid receipts",
      "Supports Mada, Apple Pay, and hospital accounting desk settlement flows",
      "Full AR/EN RTL/LTR switching & WCAG 2.1 AA High-Contrast Dark Mode across screens"
    ],
    apiDoc: "POST /api/hospital/invoices/pay  ->  Settles Odoo Accounting Journal",
    screens: [
      { src: "assets/enaya/cycle/05_tab_invoices.png", label: "ZATCA Invoices & Checkout", wide: false, primary: true },
      { src: "assets/enaya/cycle/11_dark_mode_overview.png", label: "High-Contrast Dark Mode", wide: false, primary: false }
    ]
  }
];

const CC_VIDEO_CHAPTERS = [
  {
    label: "Cycle 01 · Patient Live (34s)",
    src: "assets/enaya/cycles/01_patient_demo.mp4",
    caption: "Patient Live (34s, OPPO + Live Odoo): Ali Sayed dashboard (MRN/2026/00001), Home Care booking, visit tracking, EHR & Invoices"
  },
  {
    label: "Cycle 02 · Doctor Alerts (22s)",
    src: "assets/enaya/cycles/02_doctor_demo.mp4",
    caption: "Doctor Role (22s): Early Warning System (SpO2 87% alert), clinical tools grid, deduplicated queue & inpatients"
  },
  {
    label: "Cycle 03 · Nurse Station (23s)",
    src: "assets/enaya/cycles/03_nurse_demo.mp4",
    caption: "Nurse Role (23s): Shift cockpit, Morse/Braden clinical tools, 4-bed ward map & bedside vitals capture"
  },
  {
    label: "Cycle 04 · Ambulance GPS (26s)",
    src: "assets/enaya/cycles/04_ambulance_demo.mp4",
    caption: "Ambulance Live (26s): Google Maps patient pin, route distance/ETA (19.2 km) & 3D in-app turn-by-turn navigation"
  },
  {
    label: "Cycle 05 · Odoo ERP (32s)",
    src: "assets/enaya/cycles/05_odoo_cycle_demo.mp4",
    caption: "Odoo 19 Backend (32s): Command Center (15 KPIs), Physicians, Appointments, Bed Map, Fleet Map, Billing & NPHIES"
  },
  {
    label: "8-Phase Overview (35s)",
    src: "assets/enaya/care_cycle_full.mp4",
    caption: "Complete 8-Phase Clinical Care Walkthrough (Intake -> Doctor -> Care Plan -> Nurse Bed/Vitals -> Rx -> Discharge -> ZATCA)"
  }
];

let ccActiveIdx = 0;
let ccAutoTimer = null;
let ccAutoPlaying = true;
let ccViewMode = "interactive";
let ccActiveVidIdx = 0;

function getLocalizedCareChapter(ch, idx) {
  if (currentLang !== "ar") return ch;
  const tr = window.PORTFOLIO_AR?.careChapters?.[idx];
  return tr ? { ...ch, label: tr.label || ch.label, caption: tr.caption || ch.caption } : ch;
}

function renderCareChapters(shouldPlay) {
  const chaptersEl = document.getElementById("ccVideoChapters");
  const vidPlayer = document.getElementById("ccVideoPlayer");
  const vidCapEl = document.getElementById("ccVideoCaption");
  const vidPathEl = document.getElementById("ccVideoPath");
  if (!chaptersEl) return;

  chaptersEl.innerHTML = CC_VIDEO_CHAPTERS.map((raw, idx) => {
    const ch = getLocalizedCareChapter(raw, idx);
    return `<button type="button" class="lc-chapter-btn ${idx === ccActiveVidIdx ? "active" : ""}" role="tab" aria-selected="${idx === ccActiveVidIdx}" data-cc-vid="${idx}">${ch.label}</button>`;
  }).join("");

  const cur = getLocalizedCareChapter(CC_VIDEO_CHAPTERS[ccActiveVidIdx], ccActiveVidIdx);
  if (vidPlayer && cur) {
    if (vidPlayer.getAttribute("src") !== cur.src) {
      vidPlayer.src = cur.src;
    }
    if (vidCapEl) vidCapEl.textContent = cur.caption;
    if (vidPathEl) vidPathEl.textContent = cur.src;
    if (shouldPlay) {
      vidPlayer.currentTime = 0;
      vidPlayer.play().catch(() => {});
    }
  }
}

function getLocalizedCareStage(raw, idx) {
  if (currentLang !== "ar") return raw;
  const tr = window.PORTFOLIO_AR?.careStages?.[idx];
  if (!tr) return raw;
  return {
    ...raw,
    actor: tr.actor || raw.actor,
    shortTitle: tr.shortTitle || raw.shortTitle,
    shortSub: tr.shortSub || raw.shortSub,
    roleBadge: tr.roleBadge || raw.roleBadge,
    headline: tr.headline || raw.headline,
    story: tr.story || raw.story,
    bullets: tr.bullets || raw.bullets,
    screens: raw.screens.map((sc, i) => ({ ...sc, label: tr.screens?.[i] || sc.label }))
  };
}

function renderCareCycle() {
  const stepsEl = document.getElementById("ccSteps");
  const bodyEl = document.getElementById("ccStageBody");
  if (!stepsEl || !bodyEl) return;

  stepsEl.innerHTML = CARE_CYCLE_STAGES.map((raw, idx) => {
    const s = getLocalizedCareStage(raw, idx);
    return `
      <button class="lc-step-btn ${idx === ccActiveIdx ? "active" : ""}" type="button" role="tab" aria-selected="${idx === ccActiveIdx}" data-cc-step="${idx}">
        <div class="lc-step-top">
          <span class="lc-step-num">${s.num}</span>
          <span class="lc-step-actor">${s.actor}</span>
        </div>
        <span class="lc-step-title">${s.shortTitle}</span>
        <span class="lc-step-sub">${s.shortSub}</span>
      </button>
    `;
  }).join("");

  const cur = getLocalizedCareStage(CARE_CYCLE_STAGES[ccActiveIdx], ccActiveIdx);
  const capPrefix = currentLang === "ar" ? "دورة عناية" : "Enaya Care Cycle";
  const screensHtml = cur.screens
    .map(
      (sc) => `
      <div class="cc-screen-slot ${sc.wide ? "cc-screen-slot--wide" : ""} ${sc.primary ? "is-primary" : ""}">
        <img src="${sc.src}" alt="${sc.label}" data-cc-zoom="${sc.src}" data-cc-cap="${capPrefix} (${cur.num}) — ${sc.label}" />
        <span class="cc-screen-label">${sc.label}</span>
      </div>
    `
    )
    .join("");

  const odooLabel = currentLang === "ar"
    ? getUiStr("odooLabel", "مزامنة Odoo ERP / BLoC")
    : "Odoo ERP / BLoC State Sync";

  bodyEl.innerHTML = `
    <div class="cc-narrative-card">
      <div>
        <span class="cc-role-pill">${cur.roleBadge}</span>
        <h3 style="margin-top:10px;">${cur.headline}</h3>
        <p style="margin-top:8px;">${cur.story}</p>
        <ul class="cc-bullets">
          ${cur.bullets.map((b) => `<li>${b}</li>`).join("")}
        </ul>
      </div>
      <div class="cc-api-box">
        <span>${odooLabel}</span>
        <code>${cur.apiDoc}</code>
      </div>
    </div>
    <div class="cc-screens-panel">${screensHtml}</div>
  `;
}

function setCareCycleStep(idx, stopAuto) {
  ccActiveIdx = (idx + CARE_CYCLE_STAGES.length) % CARE_CYCLE_STAGES.length;
  if (stopAuto && ccAutoPlaying) {
    ccAutoPlaying = false;
    stopCareCycleTimer();
    const btn = document.getElementById("ccAutoToggle");
    if (btn) btn.textContent = currentLang === "ar" ? getUiStr("carePlay", "تشغيل العرض") : "Play Cycle";
  }
  renderCareCycle();
}

function startCareCycleTimer() {
  stopCareCycleTimer();
  ccAutoTimer = setInterval(() => {
    if (ccViewMode === "interactive" && ccAutoPlaying) {
      setCareCycleStep(ccActiveIdx + 1, false);
    }
  }, 4500);
}

function stopCareCycleTimer() {
  if (ccAutoTimer) {
    clearInterval(ccAutoTimer);
    ccAutoTimer = null;
  }
}

function setupCareCycle() {
  const stepsEl = document.getElementById("ccSteps");
  const bodyEl = document.getElementById("ccStageBody");
  const autoBtn = document.getElementById("ccAutoToggle");
  const modeInt = document.getElementById("ccModeInteractive");
  const modeVid = document.getElementById("ccModeVideo");
  const intWrap = document.getElementById("ccInteractiveWrap");
  const vidWrap = document.getElementById("ccVideoWrap");
  const vidPlayer = document.getElementById("ccVideoPlayer");
  const chaptersEl = document.getElementById("ccVideoChapters");

  if (!stepsEl) return;

  if (chaptersEl) {
    renderCareChapters(false);
    chaptersEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cc-vid]");
      if (!btn) return;
      ccActiveVidIdx = Number(btn.dataset.ccVid);
      renderCareChapters(true);
    });
  }

  stepsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cc-step]");
    if (!btn) return;
    setCareCycleStep(Number(btn.dataset.ccStep), true);
  });

  bodyEl.addEventListener("click", (e) => {
    const img = e.target.closest("[data-cc-zoom]");
    if (!img) return;
    if (ccAutoPlaying) {
      ccAutoPlaying = false;
      stopCareCycleTimer();
      if (autoBtn) autoBtn.textContent = currentLang === "ar" ? getUiStr("carePlay", "تشغيل العرض") : "Play Cycle";
    }
    openLightbox(img.dataset.ccZoom, img.dataset.ccCap);
  });

  if (autoBtn) {
    autoBtn.addEventListener("click", () => {
      ccAutoPlaying = !ccAutoPlaying;
      autoBtn.textContent = ccAutoPlaying
        ? (currentLang === "ar" ? getUiStr("carePause", "إيقاف العرض") : "Pause Cycle")
        : (currentLang === "ar" ? getUiStr("carePlay", "تشغيل العرض") : "Play Cycle");
      if (ccAutoPlaying) {
        startCareCycleTimer();
      } else {
        stopCareCycleTimer();
      }
    });
  }

  function switchCcMode(nextMode) {
    ccViewMode = nextMode;
    const isVid = nextMode === "video";
    modeInt.classList.toggle("active", !isVid);
    modeInt.setAttribute("aria-selected", String(!isVid));
    modeVid.classList.toggle("active", isVid);
    modeVid.setAttribute("aria-selected", String(isVid));
    intWrap.hidden = isVid;
    vidWrap.hidden = !isVid;
    if (autoBtn) autoBtn.hidden = isVid;
    if (isVid && vidPlayer) {
      vidPlayer.currentTime = 0;
      vidPlayer.play().catch(() => {});
    } else if (vidPlayer) {
      vidPlayer.pause();
    }
  }

  if (modeInt && modeVid) {
    modeInt.addEventListener("click", () => switchCcMode("interactive"));
    modeVid.addEventListener("click", () => switchCcMode("video"));
  }

  renderCareCycle();
  startCareCycleTimer();
}

function updateThemeButtonText() {
  const toggleBtn = document.getElementById("themeToggle");
  if (!toggleBtn) return;
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  if (currentLang === "ar") {
    toggleBtn.textContent = isDark ? getUiStr("themeLight", "فاتح") : getUiStr("themeDark", "داكن");
  } else {
    toggleBtn.textContent = isDark ? "Light" : "Dark";
  }
}

function applyLanguage(lang) {
  currentLang = lang === "ar" ? "ar" : "en";
  localStorage.setItem("portfolio_lang", currentLang);
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

  const ar = window.PORTFOLIO_AR;
  document.title = currentLang === "ar" && ar?.meta?.title ? ar.meta.title : EN_META.title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute("content", currentLang === "ar" && ar?.meta?.description ? ar.meta.description : EN_META.description);
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    el.textContent = getUiStr(key, el.textContent);
  });

  ["cap1List", "cap2List", "cap3List"].forEach((id) => {
    const ul = document.getElementById(id);
    if (!ul) return;
    const items = currentLang === "ar" && ar?.ui?.[id.replace("List", "Items")]
      ? ar.ui[id.replace("List", "Items")]
      : EN_CAP_LISTS[id];
    if (items) {
      ul.innerHTML = items.map((item) => `<li>${item}</li>`).join("");
    }
  });

  const langBtn = document.getElementById("langToggle");
  if (langBtn) {
    langBtn.textContent = currentLang === "ar" ? "EN" : "العربية";
  }

  const ccBtn = document.getElementById("ccAutoToggle");
  if (ccBtn) {
    ccBtn.textContent = ccAutoPlaying
      ? (currentLang === "ar" ? getUiStr("carePause", "إيقاف العرض") : "Pause Cycle")
      : (currentLang === "ar" ? getUiStr("carePlay", "تشغيل العرض") : "Play Cycle");
  }
  const lcBtn = document.getElementById("lcAutoToggle");
  if (lcBtn) {
    lcBtn.textContent = lcAutoPlaying
      ? (currentLang === "ar" ? getUiStr("lcPause", "إيقاف العرض") : "Pause Cycle")
      : (currentLang === "ar" ? getUiStr("lcPlay", "تشغيل العرض") : "Play Cycle");
  }

  updateThemeButtonText();
  renderProjects();
  renderCareCycle();
  renderCareChapters(false);
  renderLifecycle();
  renderLifecycleChapters(false);
  renderMediaWork();
}

const MEDIA_WORK = [
  {
    id: "lomah",
    categories: ["deck", "video"],
    date: "2026-09",
    badgeEn: "Defense & Training · Deck & Video",
    badgeAr: "أنظمة الرماية · عرض تقديمي وفيديو",
    titleEn: "LOMAH Electronic Target System",
    titleAr: "جهاز لوما للرماية الإلكترونية (LOMAH)",
    descEn:
      "Technical presentation deck (16 slides) and product overview video prepared for the LOMAH target system.",
    descAr:
      "عرض تقديمي فني (16 شريحة) وفيديو تعريفي لمنظومة لوما للرماية الإلكترونية.",
    views: [
      { kind: "image", labelEn: "Deck Cover", labelAr: "غلاف العرض", src: "assets/media-work/lomah/lomah_deck_cover.png" },
      { kind: "video", labelEn: "Product Video", labelAr: "فيديو العرض", src: "assets/media-work/lomah/lomah_video.mp4", poster: "assets/media-work/lomah/lomah_deck_cover.png" }
    ],
    links: [
      { labelEn: "Presentation PDF (16p)", labelAr: "فتح البرزنتيشن PDF (16 ص)", href: "assets/media-work/lomah/lomah_presentation.pdf" }
    ]
  },
  {
    id: "gizan",
    categories: ["deck"],
    date: "2026-10",
    badgeEn: "Solar & Security · Full Solution & Diagram",
    badgeAr: "طاقة شمسية وكاميرات · العرض الكامل والدياجرام",
    titleEn: "Gizan Solar CCTV Power Solution",
    titleAr: "مشروع كاميرات الطاقة الشمسية — جازان",
    descEn:
      "Full solar CCTV solution presentation (20 slides) and technical wiring diagram PDF for off-grid camera installations.",
    descAr:
      "العرض التقديمي الكامل لحلول كاميرات الطاقة الشمسية (20 شريحة) والمخطط الفني (PDF) لمشروع جازان.",
    views: [
      { kind: "image", labelEn: "Full Solution", labelAr: "العرض الكامل", src: "assets/media-work/gizan/gizan_full_cover.png" }
    ],
    links: [
      { labelEn: "Full Solution PDF (20p)", labelAr: "العرض الكامل PDF (20 ص)", href: "assets/media-work/gizan/gizan_full_solution.pdf" },
      { labelEn: "System Diagram PDF", labelAr: "الدياجرام الفني PDF", href: "assets/media-work/gizan/solar_cctv_diagram_v2.pdf" }
    ]
  },
  {
    id: "smart-lighting",
    categories: ["deck", "video"],
    date: "2026-08",
    badgeEn: "Smart Infrastructure · Profiles & Video",
    badgeAr: "الإنارة الذكية · بروفايلات وفيديو",
    titleEn: "Smart Solar & Mix Street-Lighting",
    titleAr: "منظومة الإنارة الذكية (الطاقة الشمسية و Mix)",
    descEn:
      "Arabic solar streetlight profile (31 slides), Mix Streetlight final profile, and promotional showcase video covering smart street-lighting deployments.",
    descAr:
      "بروفايل الإنارة بالطاقة الشمسية بالعربية (31 شريحة)، وبروفايل Mix Streetlight النهائي، وفيديو استعراضي لمشاريع الإنارة الذكية.",
    views: [
      { kind: "image", labelEn: "Solar Profile", labelAr: "بروفايل الشمسية", src: "assets/media-work/smart-lighting/lighting_deck_cover.png" },
      { kind: "image", labelEn: "Mix Profile", labelAr: "بروفايل Mix", src: "assets/media-work/smart-lighting/mix_streetlight_cover.png" },
      { kind: "video", labelEn: "Promo Video", labelAr: "فيديو العرض", src: "assets/media-work/smart-lighting/smart_lighting_video.mp4", poster: "assets/media-work/smart-lighting/lighting_deck_cover.png" }
    ],
    links: [
      { labelEn: "Solar Profile PDF (31p)", labelAr: "بروفايل الشمسية PDF", href: "assets/media-work/smart-lighting/solar_streetlight_profile_ar.pdf" },
      { labelEn: "Mix Streetlight PDF", labelAr: "بروفايل Mix PDF", href: "assets/media-work/smart-lighting/mix_streetlight_profile_final.pdf" }
    ]
  },
  {
    id: "ozone",
    categories: ["deck"],
    date: "2026-03",
    badgeEn: "Ozone & Diriyah · 3 Technical Profiles",
    badgeAr: "أجهزة الأوزون والدرعية · 3 بروفايلات فنية",
    titleEn: "Ozone Devices & Diriyah Presentation",
    titleAr: "أجهزة الأوزون وبروفايل عرض الدرعية",
    descEn:
      "Diriyah presentation final profile, complete Ozone devices catalog, and Big Elozo ozone unit design deck.",
    descAr:
      "البروفايل النهائي لعرض الدرعية، وكتالوج جميع أجهزة الأوزون، وتصميم وحدة Big Elozo للأوزون.",
    views: [
      { kind: "image", labelEn: "Diriyah Profile", labelAr: "عرض الدرعية", src: "assets/media-work/ozone/ozone_cover.png" },
      { kind: "image", labelEn: "All Devices", labelAr: "جميع الأجهزة", src: "assets/media-work/ozone/ozone_all_cover.png" },
      { kind: "image", labelEn: "Big Elozo", labelAr: "Big Elozo", src: "assets/media-work/ozone/big_elozo_cover.png" }
    ],
    links: [
      { labelEn: "Diriyah Profile PDF", labelAr: "عرض الدرعية PDF", href: "assets/media-work/ozone/ozone_profile_final4.pdf" },
      { labelEn: "All Ozone Devices PDF", labelAr: "جميع أجهزة الأوزون PDF", href: "assets/media-work/ozone/ozone_all_devices.pdf" },
      { labelEn: "Big Elozo PDF", labelAr: "تصميم Big Elozo PDF", href: "assets/media-work/ozone/big_elozo_ozone.pdf" }
    ]
  },
  {
    id: "bus-shelter",
    categories: ["deck", "video"],
    date: "2026-06",
    badgeEn: "Urban Infrastructure · 3D Video & Deck",
    badgeAr: "البنية الحضرية · فيديو 3D وعرض فني",
    titleEn: "Smart Bus Shelter System",
    titleAr: "مشروع مظلة الباص الذكية (Bus Shelter)",
    descEn:
      "3D architectural animation video and 23-slide technical presentation showcasing smart solar bus shelter design, components, and assembly.",
    descAr:
      "فيديو 3D معماري وعرض تقديمي من 23 شريحة يوضح تصميم ومكونات وتفاصيل تركيب مظلة الباص الذكية.",
    views: [
      { kind: "image", labelEn: "Deck Cover", labelAr: "غلاف العرض", src: "assets/media-work/bus-shelter/bus_shelter_cover.png" },
      { kind: "video", labelEn: "3D Video", labelAr: "فيديو 3D", src: "assets/media-work/bus-shelter/bus_shelter_3d_video.mp4", poster: "assets/media-work/bus-shelter/bus_shelter_cover.png" }
    ],
    links: [
      { labelEn: "Presentation PDF (23p)", labelAr: "فتح البرزنتيشن PDF (23 ص)", href: "assets/media-work/bus-shelter/smart_bus_shelter_f2.pdf" }
    ]
  },
  {
    id: "sante",
    categories: ["deck"],
    date: "2026-05",
    badgeEn: "Catering & Hospitality · Company Profile",
    badgeAr: "التموين والوجبات · بروفايل تعريفي",
    titleEn: "Sante Catering Profile",
    titleAr: "بروفايل سانتي للوجبات (Sante)",
    descEn:
      "Final 10-slide company profile presentation crafted for Sante Catering services and meal operations.",
    descAr:
      "النسخة النهائية المعتمدة من بروفايل سانتي للوجبات (10 شرائح) لاستعراض خدمات التموين والتشغيل.",
    views: [
      { kind: "image", labelEn: "Profile Cover", labelAr: "غلاف البروفايل", src: "assets/media-work/sante/sante_cover.png" }
    ],
    links: [
      { labelEn: "Profile PDF (10p)", labelAr: "فتح البروفايل PDF (10 ص)", href: "assets/media-work/sante/sante_profile_final3.pdf" }
    ]
  },
  {
    id: "security-odoo",
    categories: ["video"],
    date: "2026-04",
    badgeEn: "Security & ERP · Integration Video",
    badgeAr: "الأنظمة الأمنية و Odoo · فيديو تكامل",
    titleEn: "Security Systems — Odoo ERP Integration",
    titleAr: "تكامل الأنظمة الأمنية مع Odoo ERP",
    descEn:
      "Recorded walkthrough demonstrating live synchronization between the security systems application and Odoo ERP backend.",
    descAr:
      "تسجيل عملي يوضح الربط والتكامل المباشر بين تطبيق الأنظمة الأمنية ونظام Odoo ERP.",
    views: [
      { kind: "video", labelEn: "Integration Video", labelAr: "فيديو التكامل", src: "assets/media-work/security-odoo/odoo_integration_video.mp4", poster: "assets/media-work/security-odoo/security_odoo_cover.png" }
    ],
    links: []
  },
  {
    id: "solar-profile",
    categories: ["deck"],
    date: "2026-02",
    badgeEn: "Renewable Energy · Bilingual Profiles (AR & EN)",
    badgeAr: "الطاقة المتجددة · بروفايل عربي وإنجليزي",
    titleEn: "Alalameya Solar Energy Profiles (AR & EN)",
    titleAr: "بروفايل الطاقة الشمسية — العالمية (عربي وإنجليزي)",
    descEn:
      "Complete Arabic and English corporate profiles presenting Alalameya's solar energy division, technical capabilities, and project scope.",
    descAr:
      "النسختان العربية والإنجليزية من البروفايل التعريفي لقطاع الطاقة الشمسية بالشركة العالمية.",
    views: [
      { kind: "image", labelEn: "Arabic Cover", labelAr: "الغلاف العربي", src: "assets/media-work/solar-profile/solar_profile_cover.png" },
      { kind: "image", labelEn: "English Cover", labelAr: "الغلاف الإنجليزي", src: "assets/media-work/solar-profile/solar_profile_en_cover.png" }
    ],
    links: [
      { labelEn: "Arabic Profile PDF", labelAr: "البروفايل العربي PDF", href: "assets/media-work/solar-profile/alameya_solar_profile_ar.pdf" },
      { labelEn: "English Profile PDF", labelAr: "البروفايل الإنجليزي PDF", href: "assets/media-work/solar-profile/alameya_solar_profile_en.pdf" }
    ]
  }
];

let mwActiveFilter = "all";
const mwActiveViewState = {};

function renderMediaWork() {
  const grid = document.getElementById("mediaWorkGrid");
  if (!grid) return;
  const isAr = currentLang === "ar";
  const items = MEDIA_WORK.filter((item) => mwActiveFilter === "all" || item.categories.includes(mwActiveFilter));

  grid.innerHTML = items
    .map((item) => {
      const viewIdx = mwActiveViewState[item.id] ?? 0;
      const view = item.views[viewIdx] || item.views[0];
      const title = isAr ? item.titleAr : item.titleEn;
      const badge = isAr ? item.badgeAr : item.badgeEn;
      const desc = isAr ? item.descAr : item.descEn;

      const stageHtml =
        view.kind === "video"
          ? `<video src="${view.src}" poster="${view.poster || ""}" controls playsinline preload="metadata"></video>`
          : `<img src="${view.src}" alt="${title}" loading="lazy" data-mw-zoom="${view.src}" data-mw-cap="${title}" />`;

      const switcherHtml =
        item.views.length > 1
          ? `<div class="mw-switcher">${item.views
              .map(
                (v, idx) =>
                  `<button type="button" class="mw-tab ${idx === viewIdx ? "active" : ""}" data-mw-id="${item.id}" data-mw-view="${idx}">${
                    isAr ? v.labelAr : v.labelEn
                  }</button>`
              )
              .join("")}</div>`
          : "";

      const linksHtml = item.links.length
        ? `<div class="mw-actions">${item.links
            .map(
              (l) =>
                `<a class="mw-link" href="${l.href}" target="_blank" rel="noopener">${isAr ? l.labelAr : l.labelEn} ↗</a>`
            )
            .join("")}</div>`
        : "";

      return `
        <article class="mw-card">
          <div class="mw-stage">${stageHtml}</div>
          ${switcherHtml}
          <div class="mw-body">
            <div class="mw-meta">
              <span>${badge}</span>
              <span>${item.date}</span>
            </div>
            <h3 class="mw-title">${title}</h3>
            <p class="mw-desc">${desc}</p>
            ${linksHtml}
          </div>
        </article>
      `;
    })
    .join("");
}

function setupMediaWork() {
  const filterBar = document.getElementById("mwFilterBar");
  const grid = document.getElementById("mediaWorkGrid");
  if (filterBar) {
    filterBar.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-mw-filter]");
      if (!btn) return;
      mwActiveFilter = btn.dataset.mwFilter;
      filterBar.querySelectorAll("[data-mw-filter]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderMediaWork();
    });
  }
  if (grid) {
    grid.addEventListener("click", (e) => {
      const tab = e.target.closest("[data-mw-view]");
      if (tab) {
        mwActiveViewState[tab.dataset.mwId] = Number(tab.dataset.mwView);
        renderMediaWork();
        return;
      }
      const img = e.target.closest("[data-mw-zoom]");
      if (img) {
        openLightbox(img.dataset.mwZoom, img.dataset.mwCap);
      }
    });
  }
  renderMediaWork();
}

snapshotEnglishBaseline();
renderProjects();
setupCareCycle();
setupLifecycle();
setupMediaWork();
setupInteractions();
applyLanguage(currentLang);
loadReleasesManifest();
