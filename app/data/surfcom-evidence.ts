export const surfGoals = [
  {
    title: "During the call",
    description: "Keep location, caller, incident type and priority together. Leave room to add notes once the call ends.",
    wireframeImage: "/surfcom%20icems/Incident%20logging%20phase.png",
    uiImage: "/surfcom%20icems/View%20Incident%20Details.png",
  },
  {
    title: "While waiting for help",
    description: "Show who sent each update and when. A request marked “Seen” still leaves the dispatch question open.",
    wireframeImage: "/surfcom%20icems/orchestration%20phase.png",
    uiImage: "/surfcom%20icems/View%20Message%20Log.png",
  },
  {
    title: "At shift change",
    description: "Keep the incident ID, response status and activity history linked so the next operator can verify the same record.",
    wireframeImage: "/surfcom%20icems/Key%20data%20needs.png",
    uiImage: "/surfcom%20icems/View%20ICEMS%20Summary.png",
  }
];

interface Pattern {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  figcaption: string;
  tags: string[];
  focus?: string;
}

export const patterns: Pattern[] = [
  {
    focus: "filters",
    title: "Searchable Tables + Persistent Filters",
    description: "An operator gets a second call about the same rescue. Search narrows the list while the priority and status filters stay in place.",
    imageSrc: "/surfcom%20icems/View%20Incidents%20Summary.png",
    imageAlt: "Incidents table with search and filter controls",
    figcaption: "Incident list view with search bar and status filters",
    tags: ["Fast Retrieval", "Operational Triage", "Filter + Search"]
  },
  {
    focus: "status",
    title: "Status Visibility with Coloured Pills",
    description: "An operator scanning the queue can distinguish an invitation awaiting acknowledgement from an acknowledged or closed incident by its label and colour.",
    imageSrc: "/surfcom%20icems/View%20ICEMS%20Summary.png",
    imageAlt: "ICEMS summary with status pills",
    figcaption: "Status pills highlighting incident states in the summary view",
    tags: ["At-a-glance Status", "State Clarity", "Reduced Checking"]
  },
  {
    focus: "actions",
    title: "Row-Level Quick Actions",
    description: "I put chat and incident details on each row so the operator can check a reply without leaving the queue to find the record again.",
    imageSrc: "/surfcom%20icems/View%20Incidents%20Summary.png",
    imageAlt: "Quick action buttons in incident rows",
    figcaption: "Row-level actions enabling direct access to chat and incident details",
    tags: ["Quick Actions", "In-Context Work", "Reduced Navigation"]
  },
  {
    focus: "fields",
    title: "Structured Incident Details Form",
    description: "I grouped location, incident type and priority together. Required fields flag gaps before the next shift inherits the record.",
    imageSrc: "/surfcom%20icems/View%20Incident%20Details.png",
    imageAlt: "Incident details form with structured fields",
    figcaption: "Incident form showing grouped fields and validation requirements",
    tags: ["Structured Data", "Error Prevention", "Handover-ready"]
  },
  {
    focus: "messages",
    title: "Message Log Timeline with Visibility States",
    description: "When an agency reads a request, the log shows who saw it and when. The operator can then look for a separate reply confirming dispatch.",
    imageSrc: "/surfcom%20icems/View%20Message%20Log.png",
    imageAlt: "Message log with timeline and seen states",
    figcaption: "Message timeline showing sender, timestamp, and read status",
    tags: ["Traceable Timeline", "Seen / Read States", "Coordination Clarity"]
  },
  {
    title: "Toast Confirmation with Deep Links",
    description: "After creating an incident, the operator can follow the confirmation straight to the new record or carry on with the current task.",
    imageSrc: "/surfcom%20icems/Light%20Toast.png",
    imageAlt: "Toast notification with action link",
    figcaption: "Toast notification with deep link to newly created incident",
    tags: ["Non-blocking Feedback", "Deep Link Jump", "Flow Continuity"]
  },
  {
    title: "SOS/Emergency Popup Pattern",
    description: "I kept the incident ID, time and coordinates beside a single Acknowledge action so the operator can check which alert they’re accepting.",
    imageSrc: "/surfcom%20icems/SOS%20Popup.png",
    imageAlt: "SOS emergency popup",
    figcaption: "Emergency popup displaying incident ID, time, coordinates, and primary action",
    tags: ["High Priority Alert", "Single Primary Action", "Decision Friction↓"]
  },
  {
    title: "Chat Window Integration",
    description: "The chat stays tied to its incident. When another alert comes in, the operator can check the incident number before replying.",
    imageSrc: "/surfcom%20icems/Chat%20window.png",
    imageAlt: "Chat window integrated in incident view",
    figcaption: "Chat interface embedded within incident coordination workspace",
    tags: ["Embedded Comms", "Context-preserving", "Reduced Context Switch"]
  }
];
