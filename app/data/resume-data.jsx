import React from 'react';
import { jrScreenImages } from './jrfood';
import { practice, toolkit } from './studio-practice';
import { Users, Shield, Clock, Layers, PenTool, Utensils, Search, MousePointer, CheckSquare, Monitor, UserPlus } from 'lucide-react';


export const RESUME_DATA = {
  name: "Kissinger Hu",
  role: "Senior Product Designer | UX/UI",
  location: "Sydney, NSW",
  contact: {
    email: "huweina98@gmail.com",
    phone: "0415056842",
    linkedin: "https://www.linkedin.com/in/kissingerhu",
    website: "https://www.kissingerhu.com"
  },
  summary: "I'm a product and UI/UX designer with five years of experience across enterprise, fintech and client products. Most recently, I set UX/UI direction as the sole designer across Surf Life Saving Australia's national platforms, simplifying complex rules and data through considered interaction design, reusable systems and close engineering collaboration.",
  skills: practice.map(item => item.skill),
  tools: toolkit.map(tool => tool.name),
  experience: [
    {
      company: "Surf Life Saving Australia (SLSA)",
      role: "UI/UX Designer",
      period: "05/2023 - 05/2026",
      description: "Sole designer across member and operational products, partnering with 1-2 BAs, an architect, 7-9 developers, 2 QA specialists and business stakeholders.",
      achievements: [
        "Led UX/UI for SLS Hub, replacing the legacy Members Area with a live desktop and mobile portal for memberships, awards, patrols and applications, including light and dark themes.",
        "Used guided states and contextual actions to clarify permissions, eligibility and request status. Near-monthly reviews with module users informed flows and stakeholder alignment.",
        "Modernised SurfGuard's crowded screens through task hierarchy, search, filtering and table interactions while preserving business rules and permissions. Selected redesigned modules are live.",
        "Established shared Figma components and interaction patterns, documented responsive states and field behaviour, and wrote Jira user stories and Confluence decisions alongside implementation reviews.",
        "Restructured Member Join across the public website, SLS Hub and SurfGuard. Put membership choices and fees before account creation and designed conditional family, guardian, payment and approval flows. Design V1 complete; implementation pending.",
        "Refined SurfCom ICEMS incident and notification workflows for operational users making time-critical decisions."
      ]
    },
    {
      company: "Life Byte System",
      role: "UI/UX Designer | Full-time",
      period: "01/2023 - 05/2023",
      description: "Led UX/UI design for HubX, a desktop platform for brokerage risk teams to manage multiple trading servers.",
      achievements: [
        "Designed forms for bulk updates and dashboards for reviewing trading activity across MetaTrader servers.",
        "Established information architecture and reusable table, form and card patterns, using precise numeric formatting and visual hierarchy to keep dense financial data readable.",
        "Defined field rules and interaction behaviour for engineering and QA. Reviewed front-end builds with developers to resolve visual and functional discrepancies."
      ]
    },
    {
      company: "Async Working",
      role: "UI/UX Designer | Project contract",
      period: "04/2022 - 01/2023",
      description: "Project contract designing CourtCanva, a client court-customisation and commerce platform.",
      achievements: [
        "Owned court configuration, visual previews, quoting and purchase UX/UI, extending the existing direction into responsive flows and upgraded typography, layout and reusable styles.",
        "Reorganised design tools and clarified preview access using feedback. Improved toolbar contrast and adapted client requirements with BAs and developers."
      ]
    },
    {
      company: "Freelance",
      role: "UI/UX Designer | Project-based",
      period: "06/2021 - 04/2022",
      description: "Independent, project-based UI/UX work for NOOTEE and JR Food Court.",
      achievements: [
        "NOOTEE: Designed a client-commissioned note-taking app, using interviews, surveys and competitor analysis to guide note organisation and retrieval.",
        "JR Food Court: Designed an internal mobile app for lunch ordering and table booking, including navigation and core task flows."
      ]
    }
  ],
  education: [
    {
      degree: "Master of International Business",
      school: "The University of Sydney",
      year: "2022 - 2023"
    },
    {
      degree: "Bachelor of Applied Finance and Accounting",
      school: "Australian National Institute of Management and Commerce",
      year: "2019 - 2021"
    }
  ],
  projects: [
    {
      id: "surfguard",
      title: "SurfGuard (SLSA)",
      subtitle: "Legacy Modernisation · Partially Live",
      category: "Legacy Modernisation",
      summary: "Led the UX modernisation of a dense legacy operational platform, restructuring high-volume data tables, search, filtering and multi-step workflows into a scalable component-based experience designed to reduce avoidable errors and steps while preserving complex permissions and business rules.",
      tags: ["Enterprise", "Legacy Modernisation", "Design System", "Multi-device"],
      gradient: "from-blue-700 to-cyan-600",
      image: "/surfguard/SLS Hub Hero.png",
      icon: <Shield />,
      isCaseStudy: true,
      finalDesignLink: "case-context",
      details: {
        role: "UI/UX Designer",
        year: "2023-2026",
        platform: "Web (Desktop + Mobile + Tablet)",
        tools: "Figma, Jira, Confluence",
        
        toc: [
          { id: "summary", label: "Summary" },
          { id: "what-i-owned", label: "What I Owned" },
          { id: "design-system", label: "Design System & Delivery" },
          { id: "responsive", label: "Mobile & Tablet Coverage" },
          { id: "qa-support", label: "QA & Implementation Support" },
          { id: "wrap-up", label: "Wrap-up" }
        ],

        contentSections: [
          {
            id: "summary",
            type: "surfguard-overview",
            title: "Redesigning SurfGuard.",
            context: "Surf Life Saving Australia was rebuilding its legacy PHP system in-house for the cloud, with a new security model.",
            contribution: "I brought pending requests onto the dashboard and added Quick View so club administrators could check a member’s details without leaving search results.",
            role: "SurfGuard modules",
            tasks: [
              { icon: "members", label: "Members", detail: "Find and edit records, manage family groups, review applications and process transfers." },
              { icon: "education", label: "Education", detail: "Check candidate qualifications, submit assessments and allocate awards." },
              { icon: "patrols", label: "Patrols", detail: "Roster patrol teams, authorise requests, manage substitutes and log hours." },
              { icon: "reports", label: "Reports", detail: "Check award and membership history, compare patrol hours and run custom reports." },
              { icon: "club", label: "Org Management", detail: "Update club details, officers, committees, fees and equipment." },
              { icon: "nippers", label: "Nippers", detail: "Coordinate age managers and sessions, allocate awards and issue certificates." },
              { icon: "admin", label: "System Admin", detail: "Manage user accounts, groups, special access and email templates." },
              { icon: "maintenance", label: "Maintenance", detail: "Maintain award and assessor settings, SMS notifications and equipment options." },
              { icon: "absamp", label: "ABSAMP", detail: "Access beach information through the Australian Beach Safety and Management Program." }
            ]
          },
          {
            id: "what-i-owned",
            type: "surfguard-ownership",
            title: "What I Owned"
          },
          {
            id: "design-system",
            type: "artifact-delivery",
            title: "Design System & Delivery",
            content: "Built and maintained a 50+ component Figma design system, including approximately four SLSA-specific components and patterns. Delivered developer-ready design systems — scalable Figma components, documented interaction states and UI patterns aligned with front-end implementation — plus clickable prototypes for end-to-end validation.",
            artifacts: [
              {
                label: "ARTIFACT 01",
                title: "Shared Component Library",
                description: "50+ reusable Figma components, including approximately four SLSA-specific components and patterns, ensuring consistency across modules.",
                image: "/surfguard/Ul Design System SG.png",
                linkUrl: "https://www.figma.com/design/keE51vjv5xu2WiNnVObf5c/UI-Design-System---SG?node-id=2-39&t=SHainmf0XnJxPm78-1"
              },
              {
                label: "ARTIFACT 02",
                title: "Dev Mode Specs",
                description: "Implementation-ready handoff with spacing, tokens, and interaction annotations.",
                image: "/surfguard/SurfGuard Dev Mode.png",
                linkUrl: "https://www.figma.com/design/PtpQ1q57zmzz7pZWRQuDwX/SurfGuard-Dev-Mode?node-id=426-50&t=wrBP4Gh8oJtX5R2G-1"
              },
              {
                label: "ARTIFACT 03",
                title: "Clickable Prototypes",
                description: "Full flow validation for developers and stakeholders across end-to-end journeys.",
                figmaUrl: "https://www.figma.com/embed?embed_host=share&url=https://www.figma.com/proto/9LLFJrvwoOhqIXs0xgAJbs/SG-Clickable-Prototype--Copy-?page-id=0%3A1&node-id=35110-523921&p=f&viewport=640%2C1683%2C0.02&t=0GkjNPDEeVsAUXCE-1&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=36365%3A1519657&show-proto-sidebar=1",
                fullWidth: true
              }
            ],
            processItems: [
              "Design-to-development collaboration with BAs, the architect, developers, QA specialists and senior stakeholders.",
              "Monthly module-user reviews to validate live operational needs and guide continuous refinement.",
              "Ongoing refinement and UI QA to protect design intent during the build phase."
            ]
          },

          {
            id: "responsive",
            type: "responsive-device",
            title: "Mobile & Tablet Coverage",
            content: "SurfGuard's modernisation includes mobile and tablet use as a first-class requirement, with selected redesigned modules now live. I designed responsive layouts across key workflows to keep operational tasks usable under smaller viewports and real-world constraints.",
            checkItems: [
              "Navigation density and action placement across breakpoints.",
              "Mobile/tablet-friendly forms and step progression.",
              "Table/list responsiveness — priority columns, inline actions, overflow rules.",
              "Modal/overlay behaviour and safe touch targets."
            ],
            deviceImages: {
              tablet: "/surfguard/SG Tablet screenshot.png",
              phone: "/surfguard/SG Mobile screenshot.png"
            }
          },
          {
            id: "qa-support",
            type: "qa-console",
            title: "QA & Implementation Support",
            content: "Throughout development, I combined monthly module-user reviews with UI QA per ticket and actionable feedback from real device/browser behaviour. These reviews targeted avoidable errors, unnecessary steps and task completion time.",
            qaItems: [
              {
                title: "UI Ticket Testing",
                description: "Performed testing per ticket + recorded feedback for continuous iteration."
              },
              {
                title: "Cross-browser & Responsive",
                description: "Verified layout integrity across Chrome, Edge, Safari and multiple viewports."
              },
              {
                title: "Flow Consistency",
                description: "Validated edge cases, invalid states, and empty states logic."
              },
              {
                title: "Visual Regression",
                description: "Ensured interaction accuracy and protected design fidelity against specs."
              }
            ]
          },
          {
            id: "wrap-up",
            type: "wrapup-section",
              title: "Wrap-up",
            heroText: "",
            outcomes: [],
            statusBar: {
              label: "Project Status",
              value: "Partially Live",
              badges: [
                { text: "✓ Selected Modules Live", type: "done" },
                { text: "⚙️ Incremental Rollout", type: "pending" }
              ]
            },
            content: ""
          }
        ]
      }
    },
    {
      id: "slshub",
      title: "SLS Hub — National Member Portal",
      subtitle: "Live National Portal · 2024-2026",
      category: "Platform",
      summary: "Led the end-to-end design of SLS Hub, the live national member portal serving a network of 200,000+ members across 316 clubs. Unified memberships, awards, patrols, submissions and admin operations through clear rule-driven workflows across desktop, mobile and dark mode.",
      tags: ["Portal", "Transactions", "Governance", "Live Product"],
      gradient: "from-yellow-600 to-orange-500",
      image: "/slshub/SLS Hub Hero.png",
      icon: <Users />,
      isCaseStudy: true,
      finalDesignLink: "case-context",
      details: {
        role: "UI/UX Designer",
        year: "2024-2026",
        platform: "Web + Mobile (responsive) + Dark mode",
        tools: "Figma, Jira, Confluence",
        
        toc: [
          { id: "summary", label: "Summary" },
          { id: "module-coverage", label: "Module Coverage" },
          { id: "rules-governance", label: "Rules & Governance" },
          { id: "design-system", label: "Design System & Delivery" },
          { id: "responsive-dark", label: "Responsive & Dark Mode" },
          { id: "guides-enablement", label: "Guides & Enablement" },
          { id: "quality-readiness", label: "Quality & Release Readiness" },
          { id: "selected-screens", label: "Selected Screens" }
        ],

        contentSections: [
          {
            id: "summary",
            type: "text-block",
            title: "Summary",
            content: "SLS Hub is the live national member portal replacing the legacy Members Area for a network of 200,000+ members across 316 clubs. It brings memberships, awards, patrol participation, requests, resources and linked services into one governed experience.\n\nI led product design from discovery and workflow definition through UI, prototyping, validation, handoff and implementation QA across desktop and responsive mobile. I worked with 1–2 BAs, an architect, 7–9 developers, 2 QA specialists and senior stakeholders to balance member needs, eligibility rules and delivery constraints.\n\nWhat this demonstrates:\n• System-level portal UX with role- and eligibility-driven visibility (member vs admin, award-gated access)\n• Rules-heavy transactional workflows (renewals, transfers, submissions, approvals, payments)\n• Operational traceability (history logs, records, exports, audit-friendly status changes)"
          },
          {
            id: "module-coverage",
            type: "text-block",
            title: "Module Coverage",
            disclosureHint: "4 areas · 13 feature groups",
            content: "SLS Hub spans a wide set of member and admin capabilities, organised into a clear navigation model (Dashboard, Applications, Account, More modules, and Admin). This coverage map reflects the scope I designed and standardised across the platform.\n\nCoverage includes:\n• Dashboard & Applications (portal entry, task widgets, quick actions)\n• Account Management (profile, verification, password recovery)\n• Memberships (renewals, transfers, family groups, payments)\n• Awards & Training (proficiency tracking, submissions, approvals)\n• Patrols & Operations (scheduling, hours, substitutions, calendar exports)\n• Submissions & Forms (apply, multi-step workflows, admin processing)\n• Resources & Documents (library, sharing, access controls)\n• Admin Tools (user management, permissions, reports, bulk actions)\n• Nipper Tracker (sessions, attendance, RFID/NFC, awards)"
          },
          {
            id: "rules-governance",
            type: "text-block",
            title: "Rules & Governance",
            content: "A large part of SLS Hub UX is rules-driven: permissions, eligibility, statuses, and time windows determine what content and actions are available. I designed interfaces that make these rules explicit through guided states, inline validation, and status-driven calls-to-action to reduce 'why can't I see this?' support load.\n\nExamples of governance patterns:\n• Eligibility-gated modules and actions (award/proficiency-driven access)\n• Status-based visibility and CTAs (pending / approved / rejected / expired)\n• Multi-step approvals and audit-friendly confirmations\n• Admin controls designed to be predictable and reversible where possible"
          },
          {
            id: "design-system",
            type: "text-block",
            title: "Design System & Delivery",
            content: "Built and maintained a 50+ component Figma design system, including approximately four SLSA-specific components and patterns, and mapped Confluence field requirements to UI components. The design-to-development collaboration combined scalable Figma components, documented interaction states and UI patterns aligned with front-end implementation.\n\nWhat I delivered:\n• 50+ shared Figma components for consistent patterns across modules\n• Approximately four SLSA-specific components and operational patterns\n• Confluence requirements mapping (fields → UI components) for build clarity\n• Dev Mode specs and clickable prototypes covering complete flows\n• Continuous alignment with BAs, engineering, QA and senior stakeholders"
          },
          {
            id: "responsive-dark",
            type: "text-block",
            title: "Responsive & Dark Mode",
            content: "Designed responsive mobile layouts for members who predominantly access Hub on phones, ensuring key workflows remain usable under smaller viewports and real-world constraints. Also delivered a dark mode experience to provide an accessible alternative and align with modern platform expectations.\n\nWhat was addressed:\n• Navigation and action density across breakpoints\n• Mobile-friendly forms and step progression\n• Modal/overlay behaviour for small viewports\n• Dark mode styling and contrast consistency across modules"
          },
          {
            id: "guides-enablement",
            type: "text-block",
            title: "Guides & Enablement",
            content: "Supporting assets:\n• Brochure and favicon to strengthen consistency and recognition"
          },
          {
            id: "quality-readiness",
            type: "text-block",
            title: "Quality & Release Readiness",
            content: "Combined monthly module-user reviews with continuous UI QA per ticket, cross-browser testing and implementation reviews. Feedback from active module users informed ongoing refinement, while developer and QA collaboration caught rule-driven visibility, status-transition, responsive and modal edge cases before release."
          },
          {
            id: "selected-screens",
            type: "text-block",
            title: "Selected Screens",
            content: "Below are grouped examples showing how rules, transactions, and operational workflows were handled in the UI."
          }
        ]
      }
    },
    {
      id: "memberjoin",
      title: "Member Join (SLSA)",
      subtitle: "Member Join Process Rewrite",
      category: "Web App",
      summary: "I redesigned how members join, renew or rejoin, from checking eligibility and fees on the public website to completing payment in SLS Hub.",
      shortSummary: "Redesigned joining and renewal across the public website, SLS Hub and SurfGuard, clarifying eligibility, payments and the steps users needed to take.",
      tags: ["Form UX", "System Integration", "Compliance", "Working Project"],
      gradient: "from-slate-700 to-slate-800",
      icon: <UserPlus />,
      image: "/member%20join%20slsa/Join%20Cover%20image.png",
      isCaseStudy: true,
      finalDesignLink: "ui-walkthrough",
      details: {
        role: "UI/UX Designer",
        year: "Dec 2025 – Feb 2026",
        platform: "Web App (Responsive)",
        tools: "Figma, Confluence",
        type: "Public Facing + Member Portal",
        
        toc: [
          { id: "demo-video", label: "Demo Walkthrough" },
          { id: "overview", label: "Project Overview" },
          { id: "problem-goal", label: "Problem & Goal" },
          { id: "scope", label: "Project Blueprint" },
          { id: "ui-walkthrough", label: "Design Outcomes" },
          { id: "status", label: "Wrap-up" }
        ],

        overview: "This project involves a complex delivery across three distinct ecosystems: SLSA Website (Public), SLS Hub (Member Portal), and SurfGuard (Admin/CRM). The unified landing page handles information and user triage, while the Hub manages transactional forms and payments.",
        myRole: "Led product design across all three systems from workflow definition through UI, prototyping, stakeholder validation, handoff and implementation-ready documentation.",
        constraints: "Must maintain strict compliance with safeguarding standards, integrate with legacy CRM systems, and support complex pricing logic including promo codes and government vouchers.",
        approach: "Progressive disclosure strategy to guide users through complex decisions, with clear separation between information (SLSA Website) and transactions (Hub).",
        keyDecisions: ["Upfront membership type identification", "Interactive club finder with map", "Price transparency before account creation", "Full SurfGuard integration for automated reporting"],
        outcome: "Currently in V1 stakeholder validation phase, optimizing flows based on initial feedback.",
        
        contentSections: [
          {
            id: "demo-video",
            type: "video-multi",
            caption: "Full walkthrough demonstrating the family membership join process",
            videoItems: [
              {
                src: "/member join slsa/Member Join Process Desktop Demo V2.1.mp4",
                label: "Desktop"
              },
              {
                src: "/member join slsa/Member Join Process Tablet Demo V2.1.mp4",
                label: "Tablet"
              },
              {
                src: "/member join slsa/Member Join Process Mobile Demo V2.1 Mobile.mp4",
                label: "Mobile"
              }
            ]
          },
          {
            id: "overview",
            type: "text-block",
            title: "Project Overview",
            content: "Members previously had to navigate separate state portals. I designed a shared starting point on the SLSA website that carries their club choice into SLS Hub.\n\nMembers finish at the payment confirmation page. Club administrators then use SurfGuard to review applications and reconcile payments."
          },
          {
            id: "problem-goal",
            type: "problem-goal",
            title: "Problem & Goal",
            problemText: "The current ecosystem suffers from <strong>fragmented entry points</strong> across state and club websites, leading to inconsistent information and repetitive workflows.<br/><br/>The legacy reliance on <strong>offline forms</strong> creates friction for members and results in <strong>disconnected data</strong> for reconciliation within SurfGuard.",
            goalText: "Provide a <strong>centralised source</strong> of joining information on the SLSA Website.<br/><br/>Reduce avoidable steps in Hub transactions and connect the resulting records to SurfGuard for <strong>reporting</strong> and financial reconciliation."
          },
          {
            id: "scope",
            type: "flip-cards",
            title: "Project Blueprint",
            hint: "Hover cards to reveal logic",
            cards: [
              // @ts
              {
                system: "SLSA Website",
                tag: "PUBLIC FACING",
                color: "cyan",
                icon: "globe",
                scope: [
                  { id: "01", text: "Landing Page" },
                  { id: "02", text: "Guides & Content" },
                  { id: "03", text: "Logic Flow" },
                  { id: "04", text: "Club Directory" }
                ],
                logic: {
                  title: "Triage Logic",
                  steps: [
                    "User Entry",
                    "Logic Engine|Who • What • Where",
                    "Display Pricing",
                    "Hub Redirect"
                  ]
                }
              },
              {
                system: "SLS Hub",
                tag: "MEMBERS AREA",
                color: "pink",
                icon: "users",
                scope: [
                  { id: "05", text: "Join Wizard" },
                  { id: "06", text: "Member Portal" },
                  { id: "07", text: "Automations" }
                ],
                logic: {
                  title: "Process Map",
                  dualColumn: [
                    {
                      label: "JOIN FLOW",
                      steps: ["1. State", "2. Who", "3. Details", "4. Family", "5. Pay"]
                    },
                    {
                      label: "RENEW FLOW",
                      steps: ["1. Verify", "2. Update", "3. Options", "4. Pay"]
                    }
                  ]
                }
              },
              {
                system: "SurfGuard",
                tag: "ADMIN & SECURITY",
                color: "emerald",
                icon: "shield",
                scope: [
                  { id: "08", text: "Org & Profiles" },
                  { id: "09", text: "Reporting Mods" }
                ],
                logic: {
                  title: "Admin State",
                  steps: [
                    "Pending Queue",
                    "Review",
                    "Organisation Approval",
                    "Sync → Hub"
                  ]
                }
              }
            ],
            uatBar: {
              badge: "10",
              title: "Integration Testing & Rework (UAT)",
              subtitle: "Cross-Platform Validation"
            }
          },
          {
            id: "ui-walkthrough",
            type: "text-block",
            title: "Design Outcomes",
            content: "The member journey spans from the SLSA Website's guided logic flow, which helps users understand membership options and pricing, before redirecting into the SLS Hub to complete the customised join or renew form."
          },
          {
            id: "website-flow",
            type: "join-screens",
            title: "SLSA Website · Choosing a club",
            images: [
              { src: "/member join slsa/Website Landing Page v2.png", caption: "Landing page" },
              { src: "/member%20join%20slsa/Logic%20Flow%20Step%201.%20Choose%20the%20type%20of%20membership.png", caption: "Membership type" },
              { src: "/member%20join%20slsa/Logic%20Flow%20Step%202.%20Choose%20Type%20of%20Action.png", caption: "Join, renew or transfer" },
              { src: "/member%20join%20slsa/Logic%20Flow%20Step%203.%20Select%20a%20club.png", caption: "Club search" },
              { src: "/member%20join%20slsa/Logic%20Flow%20Step%204.%20Review%20fees%20and%20costs%20and%20redirect%20to%20SLS%20Hub.png", caption: "Fee estimate" }
            ]
          },
          {
            id: "hub-journey",
            type: "join-screens",
            title: "SLS Hub · Joining as a family",
            images: [
              { src: "/member%20join%20slsa/Redirected%20to%20SLS%20Hub%20-%20start%20by%20creating%20an%20account%20(check%20for%20existing%20account%20done).png", caption: "Email check" },
              { src: "/member%20join%20slsa/Complete%20the%20Hub%20account%20creation%20(welcome%20email%20sent).png", caption: "Create account" },
              { src: "/member%20join%20slsa/Overview%20of%20what%20will%20be%20required%20to%20complete%20the%20process.png", caption: "What to prepare" },
              { src: "/member join slsa/Family Group Name and Member Details.png", caption: "Family details" },
              { src: "/member join slsa/Membership and Guardian (where req.) Declarations.png", caption: "Declarations" },
              { src: "/member join slsa/Payment Summary.png", caption: "Payment summary" },
              { src: "/member join slsa/Complete Payment.png", caption: "Payment" },
              { src: "/member join slsa/Added promo code and:or sports vouchers.png", caption: "Voucher applied" },
              { src: "/member join slsa/Confirmation.png", caption: "Receipt & next steps" }
            ]
          },
          {
            id: "status",
            type: "wrapup-section",
            title: "Wrap-up",
            heroText: "This rewrite transforms a complex, multi-system join/renew experience into a clear, consistent journey. We focused on designing an end-to-end flow across the SLSA Website and SLS Hub, ensuring critical data—such as safeguarding requirements and transaction records—is captured consistently for downstream operational processes.",
            outcomes: [
              {
                icon: "link",
                title: "System-Level UX",
                desc: "I mapped which club and payment details need to reach SurfGuard after a member submits an application.",
                color: "blue"
              },
              {
                icon: "shield",
                title: "Risk-Aware Design",
                desc: "Embedded patterns for compliance and sensitive data capture reducing organisational risk.",
                color: "orange"
              },
              {
                icon: "credit-card",
                title: "Payment Experience",
                desc: "Reconcilable payment flows designed for both user ease and strict financial reporting needs.",
                color: "green"
              },
              {
                icon: "package",
                title: "Delivery Discipline",
                desc: "Structured execution through defined scope, detailed artefacts, and rigorous iteration cycles.",
                color: "purple"
              }
            ],
            statusBar: {
              label: "Project Status",
              value: "Scoped Rewrite & Prototyping",
              badges: [
                { text: "✓ Design V1 Complete", type: "done" },
                { text: "⚡ Implementation Pending", type: "pending" }
              ]
            },
            content: "Want a deeper dive? I'm happy to share a demo of the interaction flow and design rationale in a confidential conversation."
          }
        ]
      }
    },
    {
      id: "surfcom",
      title: "SurfCom ICEMS — Incident Logging & Manager Refresh",
      subtitle: "Emergency / Incident Mgmt",
      category: "Regulated",
      summary: "SurfCom operators log incidents and coordinate with responders by radio and through ICEMS. I redesigned the desktop workspace so operators and supervisors could check a location, follow agency replies and hand over an open incident.",
      tags: ["Emergency Ops", "Incident Logging", "Messaging", "Maps & Location", "Prototype", "QA"],
      gradient: "from-red-600 to-rose-600",
      icon: <Clock />,
      image: "/surfcom%20icems/hero.png",
      isCaseStudy: true,
      details: {
        role: "UI/UX Designer",
        year: "2023",
        platform: "Desktop Operational Console",
        tools: "Figma",
        type: "Mission Critical",
        
        toc: [
          { id: "overview", label: "Overview" },
          { id: "incident-scenario", label: "Incident Response Scenario" },
          { id: "journey", label: "End-to-End Service Journey" },
          { id: "goals", label: "Goals" },
          { id: "design-highlights", label: "Design Highlights" },
          { id: "safety-rails", label: "Risk Scenarios & Solutions" },
          { id: "wrapup", label: "Final Product" },
          { id: "demo-video", label: "Prototype walkthrough" }
        ],

        overview: "SurfCom ICEMS is an incident management system supporting operators, supervisors, and responders during live emergency operations. The system handles incident logging, real-time messaging, location tracking, and coordination workflows where speed and clarity directly impact safety outcomes.\n\nSurfCom is part of Surf Life Saving's operational communications ecosystem and is described as a radio communications centre supporting coordination and operational data collection. It also provides communication and coordination support across lifesaving services and can liaise with external emergency services as required—making clear status visibility and message traceability critical in practice.",
        myRole: "I mapped the operator’s workflow, prototyped the incident form and message log, then refined the interactions and specs after usability testing.",
        constraints: "Operators need to act on updates immediately while keeping an accurate record. I designed for a dense, high-contrast desktop screen and keyboard entry.",
        approach: "Focused on reducing friction in time-critical workflows through keyboard-first patterns, clear status hierarchy, and consolidated message-centre design that keeps incident context and communications unified.",
        keyDecisions: [
          "Adopted keyboard-first navigation and high-contrast UI for operational speed and accessibility.",
          "Unified incident context, messaging, and coordination into a single, persistent workspace.",
          "Validated design patterns with real operators to ensure practical usability."
        ],
        outcome: "Delivered and tested a clearer design for incident logging and coordination, including post-testing iterations. Implementation was still in progress at the documented stage.",
        contentSections: [
          {
            id: "demo-video",
            type: "surfcom-product",
            title: "Prototype walkthrough",
            src: "/surfcom%20icems/ICEMS%20draft%20demo%201.mp4",
            alt: "SurfCom ICEMS Demo Walkthrough",
            caption: "System walkthrough showing incident logging, message centre, and coordination workflows"
          },
          {
            id: "overview",
            type: "text-block",
            title: "User story · Shift handover",
            content: "As the operator taking over the Bondi Beach incident, I need to see what Ambulance has confirmed and when, so I can tell the team whether a unit is on its way."
          },
          {
            id: "incident-scenario",
            type: "incident-scenario"
          },
          {
            id: "journey",
            type: "image",
            src: "/surfcom%20icems/Service%20journey.png",
            alt: "End-to-End Service Journey",
            caption: "From logging to closure, the same incident can pass from an operator to a supervisor. I used this map to decide what each person needs to see at handover."
          },
          {
            id: "goals",
            type: "goals-interactive"
          },
          {
            id: "design-highlights",
            type: "pattern-cards"
          },
          {
            id: "safety-rails",
            type: "safety-rails"
          },
          {
            id: "wrapup",
            type: "wrapup-section",
            title: "Final Product",
            content: "I designed the ICEMS queue, agency chat and split workspace for the operators handling each call."
          }
        ]
      }
    },
    {
      id: "hubx",
      title: "HubX — Brokerage Risk Management",
      subtitle: "Trading Server Administration · Enterprise Fintech",
      category: "Desktop",
      summary: "At Life Byte System, I designed HubX so brokerage risk teams could set a trading rule once and choose exactly which servers it affected.",
      tags: ["Risk Management", "Fintech", "Data-heavy UI"],
      gradient: "from-slate-700 to-indigo-900",
      image: "/hubx/Hero.png",
      icon: <Layers />,
      isCaseStudy: true,
      details: {
        role: "UI/UX designer · Full-time",
        year: "Jan–May 2023",
        platform: "Desktop web",
        tools: "Figma, Ant Design",
        type: "Brokerage risk management",
        overview: "HubX lets brokerage risk teams make bulk changes across trading servers in a single back office for MetaTrader 4 and 5.",
        myRole: "Independent UX and UI design, requirements documentation and implementation QA.",
        constraints: "Make the affected servers clear while preserving precise values and familiar MT4 and MT5 terminology.",
        contentSections: [
          {
            id: "outcome",
            type: "text-block",
            content: "HubX launched with a shared workspace for brokerage risk teams. Operators could trace orders to a server, set holiday hours once across selected servers and review changes to live schedules before applying them."
          },
        ]
      }
    },
    {
      id: "courtcanva",
      title: "CourtCanva",
      subtitle: "Client Project · Design & Developer Handoff",
      category: "Desktop",
      summary: "I carried the existing visual style through the first ordering flow. After usability testing, I redesigned the editor for Version 2 and documented the controls with the business analyst and developers.",
      tags: ["Redesign", "Design System", "Stakeholder Collaboration"],
      gradient: "from-pink-600 to-purple-600",
      image: "/courtcanva/hero2.0-clean.png",
      icon: <Monitor />,
      isCaseStudy: true,
      details: {
        role: "UI/UX Designer",
        year: "2022",
        platform: "Desktop, iPad & iPhone",
        tools: "Figma",
        type: "E-commerce Platform",
        overview: "CourtCanva is a client platform for creating custom court designs, visualising options and receiving supplier quotes. I redesigned the editor and prepared the design handoff.",
        myRole: "Led responsive product design across core journeys, developed style guidelines with BAs and developers, integrated stakeholder feedback and prepared implementation-ready designs across desktop, iPad and iPhone.",
        constraints: "Maintaining understandable court-building and ordering workflows across desktop, iPad and iPhone while preserving consistency and accessible interaction states.",
        contentSections: [
          {
            id: "originals",
            type: "courtcanva-study",
            images: [
              "/courtcanva/landing webpage.png",
              "/courtcanva/ProTennis Court.png",
              "/courtcanva/3D Preview Access Button.png",
              "/courtcanva/3D Preview popup.png",
              "/courtcanva/Template List.png",
              "/courtcanva/Template List-1.png",
              "/courtcanva/My Template Page.png",
              "/courtcanva/Folder Design Preview.png",
              "/courtcanva/Folder Design Preview (Delete Pop up).png",
              "/courtcanva/Shopping Cart.png",
              "/courtcanva/Order Generation Page.png",
              "/courtcanva/Deposit Display.png",
              "/courtcanva/Order Placed Successful Page.png",
              "/courtcanva/Order Placed Failed Page.png",
              "/courtcanva/My Order Page.png",
              "/courtcanva/My Account.png",
              "/courtcanva/Edit Profile Image Popup.png"
            ],
            caption: "Complete interface designs across all user flows"
          }
        ]
      }
    },
    {
      id: "nootee",
      title: "NooTee — Note-Taking App",
      subtitle: "Client Project · End-to-End Product Design",
      category: "Desktop",
      summary: "I led research, mapped the journey and designed the wireframes and desktop editor. I also explored how a phone draft could carry over to a laptop.",
      tags: ["Product Design", "UX Research", "Desktop App"],
      gradient: "from-violet-600 to-fuchsia-600",
      backgroundImage: "/nootee/NooTee Hero BG.png",
      image: "/nootee/hero-1.png",
      icon: <PenTool />,
      isCaseStudy: true,
      details: {
        role: "Product Designer",
        year: "2021",
        platform: "Laptop & mobile",
        tools: "Adobe XD, Miro",
        type: "Client-Commissioned Product Design",
        
        toc: [
          { id: "overview", label: "Overview" },
          { id: "research", label: "Research" },
          { id: "product-users", label: "Product Users" },
          { id: "empathy-map", label: "Empathy Map" },
          { id: "survey", label: "Survey Results" },
          { id: "observations", label: "Key Observations" },
          { id: "interview", label: "User Interview" },
          { id: "personas-journey", label: "Personas & Journey" },
          { id: "swot", label: "Competitor Analysis" },
          { id: "user-needs", label: "User Needs" },
          { id: "flow", label: "Flow & IA" },
          { id: "features", label: "Features & Functionalities" },
          { id: "note-mvp", label: "MVP exploration" },
          { id: "note-tasks", label: "Testing" },
          { id: "final-ui", label: "Final screens" }
        ],

        overview: "The research focused on three recurring gaps in note-taking tools: collaborating within a note, working with mixed media, and retrieving information as the number of notes grows.",
        myRole: "I led research, mapped the note-taking journey and designed the wireframes and desktop UI.",
        constraints: "Keep familiar folders and shortcuts while making room for media and sharing.",
        approach: "",
        keyDecisions: [],
        outcome: "",
        
        contentSections: [
          {
            id: "overview",
            type: "flip-cards",
            title: "Turning Problems into Solutions",
            content: "Hover over the cards to see how we address user pain points.",
            flipCards: [
              {
                problemIcon: "user-x",
                problemTitle: "Isolation",
                problemDesc: "Most note-taking apps lack collaboration, isolating users and limiting teamwork potential.",
                goalIcon: "users",
                goalTitle: "Unified Platform",
                goals: [
                  "Combine study, work, and life notes.",
                  "Enable real-time team collaboration."
                ]
              },
              {
                problemIcon: "layout",
                problemTitle: "Rigidity",
                problemDesc: "Apps often focus solely on text, with limited media support and clunky interfaces.",
                goalIcon: "zap",
                goalTitle: "Efficiency",
                goals: [
                  "Concise, media-rich interface.",
                  "Quick-open for capturing fleeting ideas."
                ]
              },
              {
                problemIcon: "activity",
                problemTitle: "Chaos",
                problemDesc: "As the number of notes grows, inconsistent structure and naming make retrieval increasingly difficult.",
                goalIcon: "search",
                goalTitle: "Structure",
                goals: [
                  "Smart categorisation system.",
                  "Instant search functionality."
                ]
              }
            ]
          },
          {
            id: "research",
            type: "text-block",
            title: "Research",
            content: "I conducted an online survey with <strong>16 users</strong> and performed qualitative interviews to understand note-taking behaviors, pain points, and feature preferences."
          },
          {
            id: "product-users",
            type: "product-users",
            title: "Product Users",
            productUsers: {
              description: "Our target demographic is primarily between the ages of 19 and 54.",
              users: [
                {
                  name: "Office Workers",
                  image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=300&q=80"
                },
                {
                  name: "Students",
                  image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=300&q=80"
                },
                {
                  name: "Homemakers",
                  image: "https://images.sbs.com.au/dims4/default/91eed36/2147483647/strip/true/crop/5122x2881+0+179/resize/1280x720!/quality/90/?url=http%3A%2F%2Fsbs-au-brightspot.s3.amazonaws.com%2Fc5%2Fcd%2F0d4b016e45d3a285a8f95a07e4d4%2Fgettyimages-135205222.jpg&imwidth=1280"
                }
              ]
            }
          },
          {
            id: "empathy-map",
            type: "image",
            src: "/nootee/empathy-map.png",
            caption: "Empathy map synthesizing user thoughts, feelings, and behaviors",
            imageClass: "w-full block max-w-2xl mx-auto rounded-xl border border-white/10 shadow-2xl"
          },
          {
            id: "survey",
            type: "survey-tabs",
            title: "Survey Results",
            caption: "Survey results revealing key usage patterns across different user segments",
            surveyTabs: [
              {
                label: "Study",
                images: [
                  "/nootee/nootee survey/study/Statistics--Study.png",
                  "/nootee/nootee survey/study/Study 1.png",
                  "/nootee/nootee survey/study/Study 2.png",
                  "/nootee/nootee survey/study/Study3.png",
                  "/nootee/nootee survey/study/Study 4.png",
                  "/nootee/nootee survey/study/Study 5.png",
                  "/nootee/nootee survey/study/Study 6.png",
                  "/nootee/nootee survey/study/Study 7.png"
                ]
              },
              {
                label: "Work",
                images: [
                  "/nootee/nootee survey/work/Statistics--Work.png",
                  "/nootee/nootee survey/work/Work 1.png",
                  "/nootee/nootee survey/work/Work 2.png",
                  "/nootee/nootee survey/work/Work 3.png",
                  "/nootee/nootee survey/work/Work 4.png"
                ]
              },
              {
                label: "Personal Use",
                images: [
                  "/nootee/nootee survey/personal use/Statistics-- Personal use.png",
                  "/nootee/nootee survey/personal use/Personal use 1.png",
                  "/nootee/nootee survey/personal use/Personal use 2.png",
                  "/nootee/nootee survey/personal use/Personal use 3.png",
                  "/nootee/nootee survey/personal use/Personal use 4.png"
                ]
              }
            ]
          },
          {
            id: "observations",
            type: "stats-grid",
            title: "Key Observations",
            stats: [
              { value: "50%", label: "Rated review frequency 3 out of 5", icon: "📊" },
              { value: "37.5%", label: "Take notes a few times a week", icon: "✍️" },
              { value: "50%", label: "Use notes primarily to manage knowledge", icon: "🧠" },
              { value: "62.5%", label: "Target users aged 25-34", icon: "👥" },
              { value: "56.2%", label: "Full-time employed", icon: "💼" }
            ]
          },
          {
            id: "interview",
            type: "chat-interview",
            title: "User Interview",
            content: "We conducted an in-depth interview with Grey, a developer who falls within our target demographic, to gain qualitative insights into note-taking habits and pain points.",
            date: "13/12/2021",
            interviewee: {
              name: "Grey",
              role: "Developer",
              avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Grey"
            },
            messages: [
              { type: "sent", text: "I'm Kissinger! I'm here to interview you today, would you like to tell me about yourself?" },
              { type: "received", text: "Sure, my name is Grey, I am 31 years old and I am a developer." },
              { type: "sent", text: "Hi, Grey! Thank you for joining us for an interview on the development of our new note-taking app." },
              { type: "received", text: "Hi, it's a pleasure for me too." },
              { type: "sent", text: "Do you think it is important to take notes?" },
              { type: "received", text: "Yes, it is very important." },
              { type: "sent", text: "In what situations do you usually use note-taking?" },
              { type: "received", text: "When I have something new to learn, when I have a long list of things to do at work, when I need to write something down that isn't an emergency but needs to be remembered, or when I need to make a shopping list." },
              { type: "sent", text: "How often do you review your notes?" },
              { type: "received", text: "In my personal life, I have maybe recheck them once. When I'm working, I look through my notes as I'm doing the work. And I frequently review them for study purposes." },
              { type: "sent", text: "What devices do you usually use to record your notes?" },
              { type: "received", text: "I usually use my laptop and in my life I use my phone." },
              { type: "sent", text: "Are you used to taking detailed notes or just the key points?" },
              { type: "received", text: "When it comes to studies or works, I prefer the basics first and fill in the details later, but when it comes to personal matters, I prefer to recall the more simple aspects." },
              { type: "sent", text: "What problems have you encountered so far?" },
              { type: "received", text: "I often have trouble with fragmented notes that I don't know how to organise and search." },
              { type: "sent", text: "Do you encounter urgent situations that you need to record and often fail to capture the content?" },
              { type: "received", text: "In my daily life, I frequently find instances in which I need to precisely capture the substance of a phone call but am unable to do so due to language differences. I frequently see this at work in meetings where it is too late to take notes or the notes are not detailed, which usually causes me to miss critical things." },
              { type: "sent", text: "If you're having trouble keeping up, do you record videos to watch and review at a later time?" },
              { type: "received", text: "I don't use extra tools to record or tape. I may use software for meetings or classes if it has a recording function." },
              { type: "sent", text: "Do you make typos or misspell words when taking notes, resulting in unclear sections of your notes?" },
              { type: "received", text: "No, I hardly ever encounter this situation." },
              { type: "sent", text: "Do you have difficulty drawing diagrams when taking notes on the computer?" },
              { type: "received", text: "No. I don't usually draw pictures, but if I need a picture or a drawing I usually take a photo or screenshot of the drawing." },
              { type: "sent", text: "What is the latest note taking software you are using?" },
              { type: "received", text: "Typora" },
              { type: "sent", text: "Are there any other features you look forward to when taking notes?" },
              { type: "received", text: "I am looking forward to an application that can help me organise fragmented information and build a network of knowledge." },
              { type: "sent", text: "We appreciate your responses, and that's the end of our interview. Have a wonderful day and I'll see you soon, Grey!" },
              { type: "received", text: "You're very welcome! Have a good day!" },
              { type: "system", text: "Interview Concluded" }
            ]
          },
          {
            id: "personas-journey",
            type: "dual-image",
            images: [
              {
                title: "User Persona",
                src: "/nootee/Persona.png",
                caption: "User persona representing primary user segments"
              },
              {
                title: "User Journey Map",
                src: "/nootee/journey-map.png",
                caption: "User journey map highlighting key touchpoints and pain points"
              }
            ]
          },
          {
            id: "swot",
            type: "image",
            title: "Competitor Analysis",
            src: "/nootee/swot.png",
            caption: "SWOT analysis of competitor note-taking apps"
          },
          {
            id: "user-needs",
            type: "needs-list",
            title: "User Needs",
            needs: [
              {
                number: "01",
                title: "Ease of Use",
                description: "Users expected familiar navigation and a clear content hierarchy without controls competing with the note itself."
              },
              {
                number: "02",
                title: "Multi-format Flexibility",
                description: "Users want the freedom to capture ideas in various formats, including rich text, images, audio recordings, and video clips."
              },
              {
                number: "03",
                title: "Cross-device Continuity",
                description: "Users needed to pick up the same note on a phone or laptop."
              },
              {
                number: "04",
                title: "Advanced Search Ability",
                description: "Users needed to retrieve notes through keywords, custom tags, dates and other remembered attributes."
              },
              {
                number: "05",
                title: "Sharing & Collaboration",
                description: "Users seek features that allow them to easily share notes with others or collaborate on documents in real-time."
              },
              {
                number: "06",
                title: "Productivity Templates",
                description: "Users look for pre-built frameworks to kickstart their work, such as templates for meeting minutes, project plans, and class notes."
              }
            ]
          },
          {
            id: "flow",
            type: "flow-images",
            title: "Flow & IA",
            flows: [
              {
                part: "Part 1",
                title: "Main Navigation (Overview)",
                description: "This chart covers the user journey from the app launch to the Home page and lists the main entry points.",
                src: "/nootee/Task Flow-Main Navigation (Overview).png"
              },
              {
                part: "Part 2",
                title: "Note Creation & Editing (Core Flow)",
                description: "This is the detailed flow for creating content. It organises the complex \"Tool Bar\" features into logical groups (Editing, Files, Output).",
                src: "/nootee/Task Flow-Note Creation & Editing (Core Flow).png"
              },
              {
                part: "Part 3",
                title: "Management & Settings",
                description: "Handles the auxiliary flows: searching, recovering deleted items, and user profile settings.",
                src: "/nootee/Task Flow-Management & Settings.png"
              }
            ]
          },
          {
            id: "features",
            type: "features-interactive",
            title: "Features & Functionalities",
            content: "To resolve user needs",
            interactiveFeatures: [
              {
                icon: "smile",
                title: "Ease of Use",
                description: "Visual hierarchy, drag-and-drop organisation and consistent keyboard shortcuts.",
                image: "/nootee/Ease of Use.png"
              },
              {
                icon: "edit",
                title: "Flexibility",
                description: "Switch freely between writing, drawing, and recording. Format notes with bold, italic, and underlining.",
                image: "/nootee/Flexibility.png"
              },
              {
                icon: "cloud",
                title: "Synchronisation",
                description: "Cloud storage lets users sync their notes instantly across multiple devices.",
                image: "/nootee/Synchronisation.png"
              },
              {
                icon: "search",
                title: "Search Ability",
                description: "Filter notes by times, keywords, tags, or other criteria to find them quickly.",
                image: "/nootee/Search ability.png"
              },
              {
                icon: "users",
                title: "Sharing & Collaboration",
                description: "Real-time collaboration, comments and version history attached to the note context.",
                image: "/nootee/Sharing.png"
              },
              {
                icon: "layout",
                title: "Templates",
                description: "Choose a template from the list, customise it, or upload your own.",
                image: "/nootee/Templets.png"
              },
              {
                icon: "wifi-off",
                title: "Offline Functionality",
                description: "Allow users to continue editing without a connection and make synchronisation state visible.",
                image: "/nootee/offline functionality.png"
              }
            ]
          },
          {
            id: "final-ui",
            type: "text-block",
            title: "Mobile & laptop",
            content: "Swipe or use the arrow keys to browse the mobile and laptop designs."
          }
        ]
      }
    },
    {
      id: "jrfood",
      title: "JR Food Court",
      subtitle: "Office Smart Canteen Solution",
      category: "Mobile",
      summary: "Designed an office canteen service that combines pre-ordering and table booking to reduce queuing, seat uncertainty and wasted break time during the lunch rush.",
      tags: ["Mobile UX", "O2O Service", "Efficiency", "Full Project"],
      gradient: "from-orange-500 to-amber-600",
      backgroundImage: "/jr food court/JR Food Court Hero BG.png",
      image: "/jr food court/process/JR-Landing-img-mv2.avif",
      icon: <Utensils />,
      isCaseStudy: true,
      details: {
        role: "UI/UX Designer",
        year: "2021",
        platform: "iOS & Android App",
        tools: "Adobe XD, Illustrator",
        type: "B2C / O2O",
        
        toc: [
          { id: "overview", label: "Overview" },
          { id: "role", label: "My Role" },
          { id: "research", label: "Research & Insights" },
          { id: "define", label: "Define Phase" },
          { id: "define-solutions", label: "Strategy Roadmap" },
          { id: "flow", label: "User Task Flow" },
          { id: "logo", label: "Logo Design Process" },
          { id: "iterations", label: "Design Iterations" },
          { id: "final-polish", label: "Final Polish" },
          { id: "hifi-section", label: "From Wireframes to Reality" },
          { id: "testing", label: "Testing & Refinement" },
          { id: "final-ui", label: "Final UI & Outcomes" }
        ],

        overview: "JR Academy's new office needed a food court solution. The challenge was to manage the lunch rush efficiency for staff.",
        myRole: "Led the end-to-end product design, from user research and service blueprinting to high-fidelity UI.",
        constraints: "High-stress, time-sensitive environment. Users are hungry and have limited break time.",
        approach: "Prioritised the time-sensitive parts of the service: choosing food, confirming collection timing and finding a seat.",
        keyDecisions: ["Smart Re-order Loop", "Live Queue Visualization", "Split-Path Checkout"],
        outcome: "Delivered a high-fidelity prototype connecting food pre-ordering, collection status and table booking in one mobile journey.",
        
        contentSections: [
          {
            id: "overview",
            type: "text-block",
            title: "Background & Challenge",
            content: "JR Academy is a growing educational institution that recently announced plans to open a new office in Sydney. To facilitate their staff's lunchtime needs, the office will feature a food court with 10 food vendors and a common dining room.\n\n<strong style='color: #f472b6;'>The Problem:</strong> The lunchtime rush often leads to overcrowding, causing a shortage of available tables. Employees waste valuable break time queuing or searching for seats, leading to 'Lunch Rush Anxiety'.",
            highlight: "Goal: Simplify the lunch ordering process for both desk-side delivery and dine-in experiences, ensuring employees can eat stress-free."
          },
          {
            id: "role",
            type: "feature-list",
            title: "My Role & Responsibilities",
            intro: "As the Lead Product Designer, I owned the end-to-end process:",
            features: [
              {
                title: "User Research",
                desc: "Interviewed staff about buying lunch and bringing their own.",
                icon: <Search size={20} />
              },
              {
                title: "Interaction Design",
                desc: "Designed separate routes for ordering food and booking a table.",
                icon: <MousePointer size={20} />
              },
              {
                title: "Validation",
                desc: "Tested seat selection and revised the booking screen.",
                icon: <CheckSquare size={20} />
              }
            ]
          },
          {
            id: "research",
            type: "text-block",
            title: "Research & Insights",
            content: "I conducted background checks on competitor O2O apps and surveyed JR Academy staff. Key insights revealed that <strong>speed</strong> and <strong>certainty</strong> (knowing a table is available) were valued higher than menu variety."
          },
          {
            id: "research-personas",
            type: "dual-image",
            images: [
              {
                title: "Zoe - HR Manager",
                src: "/jr food court/process/Persona-Zoe.avif",
                caption: "User Persona: Zoe focuses on efficiency and team coordination"
              },
              {
                title: "Adam - Product Manager",
                src: "/jr food court/process/Persona-Adam.avif",
                caption: "User Persona: Adam values speed and certainty in his lunch routine"
              }
            ]
          },
          {
            id: "define",
            type: "text-block",
            title: "Define Phase",
            content: "During definition, the team grouped research findings into the moments causing the most lost break time: deciding what to order, waiting without reliable collection information and searching for seating. We prioritised the task flow around those moments and limited the first version to ordering, queue visibility and table booking."
          },
          {
            id: "define-solutions",
            type: "strategy-roadmap",
            title: "Strategy Roadmap",
            roadmapChallenge: "Lunchtime overcrowding & shortage of tables.",
            roadmapSteps: [
              {
                step: "01",
                title: "Streamline Ordering",
                description: "Show the last purchase on Home for a faster repeat order."
              },
              {
                step: "02",
                title: "Seat Reservation",
                description: "Let staff book from Tables or a dine-in cart."
              },
              {
                step: "03",
                title: "Smart Notification",
                description: "Notify staff when a meal is ready for collection."
              },
              {
                step: "04",
                title: "Wayfinding System",
                description: "Match table numbers and collection points to signs in the room."
              },
              {
                step: "05",
                title: "Feedback Loop",
                description: "Use reviews to spot problems after collection."
              }
            ]
          },
          {
            id: "flow",
            type: "interactive-flow",
            title: "User Task Flow",
            content: "Interactive visualization of the ordering process.",
            flowDiagrams: [
              {
                id: "flow-1",
                label: "🍔 Canteen Ordering",
                caption: "Flow 1: Ordering Food in Canteen",
                nodes: [
                  { label: "Discover", x: 7, y: 22, type: "start" },
                  { label: "Search", x: 7, y: 68, type: "start" },
                  { label: "Select", x: 20, y: 45 },
                  { label: "Take Away", x: 34, y: 22 },
                  { label: "Dine In", x: 34, y: 68 },
                  { label: "Select Table", x: 48, y: 68 },
                  { label: "Check Out", x: 58, y: 45 },
                  { label: "Place Order", x: 71, y: 45 },
                  { label: "Finish", x: 83, y: 45, type: "end" },
                  { label: "Review", x: 93, y: 45 }
                ]
              },
              {
                id: "flow-2",
                label: "🍱 Bringing Lunch",
                caption: "Flow 2: Bringing Own Lunch",
                nodes: [
                  { label: "Dine In", x: 7, y: 50, type: "start" },
                  { label: "Select Table", x: 23, y: 50 },
                  { label: "Check Out", x: 41, y: 50 },
                  { label: "Confirm", x: 57, y: 50 },
                  { label: "Finish", x: 72, y: 50, type: "end" },
                  { label: "Review", x: 88, y: 50 }
                ]
              }
            ]
          },
          {
            id: "logo",
            type: "text-block",
            title: "Logo Design Process",
            content: "Visualizing the brand identity through iterative logo exploration, focusing on modern aesthetics and food-related motifs."
          },
          {
            id: "logo-img",
            type: "image",
            src: "/jr food court/process/Logo-Design-Process.avif",
            alt: "Logo Design Process",
            caption: "Iterative process of creating the JR Food Court logo.",
            imageClass: "w-full block max-w-[500px] mx-auto rounded-xl border border-white/10 shadow-2xl"
          },
          {
            id: "iterations",
            type: "text-block",
            title: "Design Iterations (Low-Fi to Hi-Fi)",
            content: "The interface moved through three levels of fidelity, allowing the task sequence and screen hierarchy to be reviewed before visual detail was added. The carousel below shows that progression."
          },
          {
            id: "lowfi-carousel",
            type: "carousel-3d",
            steps: [
                { title: "Low-Fi 1: Log in Page", text: "Initial design for the login screen, focusing on quick access for busy employees.", image: "/jr food court/process/Low-Fi1.avif", caption: "Wireframe 1/16" },
                { title: "Low-Fi 2: Initial page", text: "Entry point options for Delivery or Pickup modes.", image: "/jr food court/process/Low-Fi2.avif", caption: "Wireframe 2/16" },
                { title: "Low-Fi 3: Home Page", text: "Drafting the main feed with food categories and search.", image: "/jr food court/process/Low-Fi3.avif", caption: "Wireframe 3/16" },
                { title: "Low-Fi 4: Search Page", text: "Search functionality for finding specific food items or stores.", image: "/jr food court/process/Low-Fi4.avif", caption: "Wireframe 4/16" },
                { title: "Low-Fi 5: Searched Places", text: "Displaying results for specific food court vendors.", image: "/jr food court/process/Low-Fi5.avif", caption: "Wireframe 5/16" },
                { title: "Low-Fi 6: Searched Items", text: "Showing individual food item results with pricing.", image: "/jr food court/process/Low-Fi6.avif", caption: "Wireframe 6/16" },
                { title: "Low-Fi 7: Store's Order Page", text: "Vendor menu layout allowing item selection.", image: "/jr food court/process/Low-Fi7.avif", caption: "Wireframe 7/16" },
                { title: "Low-Fi 8: Store's Review Page", text: "Social proof through user ratings and comments.", image: "/jr food court/process/Low-Fi8.avif", caption: "Wireframe 8/16" },
                { title: "Low-Fi 9: Item Detail Select page", text: "Detailed view for customising food orders (e.g., toppings).", image: "/jr food court/process/Low-Fi9.avif", caption: "Wireframe 9/16" },
                { title: "Low-Fi 10: My Shopping Cart - Take away", text: "Cart overview specific to Take Away flow.", image: "/jr food court/process/Low-Fi10.avif", caption: "Wireframe 10/16" },
                { title: "Low-Fi 11: My Shopping Cart - Dine in", text: "Cart overview with table selection integration for Dine In.", image: "/jr food court/process/Low-Fi11.avif", caption: "Wireframe 11/16" },
                { title: "Low-Fi 12: Order Overview", text: "Final summary before payment confirmation.", image: "/jr food court/process/Low-Fi12.avif", caption: "Wireframe 12/16" },
                { title: "Low-Fi 13: My Orders Page", text: "Tracking active orders and viewing history.", image: "/jr food court/process/Low-Fi13.avif", caption: "Wireframe 13/16" },
                { title: "Low-Fi 14: Book a table Page", text: "Standalone flow for booking a table without ordering food.", image: "/jr food court/process/Low-Fi14.avif", caption: "Wireframe 14/16" },
                { title: "Low-Fi 15: Select Seats Page", text: "Visual seat map for choosing specific tables.", image: "/jr food court/process/Low-Fi15.avif", caption: "Wireframe 15/16" },
                { title: "Low-Fi 16: My Account Page", text: "User profile, payment methods, and settings.", image: "/jr food court/process/Low-Fi16.avif", caption: "Wireframe 16/16" }
            ]
          },
          {
            id: "final-polish",
            type: "text-block",
            title: "Final Polish",
            content: "The final UI applies testing feedback through larger touch targets and clearer Live Queue status indicators. The screens below document the proposed end-to-end journey for handoff."
          },
          {
            id: "final-polish-gallery",
            type: "gallery",
            images: jrScreenImages,
            caption: "Complete High-Fidelity UI Screens (Ordered by User Flow)"
          },
          {
            id: "hifi-section",
            type: "scrollytelling",
            title: "From Wireframes to Reality",
            steps: [
                {
                    title: "High Fidelity Design",
                    text: "Applying the visual identity. We used a clean, appetizing color palette (Warm Orange & Deep Blue) to stimulate appetite while maintaining readability.",
                    image: "/jr food court/process/Low-Hi-Fi.avif"
                },
                {
                    title: "Deliver",
                    text: "Real-world application and final handoff deliverables.",
                    image: "/jr food court/process/Real-life-use.avif"
                }
            ]
          },
          {
            id: "testing",
            type: "testing-refinement"
          },
          {
            id: "final-ui",
            type: "text-block",
            title: "Final UI & Outcomes",
            content: "The delivered high-fidelity prototype brings ordering, collection status and seating into one service journey. It gives staff a connected path from choosing a meal to checking collection status and arranging a table."
          },
          {
            id: "outcomes-video",
            type: "video",
            src: "/jr food court/video/Lunch-order.mp4",
            caption: "High Fidelity Prototype Walkthrough"
          }
        ]
      }
    }
  ]
};
