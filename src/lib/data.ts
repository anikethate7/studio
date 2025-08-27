
import type { User, Product, Module, Bug } from "@/types";

export const users: User[] = [
  {
    id: "user-1",
    name: "Alice Johnson (Tester)",
    email: "tester@example.com",
    avatarUrl: "https://picsum.photos/id/237/40/40",
    role: "Tester",
  },
  {
    id: "user-2",
    name: "Bob Williams (Lead)",
    email: "lead@example.com",
    avatarUrl: "https://picsum.photos/id/238/40/40",
    role: "Team Lead",
  },
  {
    id: "user-3",
    name: "Charlie Brown (Admin)",
    email: "admin@example.com",
    avatarUrl: "https://picsum.photos/id/239/40/40",
    role: "Admin",
  },
];

export const products: Product[] = [
  {
    id: "prod-1",
    name: "QuantumLeap CRM",
    description: "Next-generation Customer Relationship Management platform.",
  },
  {
    id: "prod-2",
    name: "NovaSphere CMS",
    description: "Headless content management system for enterprise.",
  },
];

export const modules: Module[] = [
  {
    id: "mod-1-1",
    productId: "prod-1",
    name: "Contact Management",
    description: "Handles all customer contact information.",
  },
  {
    id: "mod-1-2",
    productId: "prod-1",
    name: "Sales Funnel",
    description: "Tracks leads through the sales process.",
  },
  {
    id: "mod-1-3",
    productId: "prod-1",
    name: "Reporting",
    description: "Generates sales and activity reports.",
  },
  {
    id: "mod-2-1",
    productId: "prod-2",
    name: "Content Modeling",
    description: "Defines content structures and types.",
  },
  {
    id: "mod-2-2",
    productId: "prod-2",
    name: "Asset Library",
    description: "Manages all media and digital assets.",
  },
];

export const bugs: Bug[] = [
  {
    id: "bug-1",
    issueNo: "QL-001",
    productId: "prod-1",
    moduleId: "mod-1-1",
    summary: "Contact search fails with special characters",
    environment: "Production",
    region: "NA",
    device: "Chrome on macOS",
    appVersion: "2.3.1",
    stepsToReproduce:
      "1. Go to Contacts\n2. Search for a contact with '&' in their name\n3. See error page",
    expectedResult: "Search should return the correct contact.",
    actualResult: "An application error is displayed.",
    attachmentLinks: ["https://screenrec.com/v/example1"],
    status: "Verified",
    createdAt: "2024-05-20T10:00:00Z",
    reporter: users[0],
  },
  {
    id: "bug-2",
    issueNo: "QL-002",
    productId: "prod-1",
    moduleId: "mod-1-2",
    summary: "Lead status does not update automatically",
    environment: "Staging",
    region: "EU",
    device: "Firefox on Windows",
    appVersion: "2.3.0",
    stepsToReproduce:
      "1. Move a lead from 'New' to 'Contacted'\n2. Refresh the page\n3. Lead status reverts to 'New'",
    expectedResult: "The lead status should remain as 'Contacted'.",
    actualResult: "The lead status reverts to its previous state.",
    status: "New",
    createdAt: "2024-05-22T14:30:00Z",
    reporter: users[0],
  },
  {
    id: "bug-3",
    issueNo: "NS-001",
    productId: "prod-2",
    moduleId: "mod-2-1",
    summary: "Content model validation is too strict",
    environment: "Development",
    region: "Global",
    device: "Any",
    appVersion: "1.0.5",
    stepsToReproduce:
      "1. Create a new content model.\n2. Add a field of type 'Number'.\n3. Try to input a floating-point number.",
    expectedResult: "Floating-point numbers should be accepted.",
    actualResult: "Only integers are allowed, which is incorrect.",
    status: "In Progress",
    createdAt: "2024-05-21T09:00:00Z",
    reporter: users[0],
  },
  {
    id: "bug-4",
    issueNo: "NS-002",
    productId: "prod-2",
    moduleId: "mod-2-2",
    summary: "Image uploads are failing intermittently",
    environment: "Production",
    region: "APAC",
    device: "Safari on iOS",
    appVersion: "1.1.0",
    stepsToReproduce: "1. Open the Asset Library.\n2. Attempt to upload a JPG image.\n3. Upload fails 50% of the time with a network error.",
    expectedResult: "Image should upload successfully every time.",
    actualResult: "Upload fails with a generic network error.",
    attachmentLinks: ["https://screenrec.com/v/example2"],
    status: "Closed",
    createdAt: "2024-05-18T11:00:00Z",
    reporter: users[0],
  },
    {
    id: "bug-5",
    issueNo: "QL-003",
    productId: "prod-1",
    moduleId: "mod-1-3",
    summary: "Quarterly report generation times out",
    environment: "Production",
    region: "NA",
    device: "Server-side",
    appVersion: "2.3.1",
    stepsToReproduce:
      "1. Navigate to the Reporting module.\n2. Select 'Quarterly Sales Report'.\n3. Set the date range for the last quarter.\n4. Click 'Generate'.",
    expectedResult: "The report should be generated within 30 seconds.",
    actualResult: "The request times out after 2 minutes.",
    status: "Verified",
    createdAt: "2024-05-23T11:00:00Z",
    reporter: users[0],
  },
];
