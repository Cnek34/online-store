import { UseFormRegisterReturn, FieldError } from 'react-hook-form';

export interface CustomSelectUIProps {
    label: string;
    isOpenToggle: (value: boolean) => void;
    isOpen: boolean;
    wrapperRef: React.RefObject<HTMLDivElement | null>;
    options: string[] | number[];
    selected: string | number | null;
    onSelect: (value: string | number) => void;
    error?: FieldError | { message?: string };
}