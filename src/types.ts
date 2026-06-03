export type ViewType = 'home' | 'menu' | 'the-experience' | 'branches';

export interface NavLink {
  label: string;
  view: ViewType;
  hash?: string;
}

export interface Dish {
  id: string;
  name: string;
  category: 'mandi-specials' | 'madfoon-mazbi' | 'grills-kebabs' | 'sides-breads' | 'desserts-drinks';
  description: string;
  price: string;
  image?: string;
  orderUrl?: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  source: string;
  theme: string;
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  phone: string;
  rating: string;
  tag: string;
  mapIframeSrc: string;
  zomatoUrl: string;
  swiggyUrl: string;
}
