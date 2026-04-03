import { FC } from 'react';
import styles from './custom-select.module.css';
import { CustomSelectUIProps } from './type';

export const CustomSelectUI: FC<CustomSelectUIProps> = ({ 
  label,
  isOpenToggle,
  isOpen,
  wrapperRef,
  options,
  selected,
  onSelect,
  error
}) => {

  return (
    <div className={`${styles.filterGroup} ${isOpen ? styles.hasDropdownOpen : ''}`} ref={wrapperRef}>
        <label className={styles.label}>{label}:</label>
        <button 
          type="button"
          className={`${styles.select} ${error ? styles.inputRequired : ''}`}
          onClick={() => 
              isOpenToggle(!isOpen)
          }
        >
          <span className={`${styles.selectValue} ${selected ? styles.selectValueActive : ''}`}>{selected || label}</span>
          <span className={`${styles.selectCaret} ${isOpen ? styles.caretUp : ''}`} />
        </button>

        {isOpen && (
          <ul className={styles.dropdownList}>
            {options.map((option) => (
              <li
                key={option}
                className={`${styles.dropdownItem} ${selected === option ? styles.dropdownItemActive : ''}`}
                onClick={() => onSelect(option)}
              >
                <input
                  className={`${styles.dropdownRadio}`}
                  type="radio"
                  checked={selected === option}
                  onChange={() => onSelect(option)}
                />
                <span className={styles.dropdownText}>
                  {option}
                </span>
              </li>
            ))}
          </ul>
        )}
    </div>
    );
};
