export type TProduct = {
    id: number;
    name: string;
    brand: string;
    color: string;
    category: string;
    model: string;
    price: number;
    quantity: number;
    description: string;
    img: string;
}

export interface ProductFormData {
  name: string;
  brand: string;
  color: string;
  category: string;
  model: string;
  price: number | null;
  quantity: number | null;
  description: string;
  files: File | null;
}

export interface ProductAnalysis {
  name: string;
  brand: string;
  color: string;
  category: string;
  model: string;
  price: number | null;
  quantity: number | null;
  evidence: string;
}