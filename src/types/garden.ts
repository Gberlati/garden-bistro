export type OperationStatus = "open" | "closed" | "consult";
export type PublicationStatus = "draft" | "published" | "soldout" | "archived";
export type DeliveryStatus = "consult" | "available" | "unavailable";

export type GardenSettings = {
  brandName: string;
  shortName: string;
  whatsappPhone: string;
  instagramHandle: string;
  address: string;
  regularHours: string;
  lunchPrice: number;
  lemonadePrice: number;
  mapsUrl: string;
  googleMapsEmbed: string;
  seoTitle: string;
  seoDescription: string;
  englishEnabled: boolean;
};

export type GardenOperation = {
  status: OperationStatus;
  noticeType: string;
  noticeText: string;
  noticePublic: boolean;
};

export type GardenDailyMenu = {
  id?: string;
  serviceDate: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  price: number;
  lemonadePrice: number;
  serviceStart: string;
  serviceEnd: string;
  deliveryStatus: DeliveryStatus;
  publicationStatus: PublicationStatus;
};

export type GardenOffering = {
  enabled: boolean;
  availability: string;
  title: string;
  body: string;
  whatsappMessage: string;
};

export type GardenEvent = {
  id: string;
  enabled: boolean;
  kicker: string;
  title: string;
  description: string;
  whatsappMessage: string;
};

export type GardenContent = {
  updatedAt: string;
  settings: GardenSettings;
  operation: GardenOperation;
  dailyMenu: GardenDailyMenu;
  offerings: {
    frozen: GardenOffering;
    sandwiches: GardenOffering;
    special: GardenOffering;
  };
  events: GardenEvent[];
};
