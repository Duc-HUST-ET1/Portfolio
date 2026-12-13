import { useEffect, useId, useRef, useState } from 'react';
import { useTheme } from '../../hooks/useTheme';
import { Icon } from './Icon';

const options = [
  { value: 'system', label: 'System', icon: 'monitor' },
  { value: 'light', label: 'Light', icon: 'sun' },
  { value: 'dark', label: 'Dark', icon: 'moon' },
] as const;

export function ThemeControl() {
  const { preference, setPreference } = useTheme();
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();
  const selected = options.find(option => option.value === preference)!;

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !container.current?.contains(event.target)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); trigger.current?.focus(); }
    };
    const focusOutside = (event: FocusEvent) => {
      if (event.target instanceof Node && !container.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    document.addEventListener('focusin', focusOutside);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
      document.removeEventListener('focusin', focusOutside);
    };
  }, [open]);

  return <div className="theme-control" ref={container}>
    <button className="theme-trigger icon-button" type="button" ref={trigger} aria-expanded={open} aria-controls={id} aria-label={`Appearance: ${selected.label}`} onClick={() => setOpen(value => !value)}><Icon name={selected.icon} /></button>
    {open && <fieldset className="theme-popover" id={id}>
      <legend className="visually-hidden">Appearance</legend>
      <p aria-hidden="true">Appearance</p>
      {options.map(({ value, label, icon }) => <label className="theme-option" key={value}>
        <input type="radio" name={`theme-${id}`} value={value} checked={preference === value} onChange={() => { setPreference(value); setOpen(false); trigger.current?.focus(); }} />
        <span><Icon name={icon} />{label}{preference === value && <Icon name="check" className="theme-check" />}</span>
      </label>)}
    </fieldset>}
  </div>;
}
