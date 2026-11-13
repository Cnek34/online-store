import { ProductFormData } from '@utils-types'
import { UseFormRegister, FieldErrors } from 'react-hook-form';

export type AddProductUIProps = {
    form: ProductFormData;
    register: UseFormRegister<ProductFormData>;
    errors: FieldErrors;
    brands: string[];
    colors: string[];
    categories: string[];
    models: string[];
    quantities: number[];
    fileInputRef: React.RefObject<HTMLInputElement | null>;
    handleFileSelect: (e: React.ChangeEvent<HTMLInputElement>) => void;
    handleButtonAi: () => void;
};