import { ProductFormData } from '@utils-types'
import { UseFormRegister, FieldError } from 'react-hook-form';

export interface ProductDescriptionUIProps {
  description: string;
  register: UseFormRegister<ProductFormData>;
  error?: FieldError | { message?: string };
}