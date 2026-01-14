
export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  features: string[];
  isPopular?: boolean;
}

export interface Industry {
  name: string;
  description: string;
  image: string;
  icon: string;
}
