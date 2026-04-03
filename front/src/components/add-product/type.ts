import { ProductFormData } from '@utils-types'
import { UseFormRegister, FieldErrors, UseFormSetValue, UseFormTrigger } from 'react-hook-form';

export type AddProductProps = {
    form: ProductFormData;
    register: UseFormRegister<ProductFormData>;
    errors: FieldErrors;
    setValue: UseFormSetValue<ProductFormData>;
    trigger: UseFormTrigger<ProductFormData>;
};