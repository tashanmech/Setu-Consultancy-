import heroEnterpriseBridge from '../assets/images/hero_enterprise_bridge_1798181758047.jpg';
import aboutSapConsulting from '../assets/images/about_sap_consulting_1798181758918.jpg';
import industryManufacturing from '../assets/images/industry_manufacturing_1798181759247.jpg';
import industryAutomotive from '../assets/images/industry_automotive_1798181758530.jpg';
import industryLogistics from '../assets/images/industry_logistics_1798181756446.jpg';
import industryEngineering from '../assets/images/industry_engineering_1798181758582.jpg';

export const BRAND = {
  name: 'Setu Consultancy',
  tagline: 'Bridging Business Challenges with SAP & Enterprise Solutions',
  location: 'India',
  email: 'your@email.com',
  phoneDisplay: '+91 7588620318',
  phoneHref: 'tel:+917588620318',
  whatsappHref:
    'https://wa.me/917588620318?text=Hello%20Setu%20Consultancy%2C%20I%20would%20like%20to%20discuss%20SAP%20consulting%20services.',
  heroImage: heroEnterpriseBridge,
  aboutImage: aboutSapConsulting,
};

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Services', href: '#services' },
  { label: 'Industries', href: '#industries' },
  { label: 'Testimonials', href: '#testimonials' },
];

export const VALUE_PILLARS = [
  {
    id: 'partnerships',
    title: 'Collaborative Partnerships',
    description:
      'We embed directly alongside your plant, finance, and IT leads—prioritizing practical process ownership over slide-deck consulting.',
    iconName: 'Handshake' as const,
  },
  {
    id: 'certified',
    title: 'Certified Excellence',
    description:
      'ISO-aligned governance, structured testing protocols, and seasoned SAP practitioners who deliver clean, maintainable configurations.',
    iconName: 'Award' as const,
  },
  {
    id: 'focus',
    title: 'Mid-Market & Enterprise Focus',
    description:
      'Right-sized delivery frameworks that match the agility of growing mid-market companies and the compliance rigor of multi-entity enterprises.',
    iconName: 'Building2' as const,
  },
];

export const CORE_SOLUTIONS = [
  {
    id: 's4hana',
    title: 'SAP S/4HANA Implementation & Migration',
    description:
      'Greenfield deployments, Brownfield ECC-to-S/4HANA conversions, and selective data transitions engineered for predictable go-lives and clean core readiness.',
    highlights: 'Readiness assessment · Data migration · Cutover governance',
    iconName: 'Layers' as const,
    serviceOption: 'SAP S/4HANA Implementation & Migration',
  },
  {
    id: 'modules',
    title: 'SAP SD MM PP FI EP QM VMS etc.',
    description:
      'Deep functional configuration across core logistics, finance, production planning, enterprise portal, quality management, and vehicle management modules.',
    highlights: 'SD & MM · PP & QM · FI/CO · EP & VMS',
    iconName: 'Cpu' as const,
    serviceOption: 'SAP Functional Modules (SD, MM, PP, FI, EP, QM, VMS)',
  },
  {
    id: 'abap',
    title: 'Techno-Functional ABAP & Integration',
    description:
      'Custom RICEF developments, Fiori extensions, OData APIs, IDoc/PI/PO middleware, and BTP integrations connecting SAP cleanly with third-party systems.',
    highlights: 'ABAP on HANA · Fiori & OData · API & EDI integration',
    iconName: 'Code2' as const,
    serviceOption: 'Techno-Functional ABAP & Integration',
  },
  {
    id: 'ams',
    title: 'Cloud & Managed Support (AMS)',
    description:
      'Proactive L1/L2/L3 application management, SLA-backed incident resolution, minor enhancements, and cloud landscape stabilization round the clock.',
    highlights: '24/7 SLA desk · Root-cause fixes · Continuous tuning',
    iconName: 'ShieldCheck' as const,
    serviceOption: 'Cloud & Managed Support (AMS)',
  },
];

export const COMPREHENSIVE_SERVICES = [
  {
    number: '01',
    title: 'Implementation and Rollouts',
    description:
      'End-to-end SAP deployments and multi-plant or regional template rollouts using structured fit-to-standard workshops and rigorous UAT sign-offs.',
    iconName: 'Rocket' as const,
  },
  {
    number: '02',
    title: 'Support AMS',
    description:
      'Flexible ticket-based and dedicated pod models keeping daily finance, procurement, manufacturing, and sales operations running smoothly.',
    iconName: 'Headphones' as const,
  },
  {
    number: '03',
    title: 'ERP Consulting Services',
    description:
      'Business process audits, module harmonization, GST/regulatory alignment, and practical roadmaps linking ERP investments to measurable ROI.',
    iconName: 'Compass' as const,
  },
  {
    number: '04',
    title: 'Custom Development & Enhancements',
    description:
      'Performance-tuned ABAP reports, smart workflows, barcode/RF shop-floor interfaces, and tailored Fiori apps built without compromising upgradeability.',
    iconName: 'Wrench' as const,
  },
  {
    number: '05',
    title: 'System Upgrades',
    description:
      'Seamless Enhancement Pack upgrades, database migrations, Unicode conversions, and SAP S/4HANA version refreshes with zero unscheduled downtime.',
    iconName: 'RefreshCw' as const,
  },
  {
    number: '06',
    title: 'Staffing & Corporate Training',
    description:
      'Vetted techno-functional SAP contractors for peak project phases alongside role-based end-user training that accelerates post-go-live adoption.',
    iconName: 'Users' as const,
  },
];

export interface IndustryItem {
  id: string;
  label: string;
  headline: string;
  challenge: string;
  solution: string;
  outcomes: string[];
  modules: string;
  image?: string;
  visualType: 'image' | 'chemicals' | 'services';
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'manufacturing',
    label: 'Manufacturing',
    headline: 'Connected shop-floor execution with real-time costing accuracy',
    challenge:
      'Disconnected BOMs, manual production confirmation, and delayed variance reporting obscure true plant profitability across shifts.',
    solution:
      'Setu integrates MRP planning, shop-floor scheduling, batch quality checks, and automated period-end costing within a unified SAP S/4HANA core.',
    outcomes: [
      'Real-time WIP visibility and material consumption tracking',
      'Automated inspection lots tied directly to vendor and batch records',
      'Faster month-end production variance reconciliation',
    ],
    modules: 'SAP PP · MM · QM · FI/CO',
    image: industryManufacturing,
    visualType: 'image',
  },
  {
    id: 'auto',
    label: 'Auto & Mobility',
    headline: 'High-velocity scheduling and end-to-end vehicle lifecycle control',
    challenge:
      'OEM and Tier-1 suppliers navigate tight JIT/JIS delivery windows, complex variant configurations, and warranty traceability requirements.',
    solution:
      'We implement SAP VMS, scheduling agreements, EDI supplier portals, and serial-level quality tracking tailored for automotive production lines.',
    outcomes: [
      'Seamless OEM schedule ingestion and dispatch synchronization',
      'Full VIN and sub-assembly traceability from procurement to dealer',
      'Streamlined warranty claim validation and spare-parts distribution',
    ],
    modules: 'SAP VMS · SD · PP · QM',
    image: industryAutomotive,
    visualType: 'image',
  },
  {
    id: 'chemicals',
    label: 'Chemicals',
    headline: 'Formula precision, batch traceability, and compliance by design',
    challenge:
      'Process manufacturers face fluctuating raw material potency, stringent regulatory reporting, and complex co-product/by-product costing.',
    solution:
      'Our functional specialists deploy recipe management, shelf-life monitoring, hazard-class controls, and active-ingredient batch valuation in SAP.',
    outcomes: [
      'Automated certificate of analysis (COA) generation on dispatch',
      'Accurate potency-adjusted inventory and yield variance tracking',
      'Audit-ready EHS documentation and recall readiness',
    ],
    modules: 'SAP PP-PI · QM · MM · EHS',
    visualType: 'chemicals',
  },
  {
    id: 'retail',
    label: 'Retail & Distribution',
    headline: 'Multi-channel inventory accuracy from warehouse dock to customer',
    challenge:
      'Stockouts across regional depots, fragmented pricing rebates, and slow order-to-cash cycles erode distributor margins.',
    solution:
      'Setu streamlines replenishment planning, automated pricing conditions, GST e-invoicing, and barcode-enabled warehouse dispatch workflows.',
    outcomes: [
      'Unified stock visibility across plants, depots, and third-party hubs',
      'Error-free scheme, discount, and rebate settlement automation',
      'Faster order fulfillment with direct e-way bill and logistics sync',
    ],
    modules: 'SAP SD · MM · WM/EWM · FI',
    image: industryLogistics,
    visualType: 'image',
  },
  {
    id: 'engineering',
    label: 'Engineering & Construction',
    headline: 'Tight cost control across multi-year projects and milestones',
    challenge:
      'Budget overruns happen when site procurement, subcontractor billing, and engineering change orders live outside core finance.',
    solution:
      'We connect Work Breakdown Structures (WBS), site inventory transfers, retention accounting, and milestone-based client billing inside SAP.',
    outcomes: [
      'Committed vs. actual project cost tracking at every WBS element',
      'Controlled site material indents and subcontractor RA bill verification',
      'Live cash-flow forecasting linked to contract billing milestones',
    ],
    modules: 'SAP PS · MM · FI/CO · SD',
    image: industryEngineering,
    visualType: 'image',
  },
  {
    id: 'professional',
    label: 'Professional Services',
    headline: 'Margin visibility across engagements, consultants, and billing',
    challenge:
      'Spreadsheet-based timesheets and delayed WIP recognition create revenue leakage and blind spots in consultant utilization.',
    solution:
      'Setu configures structured engagement accounting, role-based resource planning, automated milestone invoicing, and executive margin dashboards.',
    outcomes: [
      'Real-time billable utilization tracking across service practices',
      'Shortened quote-to-cash cycle with automated milestone billing',
      'Clear engagement-level P&L reporting for leadership decisions',
    ],
    modules: 'SAP FI/CO · PS · SD · EP',
    visualType: 'services',
  },
];

export const METRICS = [
  { target: 10, suffix: '+', label: 'Projects Delivered', detail: 'End-to-end SAP initiatives' },
  { target: 99, suffix: '%', label: 'On-Time Delivery', detail: 'Structured cutover discipline' },
  { target: 15, suffix: '+', label: 'Combined Years Experience', detail: 'Senior techno-functional core' },
  { staticValue: '24/7', label: 'Dedicated Support', detail: 'SLA-backed AMS coverage' },
];

export const TESTIMONIALS = [
  {
    quote:
      'Setu Consultancy brought rare calm to our S/4HANA migration. Their team mapped every shop-floor exception before cutover, and our plants went live on Monday morning with zero dispatch disruption.',
    name: 'Rajesh Kulkarni',
    role: 'Chief Operating Officer',
    company: 'Precision Forgings India',
    engagement: 'S/4HANA Migration · PP, MM & FI',
  },
  {
    quote:
      'What stood out was their techno-functional depth. Instead of handing off tickets between separate ABAP and functional vendors, Setu resolved our VMS and EDI integration bottlenecks in half the projected timeline.',
    name: 'Ananya Deshmukh',
    role: 'Head of IT',
    company: 'Deccan Mobility Systems',
    engagement: 'VMS & ABAP Integration',
  },
  {
    quote:
      'Their AMS team understands how a multi-depot distribution business actually closes its books. Month-end reconciliation and e-invoicing support have never been more responsive or transparent.',
    name: 'Vikram Nair',
    role: 'Operations Manager',
    company: 'Sahyadri Distribution Group',
    engagement: '24/7 Managed AMS · SD & FI',
  },
];

export const SERVICE_OPTIONS = [
  'SAP S/4HANA Implementation & Migration',
  'SAP Functional Modules (SD, MM, PP, FI, EP, QM, VMS)',
  'Techno-Functional ABAP & Integration',
  'Cloud & Managed Support (AMS)',
  'Implementation and Rollouts',
  'ERP Consulting Services',
  'Custom Development & Enhancements',
  'System Upgrades',
  'Staffing & Corporate Training',
  'General Consultation',
];
