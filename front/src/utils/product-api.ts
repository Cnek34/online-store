import axios from "axios";
import { TProduct } from '@utils-types';
import { ProductAnalysis } from '../utils/types'
const URL = import.meta.env.VITE_API_URL;

export const getProductsApi = async (): Promise<TProduct[]> => {
  const { data } = await axios.get(`${URL}/goods`);
  return data;
};

export const addProductApi = async (newProduct: FormData) => {
  const { data } = await axios.post(`${URL}/goods`, newProduct);
  return data;
};

export const deleteProductsApi = async (productIds: number[]): Promise<void> => {
  await axios.delete(`${URL}/goods`, {
    data: { ids: productIds }
  });
};

export const productAnalyzeApi = async (fileImg: File): Promise<ProductAnalysis> => {
  const formData = new FormData();
  formData.append('img', fileImg);

  const { data } = await axios.post(`${URL}/products/analyze`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  
  return data.analysis; 
};