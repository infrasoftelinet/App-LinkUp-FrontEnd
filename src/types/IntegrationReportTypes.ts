export type UserTopProduct = {
  code: string;
  description: string;
  count: number;
};

export type UserInformationResponse = {
  dni: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  email: string;
  address: string;
  city: string;
  totalVisits: number;
  totalSales: number;
  lastVisit: string;
  topProducts: UserTopProduct[];
};

export type PurchaseIntegration = {
  date: string;
  location: string;
};

export type ConnectionPurchase = {
  purchases: PurchaseIntegration[];
  connectionDate: string | null;
  accessPoint: string | null;
};

export type ConnectionsWithPurchasesReport = {
  dni: string;
  fullName: string;
  purchases: PurchaseIntegration[];
  connections: { connectionDate: string; accessPoint: string }[];
  connectionAndPurchases: ConnectionPurchase[];
};
