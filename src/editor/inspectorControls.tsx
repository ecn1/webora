import React, { useState } from 'react';
import { ChevronDown, RotateCcw, X } from 'lucide-react';
import { Field, Select } from '../components/ui';
import { cn } from '../lib/utils';
import type { LucideIcon } from 'lucide-react';

export function Section({
  title,
  children,
  defaultOpen = false,
  action,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  action?: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-white/[0.05] py-1 last:border-0">
      <div className="flex items-center justify-between">
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex flex-1 items-center justify-between py-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#77778f] transition hover:text-white"
        >
          {title}
          <ChevronDown size={12} className={cn('transition', !open && '-rotate-90')} />
        </button>
        {action ? <div className="pl-1">{action}</div> : null}
      </div>
      {open ? <div className="space-y-2.5 pb-2">{children}</div> : null}
    </div>
  );
}

export function IconAction({
  icon: Icon,
  label,
  onClick,
  danger,
  className,
}: {
  icon: LucideIcon;
  label: string;
  onClick: () => void;
  danger?: boolean;
  className?: string;
}) {
  return (
    <button
      title={label}
      aria-label={label}
      onClick={onClick}
      className={cn(
        'flex h-6 w-6 items-center justify-center rounded-md text-[#6f6f88] transition hover:bg-white/[0.07] hover:text-white',
        danger && 'hover:bg-red-500/15 hover:text-red-300',
        className
      )}
    >
      <Icon size={12} />
    </button>
  );
}

export function NumberField({
  label,
  value,
  placeholder,
  onChange,
  suffix,
  min,
  step = 1,
}: {
  label: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
  suffix?: string;
  min?: number;
  step?: number;
}) {
  return (
    <Field label={label}>
      <div className="relative">
        <input
          type="number"
          value={value}
          placeholder={placeholder}
          min={min}
          step={step}
          onChange={(event) => onChange(event.target.value)}
          className="input h-8 px-2 py-0 pr-7 text-[11.5px]"
        />
        {suffix ? (
          <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[9px] text-[#5f5f78]">
            {suffix}
          </span>
        ) : null}
      </div>
    </Field>
  );
}

export function MiniButton({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="rounded-md border border-white/[0.08] px-2 py-1 text-[10px] font-medium text-[#8f8fa8] transition hover:border-white/20 hover:text-white"
    >
      {children}
    </button>
  );
}

/** Wraps any control with a per-property reset (only shown when set on this breakpoint). */
export function Resettable({
  label,
  hasValue,
  onReset,
  children,
}: {
  label: string;
  hasValue: boolean;
  onReset: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="relative">
      {children}
      {hasValue ? (
        <button
          onClick={onReset}
          title={`Reset ${label} on this breakpoint`}
          aria-label={`Reset ${label}`}
          className="absolute -top-0.5 right-0.5 z-10 flex h-4 w-4 items-center justify-center rounded text-[#66667f] transition hover:bg-white/10 hover:text-white"
        >
          <X size={9} />
        </button>
      ) : null}
    </div>
  );
}

export function StyleInput({
  label,
  value,
  placeholder,
  onChange,
  resettable,
  onReset,
}: {
  label: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
  resettable?: boolean;
  onReset?: () => void;
}) {
  const control = (
    <Field label={label}>
      <input
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="input h-8 px-2 py-0 text-[11.5px]"
      />
    </Field>
  );
  return resettable ? (
    <Resettable label={label} hasValue={!!value} onReset={onReset ?? (() => onChange(''))}>
      {control}
    </Resettable>
  ) : (
    control
  );
}

export function StyleSelect({
  label,
  value,
  placeholder,
  options,
  onChange,
  custom,
  resettable,
  onReset,
}: {
  label: string;
  value: string;
  placeholder?: string;
  options: Array<{ value: string; label: string }>;
  onChange: (value: string) => void;
  custom?: Array<{ value: string; label: string }>;
  resettable?: boolean;
  onReset?: () => void;
}) {
  const isCustom = !!custom?.some((o) => o.value === value);
  const control = (
    <Field label={label}>
      <Select value={isCustom ? '__custom__' : value} onChange={(e) => onChange(e.target.value === '__custom__' ? value : e.target.value)} className="h-8 py-0 text-[11.5px]">
        <option value="">{placeholder ? `inherit · ${placeholder}` : 'inherit'}</option>
        {options
          .filter((o) => o.value !== '')
          .map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        {custom?.length ? (
          <optgroup label="Project fonts">
            {custom.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </optgroup>
        ) : null}
        {isCustom ? <option value="__custom__">{value}</option> : null}
      </Select>
    </Field>
  );
  return resettable ? (
    <Resettable label={label} hasValue={!!value} onReset={onReset ?? (() => onChange(''))}>
      {control}
    </Resettable>
  ) : (
    control
  );
}

export function ColorField({
  label,
  value,
  placeholder,
  onChange,
  compact,
  resettable,
  onReset,
}: {
  label: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
  compact?: boolean;
  resettable?: boolean;
  onReset?: () => void;
}) {
  const hex = /^#[0-9a-f]{6}$/i.test(value)
    ? value
    : /^#[0-9a-f]{3}$/i.test(value)
    ? `#${value[1]}${value[1]}${value[2]}${value[2]}${value[3]}${value[3]}`
    : '#7c5cff';
  const control = (
    <Field label={label}>
      <div className="flex items-center gap-1.5">
        <label
          className="relative h-8 w-8 shrink-0 cursor-pointer overflow-hidden rounded-md border border-white/10"
          style={{
            background:
              value && value !== 'transparent'
                ? value
                : 'repeating-conic-gradient(#1a1a26 0% 25%, #101019 0% 50%) 50% / 8px 8px',
          }}
          title="Pick a color"
        >
          <input
            type="color"
            value={hex}
            onChange={(e) => onChange(e.target.value)}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
        </label>
        <input
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={cn('input h-8 min-w-0 flex-1 px-2 font-mono', compact ? 'text-[10px]' : 'text-[10.5px]')}
        />
        {value ? (
          <button
            onClick={() => onChange('')}
            title="Clear"
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded text-[#5f5f78] hover:bg-white/[0.06] hover:text-white"
          >
            <RotateCcw size={10} />
          </button>
        ) : null}
      </div>
    </Field>
  );
  return resettable ? (
    <Resettable label={label} hasValue={!!value} onReset={onReset ?? (() => onChange(''))}>
      {control}
    </Resettable>
  ) : (
    control
  );
}
