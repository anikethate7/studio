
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
    name: "Betway-SA",
    description: "Betway South Africa",
  },
];

export const modules: Module[] = [
  // Betway-SA
  { id: "mod-1", productId: "prod-1", name: "Header Section", parentId: null, description: "" },
  { id: "mod-1-1", productId: "prod-1", name: "Login", parentId: "mod-1", description: "" },
  { id: "mod-1-2", productId: "prod-1", name: "Sign Up", parentId: "mod-1", description: "" },
  { id: "mod-1-3", productId: "prod-1", name: "Profile", parentId: "mod-1", description: "" },
  { id: "mod-1-4", productId: "prod-1", name: "Balance", parentId: "mod-1", description: "" },
  { id: "mod-1-5", productId: "prod-1", name: "Deposit", parentId: "mod-1", description: "" },
  { id: "mod-1-6", productId: "prod-1", name: "Notification", parentId: "mod-1", description: "" },

  { id: "mod-2", productId: "prod-1", name: "Hamburger Menu", parentId: null, description: "" },
  { id: "mod-2-1", productId: "prod-1", name: "All Balances", parentId: "mod-2", description: "" },
  { id: "mod-2-2", productId: "prod-1", name: "Betway Benefits", parentId: "mod-2", description: "" },
  { id: "mod-2-3", productId: "prod-1", name: "My Account", parentId: "mod-2", description: "" },
  { id: "mod-2-3-1", productId: "prod-1", name: "Deposit Funds", parentId: "mod-2-3", description: "" },
  { id: "mod-2-3-2", productId: "prod-1", name: "Withdraw Funds", parentId: "mod-2-3", description: "" },
  { id: "mod-2-3-3", productId: "prod-1", name: "My Bets", parentId: "mod-2-3", description: "" },
  { id: "mod-2-3-4", productId: "prod-1", name: "Bonus Summary", parentId: "mod-2-3", description: "" },
  { id: "mod-2-3-5", productId: "prod-1", name: "Transaction History", parentId: "mod-2-3", description: "" },
  { id: "mod-2-3-6", productId: "prod-1", name: "My Coupons", parentId: "mod-2-3", description: "" },
  { id: "mod-2-3-7", productId: "prod-1", name: "Bet Influencer", parentId: "mod-2-3", description: "" },
  { id: "mod-2-3-8", productId: "prod-1", name: "Promo Voucher", parentId: "mod-2-3", description: "" },
  { id: "mod-2-3-9", productId: "prod-1", name: "Update Details", parentId: "mod-2-3", description: "" },
  { id: "mod-2-3-10", productId: "prod-1", name: "Responsible Gaming", parentId: "mod-2-3", description: "" },
  { id: "mod-2-3-11", productId: "prod-1", name: "Document Verification", parentId: "mod-2-3", description: "" },
  { id: "mod-2-3-12", productId: "prod-1", name: "Betway Rewards", parentId: "mod-2-3", description: "" },
  { id: "mod-2-3-13", productId: "prod-1", name: "Change Password", parentId: "mod-2-3", description: "" },
  { id: "mod-2-3-14", productId: "prod-1", name: "Log Out", parentId: "mod-2-3", description: "" },
  { id: "mod-2-4", productId: "prod-1", name: "Quick Links", parentId: "mod-2", description: "" },
  { id: "mod-2-5", productId: "prod-1", name: "Customer Hub", parentId: "mod-2", description: "" },
  { id: "mod-2-6", productId: "prod-1", name: "Sidebar Bottom", parentId: "mod-2", description: "" },

  { id: "mod-3", productId: "prod-1", name: "Sports", parentId: null, description: "" },
  { id: "mod-3-1", productId: "prod-1", name: "Carousel Menu Bar", parentId: "mod-3", description: "" },
  { id: "mod-3-2", productId: "prod-1", name: "Sports Menu Bar", parentId: "mod-3", description: "" },
  { id: "mod-3-3", productId: "prod-1", name: "Betslip", parentId: "mod-3", description: "" },
  { id: "mod-3-4", productId: "prod-1", name: "My Bets", parentId: "mod-3", description: "" },
  { id: "mod-3-5", productId: "prod-1", name: "Customer Hub", parentId: "mod-3", description: "" },
  { id: "mod-3-6", productId: "prod-1", name: "Sidebar Bottom", parentId: "mod-3", description: "" },

  { id: "mod-4", productId: "prod-1", name: "Casino", parentId: null, description: "" },
  { id: "mod-4-1", productId: "prod-1", name: "Slots", parentId: "mod-4", description: "" },
  { id: "mod-4-2", productId: "prod-1", name: "Live Casino", parentId: "mod-4", description: "" },
  { id: "mod-4-3", productId: "prod-1", name: "Other Games", parentId: "mod-4", description: "" },

  { id: "mod-5", productId: "prod-1", name: "Footer", parentId: null, description: "" },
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
];
