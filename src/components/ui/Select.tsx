import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { EASE_OUT } from '../../lib/motion';

export type SelectOption = { value: string; label: string };

type SelectProps = {
  /** id of the trigger, so an external <label htmlFor> focuses it */
  id: string;
  /** form field name: a hidden native <select> carries the value, so FormData,
      `required` validation and form.reset() keep working */
  name: string;
  options: SelectOption[];
  placeholder: string;
  required?: boolean;
  disabled?: boolean;
  /** classes for the trigger (e.g. the form's field style) */
  className?: string;
  onChange?: (value: string) => void;
};

/**
 * The site's dropdown: a select-only combobox (WAI-ARIA APG pattern) with a
 * dark listbox. Use it instead of a native <select>, whose option menu can't
 * be styled consistently across browsers.
 */
export function Select({ id, name, options, placeholder, required, disabled, className = '', onChange }: SelectProps) {
  const reduceMotion = useReducedMotion();
  const listId = useId();
  const [value, setValue] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const nativeRef = useRef<HTMLSelectElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const typeahead = useRef({ text: '', timer: 0 });

  const selectedIndex = options.findIndex((option) => option.value === value);
  const selected = selectedIndex >= 0 ? options[selectedIndex] : null;

  function choose(index: number) {
    const option = options[index];
    if (!option) return;
    setValue(option.value);
    onChange?.(option.value);
    setOpen(false);
    triggerRef.current?.focus();
  }

  function openList(index = selectedIndex >= 0 ? selectedIndex : 0) {
    if (disabled) return;
    setActive(index);
    setOpen(true);
  }

  // Keep the hidden native select in step, then let the browser re-validate it
  useEffect(() => {
    if (nativeRef.current) nativeRef.current.value = value;
  }, [value]);

  // form.reset() clears the native select; mirror that here
  useEffect(() => {
    const form = nativeRef.current?.form;
    if (!form) return;
    const reset = () => setValue('');
    form.addEventListener('reset', reset);
    return () => form.removeEventListener('reset', reset);
  }, []);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const close = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, [open]);

  // Keep the active option in view while moving with the keyboard
  useEffect(() => {
    if (!open) return;
    document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: 'nearest' });
  }, [active, open, listId]);

  function findByTyping(key: string) {
    const state = typeahead.current;
    window.clearTimeout(state.timer);
    state.text += key.toLowerCase();
    state.timer = window.setTimeout(() => (state.text = ''), 600);
    const start = open ? active + 1 : selectedIndex + 1;
    const ordered = [...options.slice(start), ...options.slice(0, start)];
    const match = ordered.find((option) => option.label.toLowerCase().startsWith(state.text));
    return match ? options.indexOf(match) : -1;
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const last = options.length - 1;
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
        event.preventDefault();
        openList(event.key === 'ArrowUp' && selectedIndex < 0 ? last : undefined);
      } else if (event.key.length === 1 && !event.metaKey && !event.ctrlKey) {
        const index = findByTyping(event.key);
        if (index >= 0) {
          setValue(options[index].value);
          onChange?.(options[index].value);
        }
      }
      return;
    }
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        setActive((index) => Math.min(index + 1, last));
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (event.altKey) choose(active);
        else setActive((index) => Math.max(index - 1, 0));
        break;
      case 'Home':
        event.preventDefault();
        setActive(0);
        break;
      case 'End':
        event.preventDefault();
        setActive(last);
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        choose(active);
        break;
      case 'Escape':
        event.preventDefault();
        setOpen(false);
        break;
      case 'Tab':
        choose(active);
        break;
      default:
        if (event.key.length === 1) {
          const index = findByTyping(event.key);
          if (index >= 0) setActive(index);
        }
    }
  }

  return (
    <div ref={rootRef} className="ui-select">
      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        aria-required={required || undefined}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={handleKeyDown}
        className={`ui-select__trigger ${className}`}
      >
        <span className={selected ? 'ui-select__value' : 'ui-select__placeholder'}>
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown className="ui-select__chevron" strokeWidth={1.5} aria-hidden />
      </button>

      {/* Carries the value for the form; focus is sent to the trigger */}
      <select
        ref={nativeRef}
        name={name}
        required={required}
        disabled={disabled}
        defaultValue=""
        tabIndex={-1}
        aria-hidden
        onFocus={() => triggerRef.current?.focus()}
        className="ui-select__native"
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={listId}
            role="listbox"
            aria-labelledby={id}
            className="ui-select__list"
            initial={reduceMotion ? false : { opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
          >
            {options.map((option, index) => (
              <li
                key={option.value}
                id={`${listId}-${index}`}
                role="option"
                aria-selected={option.value === value}
                data-active={index === active || undefined}
                onPointerMove={() => setActive(index)}
                onClick={() => choose(index)}
                className="ui-select__option"
              >
                {option.label}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
