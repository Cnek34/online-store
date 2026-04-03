import { FC, useState, useRef, useEffect } from 'react';
import { CustomSelectUI } from '@ui';
import { CustomSelectProps } from './type'

export const CustomSelect: FC<CustomSelectProps> = ({ 
    label,
    options,
    value, 
    register,
    error
}) => {

    const [isOpen, setIsOpen] = useState(false);
    const wrapperRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen, setIsOpen]);

    const handleSelect = (option: string | number) => {
        register.onChange({
            target: {
                name: register.name,
                value: option
            }
        });
        setIsOpen(false);
    };
    
    return (
        <CustomSelectUI 
            label={label}
            isOpenToggle={setIsOpen} 
            isOpen={isOpen}
            wrapperRef={wrapperRef}
            options={options}
            selected={value}
            onSelect={handleSelect}
            error={error}
        />
    );
}
