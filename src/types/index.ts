export interface Restaurant {
  id: string;
  name: string;
  rating: number;
  image: string;
  latitude: number;
  longitude: number;
  offers: string;
  discount: number;
  address: string;
}

export interface Location {
  latitude: number;
  longitude: number;
}

