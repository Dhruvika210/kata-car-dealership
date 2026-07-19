export interface User {
  id: string;
  name: string;
  email: string;
  role: "user" | "admin";
}

export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  category: string;
  price: string;
  quantity: number;
  description: string | null;
  imageUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export const CATEGORIES = [
  "sedan",
  "suv",
  "truck",
  "coupe",
  "convertible",
  "hatchback",
  "van",
  "wagon",
  "electric",
  "hybrid",
  "luxury",
  "sports",
] as const;

export type Category = (typeof CATEGORIES)[number];
