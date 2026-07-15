export type CarStatus = 'available' | 'sold' | 'preorder';

export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  status: CarStatus;
  imageUrl: string;
  description: string;
  createdAt: any; // Firestore timestamp
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  carId?: string;
  createdAt: any;
}
