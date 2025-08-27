
export interface Product {
  id: string;
  name: string;
  description: string;
}

export interface Module {
  id: string;
  name: string;
  productId: string;
  parentId?: string | null;
  description: string;
}

export interface Bug {
  id: string;
  issueNo: string;
  productId: string;
  moduleId: string;
  summary: string;
  environment: "Production" | "Staging" | "Development";
  region: "NA" | "EU" | "APAC" | "Global";
  device: string;
  appVersion: string;
  username?: string;
  password?: string;
  stepsToReproduce: string;
  expectedResult: string;
  actualResult: string;
  attachmentLinks?: string[];
  status: "New" | "Verified" | "In Progress" | "Closed";
  createdAt: string;
  reporter: User;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  role: "Tester" | "Team Lead" | "Admin";
}
