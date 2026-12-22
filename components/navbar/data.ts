import {
  Activity,
  BellRing,
  BookA,
  BookOpenCheck,
  Bot,
  BrainCircuit,
  BriefcaseBusiness,
  Building2,
  CirclePlay,
  ClipboardCheck,
  ClipboardList,
  Cloud,
  CodeXml,
  Compass,
  Cpu,
  FileCheck,
  FileLock,
  Fingerprint,
  Gavel,
  Handshake,
  HeartPulse,
  Info,
  Landmark,
  LayoutGrid,
  Library,
  Lightbulb,
  ListChecks,
  Mail,
  MapPin,
  MessageSquareText,
  MonitorCog,
  Network,
  Presentation,
  RadioTower,
  RefreshCw,
  Route,
  Router,
  ScanSearch,
  ScrollText,
  SearchCheck,
  SlidersHorizontal,
  TriangleAlert,
  UserCheck,
  UsersRound,
  Video,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export type Item = {
  icon: LucideIcon;
  title: string;
  desc: string;
  href: string;
};
export type Column = { heading: string; items: Item[]; note?: string };
export type Menu = {
  label: string;
  width: number;
  height: number;
  image: string;
  imageWidth: number;
  caption: { title: string; sub: string };
  columns: Column[];
  links: { icon: LucideIcon; label: string; href: string }[];
  footnote?: string;
};

const i = (icon: LucideIcon, title: string, desc: string): Item => ({
  icon,
  title,
  desc,
  href: "#",
});
const l = (icon: LucideIcon, label: string) => ({ icon, label, href: "#" });

export const menus: Menu[] = [
  {
    label: "Platform",
    width: 1256,
    height: 406,
    image: "/navbar/1.png",
    imageWidth: 296,
    caption: {
      title: "Enterprise & multi-entity",
      sub: "Targeted for a later release",
    },
    columns: [
      {
        heading: "Compliance & regulatory",
        items: [
          i(
            ScanSearch,
            "Regulatory intelligence",
            "Track approved regulatory sources and changes.",
          ),
          i(
            MapPin,
            "Regulatory applicability",
            "Understand obligations in entity-specific context.",
          ),
          i(
            Workflow,
            "Compliance automation",
            "Map requirements, controls and readiness.",
          ),
          i(
            Activity,
            "Continuous controls monitoring",
            "Connect tests, observations and control records.",
          ),
        ],
      },
      {
        heading: "Evidence & risk",
        items: [
          i(
            FileCheck,
            "Evidence & verifiable proof",
            "Assess sufficiency and prepare scoped proof.",
          ),
          i(
            TriangleAlert,
            "Risk & remediation",
            "Review gaps, risks and corrective actions.",
          ),
          i(
            ClipboardCheck,
            "Audit workspace",
            "Prepare scoped evidence for independent review.",
          ),
          i(
            Handshake,
            "Third-party risk",
            "Organize vendor intake and reviews.",
          ),
        ],
      },
      {
        heading: "Governance & enterprise",
        items: [
          i(
            Bot,
            "Governed AI & agents",
            "Explore scoped AI assistance and delegated actions.",
          ),
          i(
            UsersRound,
            "Policy, people & access",
            "Manage policy and access workflows.",
          ),
          i(
            MessageSquareText,
            "Trust & questionnaires",
            "Prepare approved trust disclosures.",
          ),
          i(
            Network,
            "Enterprise & multi-entity",
            "Explore regional and entity-scoped design.",
          ),
        ],
      },
    ],
    links: [
      l(LayoutGrid, "Platform overview"),
      l(Route, "Explore the workflow"),
    ],
    footnote:
      "Capabilities shown reflect design intent, not general availability.",
  },
  {
    label: "Solutions",
    width: 1256,
    height: 464,
    image: "/navbar/2.png",
    imageWidth: 296,
    caption: { title: "Technology & SaaS", sub: "Readiness entry point" },
    columns: [
      {
        heading: "By role",
        items: [
          i(
            SlidersHorizontal,
            "Compliance & Risk",
            "Coordinate controls and risk reviews.",
          ),
          i(Gavel, "Legal & Regulatory", "Understand applicable obligations."),
          i(
            MonitorCog,
            "Security & IT",
            "Connect tests, evidence and remediation.",
          ),
          i(
            Handshake,
            "Trust & Vendor Teams",
            "Assess suppliers and prepare disclosures.",
          ),
          i(
            SearchCheck,
            "Auditors & Assessors",
            "Explore scoped evidence review.",
          ),
          i(Presentation, "Executives", "Understand exposure and readiness."),
        ],
      },
      {
        heading: "By objective",
        items: [
          i(
            ListChecks,
            "Audit Readiness",
            "Prepare for independent assessment.",
          ),
          i(
            RefreshCw,
            "Continuous Compliance",
            "Monitor control effectiveness.",
          ),
          i(
            BellRing,
            "Regulatory Change",
            "Track approved sources and changes.",
          ),
          i(Fingerprint, "Evidence Assurance", "Review and verify evidence."),
        ],
        note: "Zonveta supports your preparation. It does not certify organizations or guarantee compliance.",
      },
      {
        heading: "By organization",
        items: [
          i(Cloud, "Technology & SaaS", "Readiness-focused workflows."),
          i(
            Building2,
            "Enterprise & Multi-Entity",
            "Entity and regional scope.",
          ),
          i(RadioTower, "Telecommunications", "Limited design partner scope."),
          i(Landmark, "Fintech", "Readiness; qualified scope only."),
        ],
        note: "Not sure where you fit? Request a demo and we will go through your scope together.",
      },
    ],
    links: [l(UsersRound, "View all solutions")],
    footnote: "Benefits describe design intent, not guaranteed outcomes.",
  },
  {
    label: "Frameworks",
    width: 1256,
    height: 390,
    image: "/navbar/3.png",
    imageWidth: 296,
    caption: {
      title: "ISO/IEC 42001",
      sub: "Educational resource on the roadmap",
    },
    columns: [
      {
        heading: "Readiness pilot targets",
        items: [
          i(
            ClipboardList,
            "SOC 2 readiness",
            "Audit criteria. Planned controlled pilot.",
          ),
          i(
            FileLock,
            "ISO/IEC 27001 readiness",
            "ISMS standard. Planned controlled pilot.",
          ),
        ],
        note: "Readiness helps you prepare. An independent auditor or certification body makes the final assessment.",
      },
      {
        heading: "Standards, educational",
        items: [
          i(
            BrainCircuit,
            "ISO/IEC 42001",
            "AI management system standard; roadmap.",
          ),
        ],
        note: "Educational pages explain a requirement. They do not mean Zonveta supports it today.",
      },
      {
        heading: "Regulations, educational",
        items: [
          i(UserCheck, "GDPR", "EU data protection regulation."),
          i(Cpu, "EU AI Act", "EU AI regulation."),
          i(Router, "NIS2", "EU directive; national scope matters."),
          i(Landmark, "DORA", "EU financial-sector regulation."),
          i(
            HeartPulse,
            "HIPAA",
            "US health information rules. Please do not send health records.",
          ),
        ],
      },
    ],
    links: [l(Library, "Explore frameworks and regulations")],
    footnote: "Availability subject to qualification.",
  },
  {
    label: "Resources",
    width: 930,
    height: 354,
    image: "/navbar/4.png",
    imageWidth: 296,
    caption: { title: "Guides", sub: "In preparation" },
    columns: [
      {
        heading: "Learn",
        items: [
          i(Lightbulb, "Insights", "Analysis and product perspectives."),
          i(
            BookOpenCheck,
            "Guides",
            "Practical readiness and evidence guides.",
          ),
          i(BookA, "Glossary", "Clear regulatory and assurance definitions."),
        ],
      },
      {
        heading: "Explore",
        items: [
          i(
            CirclePlay,
            "Product Tour",
            "Illustrative workflow; clearly labeled.",
          ),
          i(Video, "Webinars", "Published events and recordings."),
          i(CodeXml, "Developer Docs", "Operational API guidance when ready."),
          i(ScrollText, "Release Notes", "Verified changes only."),
        ],
      },
    ],
    links: [l(Library, "Resource center")],
  },
  {
    label: "Company",
    width: 776,
    height: 292,
    image: "/navbar/5.png",
    imageWidth: 236,
    caption: { title: "Contact", sub: "Pilot and design partner inquiries" },
    columns: [
      {
        heading: "About Zonveta",
        items: [
          i(
            Compass,
            "Our Approach",
            "Evidence-led and governed AI principles.",
          ),
        ],
      },
      {
        heading: "Connect",
        items: [
          i(Mail, "Contact", "General business inquiries."),
          i(Handshake, "Partners", "Approved partner information."),
          i(
            BriefcaseBusiness,
            "Careers",
            "Maintained vacancies or career information.",
          ),
        ],
      },
    ],
    links: [l(Info, "About Zonveta")],
  },
];