import { UseFormRegisterReturn, FieldError } from 'react-hook-form';

export interface CustomSelectProps {
    label: string;
    options: string[] | number[];
    value: string | number | null;
    register: UseFormRegisterReturn;
    error?: FieldError | { message?: string };
}