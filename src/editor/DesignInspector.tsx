import React, { useMemo, useState } from 'react';
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Palette as PaletteIcon,
  RotateCcw,
} from 'lucide-react';
import { useStore } from '../store/useStore';
import type { WebElement } from '../types';
import {
  BACKGROUND_REPEATS,
  BACKGROUND_SIZES,
  BORDER_STYLES,
  COLOR_PALETTES,
  FONT_STACKS,
  FONT_WEIGHT_OPTIONS,
  GRADIENT_PRESETS,
  SHADOW_PRESETS,
  TEXT_DECORATIONS,
  TEXT_TRANSFORMS,
  buildGradientCss,
  customFontFaceCss,
  customFontName,
  isFontAsset,
  isGradientValue,
  parseGradientCss,
  type GradientSpec,
} from '../lib/styling';
import {
  FLEX_ALIGN,
  FLEX_DIRECTIONS,
  FLEX_JUSTIFY,
  LAYOUT_PRESETS,
  OVERFLOWS,
  POSITIONS,
  SPACING_SCALE,
} from '../lib/layout';
import { STYLE_GROUPS } from '../lib/styling';
import { cn } from '../lib/utils';
import { Toggle } from '../components/ui';
import { ColorField, IconAction, Section, StyleInput, StyleSelect, MiniButton } from './inspectorControls';
import type { Target } from './PropertiesPanel';

const DEFAULT_GRADIENT: GradientSpec = {
  kind: 'linear',
  angle: 135,
  stops: [
    { color: '#7c5cff', position: 0 },
    { color: '#4b2ec9', position: 100 },
  ],
};

export function DesignInspector({ el, pageId }: { el: WebElement; pageId: string }) {
  const device = useStore((s) => s.device);
  const current = useStore((s) => s.current);
  const setStyle = useStore((s) => s.setStyle);
  const resetStyleProps = useStore((s) => s.resetStyleProps);
  const applyLayoutPreset = useStore((s) => s.applyLayoutPreset);
  const savePalette = useStore((s) => s.savePalette);
  const deletePalette = useStore((s) => s.deletePalette);
  const toast = useStore((s) => s.toast);

  const [linkSpacing, setLinkSpacing] = useState(true);
  const [gradientMode, setGradientMode] = useState<'solid' | 'gradient'>(
    isGradientValue(el.style.background || '') ? 'gradient' : 'solid'
  );
  const [gradient, setGradient] = useState<GradientSpec>(
    () => parseGradientCss(el.style.background || '') ?? DEFAULT_GRADIENT
  );
  const [swatchTarget, setSwatchTarget] = useState<'background' | 'color'>('background');
  const [paletteName, setPaletteName] = useState('');

  const bucket: Record<string, string> = device === 'desktop' ? el.style : el.responsive[device];
  const effective = useMemo(() => {
    const base = { ...el.style };
    if (device === 'tablet' || device === 'mobile') Object.assign(base, el.responsive.tablet);
    if (device === 'mobile') Object.assign(base, el.responsive.mobile);
    return base;
  }, [el.style, el.responsive, device]);

  const target = device as Target;
  const value = (key: string) => bucket[key] ?? '';
  const inherited = (key: string) => (device === 'desktop' ? '' : effective[key] ?? '');
  const placeholder = (key: string, fallback: string) => inherited(key) || fallback;
  const write = (key: string, v: string) => setStyle(key, v, target);
  const resetOne = (key: string) => resetStyleProps([key], target);
  const resetGroup = (group: keyof typeof STYLE_GROUPS) => {
    const keys = STYLE_GROUPS[group].filter((k) => bucket[k] !== undefined);
    if (keys.length) resetStyleProps(keys, target);
  };
  const groupAction = (group: keyof typeof STYLE_GROUPS, label = 'Reset section') =>
    STYLE_GROUPS[group].some((k) => bucket[k] !== undefined) ? (
      <IconAction icon={RotateCcw} label={label} onClick={() => resetGroup(group)} danger />
    ) : null;

  const customFontOptions = useMemo(
    () =>
      (current?.assets ?? [])
        .filter((asset) => isFontAsset(asset))
        .map((asset) => ({ value: `'${customFontName(asset)}', sans-serif`, label: customFontName(asset) })),
    [current?.assets]
  );

  const currentBackground = value('background') || value('background-color');
  const saveCurrentPalette = () => {
    const colors = [
      effective['background-color'] || effective.background,
      effective.color,
      effective['border-color'],
      '#7c5cff',
      '#e8e8f2',
    ].filter((c): c is string => !!c && !isGradientValue(c) && /^#|^rgb|^hsl/i.test(c));
    if (!colors.length) {
      toast('Add a few hex colors first to save a palette', 'info');
      return;
    }
    savePalette(paletteName || 'My palette', colors);
    setPaletteName('');
  };

  const applyGradient = (spec: GradientSpec) => {
    setGradient(spec);
    write('background', buildGradientCss(spec));
    resetStyleProps(['background-color'], target);
  };

  return (
    <div className="space-y-1 p-3">
      <style>{customFontFaceCss(current?.assets ?? [])}</style>
      <Section title="Layout presets" defaultOpen action={groupAction('flex', 'Reset layout properties')}>
        <div className="grid grid-cols-2 gap-1.5">
          {LAYOUT_PRESETS.map((preset) => (
            <button
              key={preset.id}
              title={preset.description}
              onClick={() => applyLayoutPreset(preset.id)}
              className="rounded-lg border border-white/[0.07] bg-white/[0.02] px-2 py-2 text-left transition hover:border-accent/40 hover:bg-accent/[0.06]"
            >
              <div className="text-[10.5px] font-medium text-[#c9c9dc]">{preset.label}</div>
              <div className="mt-0.5 truncate text-[9px] text-[#63637c]">{preset.group}</div>
            </button>
          ))}
        </div>
      </Section>

      <Section title="Layout & size" defaultOpen action={groupAction('position', 'Reset positioning')}>
        <div className="grid grid-cols-2 gap-2">
          <StyleSelect
            label="Display"
            value={value('display')}
            placeholder={placeholder('display', 'block')}
            options={['block', 'inline-block', 'flex', 'inline-flex', 'grid', 'inline-grid', 'none'].map((v) => ({ value: v, label: v }))}
            onChange={(v) => write('display', v)}
            resettable
            onReset={() => resetOne('display')}
          />
          <StyleSelect
            label="Position"
            value={value('position')}
            placeholder={placeholder('position', 'static')}
            options={POSITIONS.filter((p) => p.value).map((p) => ({ value: p.value, label: p.label }))}
            onChange={(v) => write('position', v)}
            resettable
            onReset={() => resetOne('position')}
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <StyleSelect
            label="Flex direction"
            value={value('flex-direction')}
            placeholder={placeholder('flex-direction', 'row')}
            options={FLEX_DIRECTIONS}
            onChange={(v) => write('flex-direction', v)}
            resettable
            onReset={() => resetOne('flex-direction')}
          />
          <StyleSelect
            label="Flex wrap"
            value={value('flex-wrap')}
            placeholder={placeholder('flex-wrap', 'nowrap')}
            options={[{ value: 'nowrap', label: 'No wrap' }, { value: 'wrap', label: 'Wrap' }, { value: 'wrap-reverse', label: 'Reverse' }]}
            onChange={(v) => write('flex-wrap', v)}
            resettable
            onReset={() => resetOne('flex-wrap')}
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <StyleSelect
            label="Align items"
            value={value('align-items')}
            placeholder={placeholder('align-items', 'stretch')}
            options={FLEX_ALIGN}
            onChange={(v) => write('align-items', v)}
            resettable
            onReset={() => resetOne('align-items')}
          />
          <StyleSelect
            label="Justify"
            value={value('justify-content')}
            placeholder={placeholder('justify-content', 'flex-start')}
            options={FLEX_JUSTIFY}
            onChange={(v) => write('justify-content', v)}
            resettable
            onReset={() => resetOne('justify-content')}
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <StyleInput
            label="Grid columns"
            value={value('grid-template-columns')}
            placeholder={placeholder('grid-template-columns', 'none')}
            onChange={(v) => write('grid-template-columns', v)}
            resettable
            onReset={() => resetOne('grid-template-columns')}
          />
          <StyleInput
            label="Grid rows"
            value={value('grid-template-rows')}
            placeholder={placeholder('grid-template-rows', 'auto')}
            onChange={(v) => write('grid-template-rows', v)}
            resettable
            onReset={() => resetOne('grid-template-rows')}
          />
        </div>
        <div className="grid grid-cols-3 gap-2">
          <StyleInput label="Gap" value={value('gap')} placeholder={placeholder('gap', '0')} onChange={(v) => write('gap', v)} resettable onReset={() => resetOne('gap')} />
          <StyleInput label="Row gap" value={value('row-gap')} placeholder="—" onChange={(v) => write('row-gap', v)} resettable onReset={() => resetOne('row-gap')} />
          <StyleInput label="Col gap" value={value('column-gap')} placeholder="—" onChange={(v) => write('column-gap', v)} resettable onReset={() => resetOne('column-gap')} />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <StyleInput label="Width" value={value('width')} placeholder={placeholder('width', 'auto')} onChange={(v) => write('width', v)} resettable onReset={() => resetOne('width')} />
          <StyleInput label="Height" value={value('height')} placeholder={placeholder('height', 'auto')} onChange={(v) => write('height', v)} resettable onReset={() => resetOne('height')} />
          <StyleInput label="Min width" value={value('min-width')} placeholder="—" onChange={(v) => write('min-width', v)} resettable onReset={() => resetOne('min-width')} />
          <StyleInput label="Min height" value={value('min-height')} placeholder="—" onChange={(v) => write('min-height', v)} resettable onReset={() => resetOne('min-height')} />
          <StyleInput label="Max width" value={value('max-width')} placeholder={placeholder('max-width', 'none')} onChange={(v) => write('max-width', v)} resettable onReset={() => resetOne('max-width')} />
          <StyleInput label="Max height" value={value('max-height')} placeholder="none" onChange={(v) => write('max-height', v)} resettable onReset={() => resetOne('max-height')} />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <StyleSelect
            label="Overflow"
            value={value('overflow')}
            placeholder={placeholder('overflow', 'visible')}
            options={OVERFLOWS.filter((o) => o.value)}
            onChange={(v) => write('overflow', v)}
            resettable
            onReset={() => resetOne('overflow')}
          />
          <StyleInput label="Z-index" value={value('z-index')} placeholder="auto" onChange={(v) => write('z-index', v)} resettable onReset={() => resetOne('z-index')} />
        </div>
      </Section>

      <Section title="Spacing" defaultOpen action={groupAction('spacing')}>
        <div className="flex items-center justify-between">
          <span className="text-[10.5px] text-[#8f8fa8]">Link sides</span>
          <Toggle checked={linkSpacing} onChange={setLinkSpacing} />
        </div>
        {linkSpacing ? (
          <>
            <div className="grid grid-cols-2 gap-2">
              <StyleInput label="Padding" value={value('padding')} placeholder={placeholder('padding', '0')} onChange={(v) => write('padding', v)} resettable onReset={() => resetOne('padding')} />
              <StyleInput label="Margin" value={value('margin')} placeholder={placeholder('margin', '0')} onChange={(v) => write('margin', v)} resettable onReset={() => resetOne('margin')} />
            </div>
            <div className="flex flex-wrap items-center gap-1">
              <span className="mr-1 text-[9px] uppercase tracking-wider text-[#5f5f78]">Scale</span>
              {SPACING_SCALE.slice(0, 8).map((px) => (
                <button
                  key={px}
                  onClick={() => write('padding', `${px}px`)}
                  title={`Padding ${px}px`}
                  className="rounded border border-white/[0.08] px-1.5 py-0.5 font-mono text-[9px] text-[#8f8fa8] transition hover:border-accent/40 hover:text-white"
                >
                  {px}
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-2">
              {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
                <StyleInput
                  key={`p-${side}`}
                  label={`Pad ${side}`}
                  value={value(`padding-${side}`)}
                  placeholder={placeholder(`padding-${side}`, '0')}
                  onChange={(v) => write(`padding-${side}`, v)}
                  resettable
                  onReset={() => resetOne(`padding-${side}`)}
                />
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
                <StyleInput
                  key={`m-${side}`}
                  label={`Margin ${side}`}
                  value={value(`margin-${side}`)}
                  placeholder={placeholder(`margin-${side}`, '0')}
                  onChange={(v) => write(`margin-${side}`, v)}
                  resettable
                  onReset={() => resetOne(`margin-${side}`)}
                />
              ))}
            </div>
          </>
        )}
      </Section>

      <Section title="Typography" defaultOpen action={groupAction('typography')}>
        <StyleSelect
          label="Font family"
          value={value('font-family')}
          placeholder={placeholder('font-family', 'Inter, sans-serif')}
          options={FONT_STACKS.map((f) => ({ value: f.value, label: f.label }))}
          custom={customFontOptions}
          onChange={(v) => write('font-family', v)}
          resettable
          onReset={() => resetOne('font-family')}
        />
        <StyleInput
          label="Custom font stack"
          value={value('font-family')}
          placeholder="e.g. Georgia, serif"
          onChange={(v) => write('font-family', v)}
          resettable
          onReset={() => resetOne('font-family')}
        />
        <div className="grid grid-cols-2 gap-2">
          <StyleInput label="Font size" value={value('font-size')} placeholder={placeholder('font-size', '16px')} onChange={(v) => write('font-size', v)} resettable onReset={() => resetOne('font-size')} />
          <StyleSelect label="Weight" value={value('font-weight')} placeholder={placeholder('font-weight', '400')} options={FONT_WEIGHT_OPTIONS} onChange={(v) => write('font-weight', v)} resettable onReset={() => resetOne('font-weight')} />
          <StyleInput label="Line height" value={value('line-height')} placeholder={placeholder('line-height', 'normal')} onChange={(v) => write('line-height', v)} resettable onReset={() => resetOne('line-height')} />
          <StyleInput label="Letter spacing" value={value('letter-spacing')} placeholder={placeholder('letter-spacing', 'normal')} onChange={(v) => write('letter-spacing', v)} resettable onReset={() => resetOne('letter-spacing')} />
          <StyleSelect label="Decoration" value={value('text-decoration')} placeholder={placeholder('text-decoration', 'none')} options={TEXT_DECORATIONS.filter((d) => d.value)} onChange={(v) => write('text-decoration', v)} resettable onReset={() => resetOne('text-decoration')} />
          <StyleSelect label="Transform" value={value('text-transform')} placeholder={placeholder('text-transform', 'none')} options={TEXT_TRANSFORMS.filter((t) => t.value)} onChange={(v) => write('text-transform', v)} resettable onReset={() => resetOne('text-transform')} />
          <StyleSelect label="Style" value={value('font-style')} placeholder={placeholder('font-style', 'normal')} options={[{ value: 'italic', label: 'Italic' }, { value: 'oblique', label: 'Oblique' }, { value: 'normal', label: 'Normal' }]} onChange={(v) => write('font-style', v)} resettable onReset={() => resetOne('font-style')} />
          <StyleInput label="Word spacing" value={value('word-spacing')} placeholder="normal" onChange={(v) => write('word-spacing', v)} resettable onReset={() => resetOne('word-spacing')} />
        </div>
        <div>
          <span className="label">Text align</span>
          <div className="flex items-center gap-1">
            {[
              { value: 'left', icon: AlignLeft },
              { value: 'center', icon: AlignCenter },
              { value: 'right', icon: AlignRight },
              { value: 'justify', icon: AlignJustify },
            ].map((item) => {
              const active = (bucket['text-align'] ?? effective['text-align']) === item.value;
              return (
                <button
                  key={item.value}
                  onClick={() => write('text-align', active ? '' : item.value)}
                  className={cn(
                    'flex h-7 flex-1 items-center justify-center rounded-md border transition',
                    active
                      ? 'border-accent/40 bg-accent/15 text-accent-soft'
                      : 'border-white/[0.08] text-[#7d7d96] hover:text-white'
                  )}
                >
                  <item.icon size={13} />
                </button>
              );
            })}
          </div>
        </div>
        <ColorField label="Text color" value={value('color')} placeholder={placeholder('color', '#e8e8f2')} onChange={(v) => write('color', v)} resettable onReset={() => resetOne('color')} />
        <StyleInput label="Text shadow" value={value('text-shadow')} placeholder="none" onChange={(v) => write('text-shadow', v)} resettable onReset={() => resetOne('text-shadow')} />
      </Section>

      <Section title="Background & gradients" defaultOpen action={groupAction('background')}>
        <div className="flex items-center gap-1">
          {(['solid', 'gradient'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => {
                setGradientMode(mode);
                if (mode === 'gradient') {
                  const parsed = parseGradientCss(currentBackground);
                  if (parsed) setGradient(parsed);
                  else applyGradient(gradient);
                } else {
                  resetStyleProps(['background'], target);
                }
              }}
              className={cn(
                'h-7 flex-1 rounded-md border text-[10px] font-medium capitalize transition',
                gradientMode === mode
                  ? 'border-accent/40 bg-accent/15 text-[#c8baff]'
                  : 'border-white/[0.08] text-[#77778f] hover:text-white'
              )}
            >
              {mode}
            </button>
          ))}
        </div>
        {gradientMode === 'solid' ? (
          <ColorField
            label="Background color"
            value={currentBackground}
            placeholder={placeholder('background', 'transparent')}
            onChange={(v) => {
              write('background', '');
              write('background-color', v);
            }}
            resettable
            onReset={() => resetStyleProps(['background', 'background-color'], target)}
          />
        ) : (
          <div className="space-y-2 rounded-lg border border-white/[0.07] bg-white/[0.02] p-2.5">
            <div className="grid grid-cols-2 gap-2">
              <StyleSelect
                label="Type"
                value={gradient.kind}
                options={[{ value: 'linear', label: 'Linear' }, { value: 'radial', label: 'Radial' }]}
                onChange={(v) => applyGradient({ ...gradient, kind: v === 'radial' ? 'radial' : 'linear' })}
              />
              <StyleInput
                label="Angle"
                value={String(gradient.angle)}
                placeholder="135"
                onChange={(v) => applyGradient({ ...gradient, angle: Number(v) || 0 })}
              />
            </div>
            {gradient.stops.map((stop, index) => (
              <div key={index} className="flex items-center gap-1.5">
                <input
                  type="color"
                  value={/^#[0-9a-f]{6}$/i.test(stop.color) ? stop.color : '#7c5cff'}
                  onChange={(e) =>
                    applyGradient({
                      ...gradient,
                      stops: gradient.stops.map((s, i) => (i === index ? { ...s, color: e.target.value } : s)),
                    })
                  }
                  className="h-7 w-7 shrink-0 cursor-pointer rounded border border-white/10 bg-transparent"
                />
                <input
                  value={stop.color}
                  onChange={(e) =>
                    applyGradient({
                      ...gradient,
                      stops: gradient.stops.map((s, i) => (i === index ? { ...s, color: e.target.value } : s)),
                    })
                  }
                  className="input h-7 min-w-0 flex-1 px-2 font-mono text-[10px]"
                />
                <input
                  type="number"
                  value={stop.position}
                  min={0}
                  max={100}
                  onChange={(e) =>
                    applyGradient({
                      ...gradient,
                      stops: gradient.stops.map((s, i) => (i === index ? { ...s, position: Number(e.target.value) || 0 } : s)),
                    })
                  }
                  className="input h-7 w-12 px-1 text-center font-mono text-[10px]"
                />
              </div>
            ))}
            <div className="flex items-center justify-between">
              <MiniButton onClick={() => applyGradient({ ...gradient, stops: [...gradient.stops, { color: '#ffffff', position: 100 }].slice(0, 4) })}>
                + Stop
              </MiniButton>
              {gradient.stops.length > 2 ? (
                <MiniButton onClick={() => applyGradient({ ...gradient, stops: gradient.stops.slice(0, -1) })}>
                  − Stop
                </MiniButton>
              ) : null}
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {GRADIENT_PRESETS.map((gp) => (
                <button
                  key={gp.label}
                  title={gp.label}
                  onClick={() => {
                    const parsed = parseGradientCss(gp.css);
                    if (parsed) {
                      setGradient(parsed);
                      write('background', gp.css);
                      resetStyleProps(['background-color'], target);
                    }
                  }}
                  className="h-6 w-8 rounded border border-white/15 transition hover:scale-110"
                  style={{ background: gp.css }}
                />
              ))}
            </div>
            <div
              className="h-7 rounded-md border border-white/10"
              style={{ background: buildGradientCss(gradient) }}
              title="Live gradient preview"
            />
          </div>
        )}
        <div className="grid grid-cols-2 gap-2">
          <StyleSelect label="Size" value={value('background-size')} placeholder={placeholder('background-size', 'auto')} options={BACKGROUND_SIZES} onChange={(v) => write('background-size', v)} resettable onReset={() => resetOne('background-size')} />
          <StyleSelect label="Repeat" value={value('background-repeat')} placeholder={placeholder('background-repeat', 'repeat')} options={BACKGROUND_REPEATS} onChange={(v) => write('background-repeat', v)} resettable onReset={() => resetOne('background-repeat')} />
        </div>
        <StyleInput label="Position" value={value('background-position')} placeholder="center" onChange={(v) => write('background-position', v)} resettable onReset={() => resetOne('background-position')} />
      </Section>

      <Section title="Borders & corners" action={groupAction('border')}>
        <StyleInput label="Border shorthand" value={value('border')} placeholder={placeholder('border', 'none')} onChange={(v) => write('border', v)} resettable onReset={() => resetOne('border')} />
        <div className="grid grid-cols-2 gap-2">
          <StyleSelect label="Border style" value={value('border-style')} placeholder="inherit" options={BORDER_STYLES.filter((b) => b.value)} onChange={(v) => write('border-style', v)} resettable onReset={() => resetOne('border-style')} />
          <StyleInput label="Border width" value={value('border-width')} placeholder="0" onChange={(v) => write('border-width', v)} resettable onReset={() => resetOne('border-width')} />
        </div>
        <ColorField label="Border color" value={value('border-color')} placeholder="inherit" onChange={(v) => write('border-color', v)} resettable onReset={() => resetOne('border-color')} />
        <StyleInput label="All corners" value={value('border-radius')} placeholder={placeholder('border-radius', '0')} onChange={(v) => write('border-radius', v)} resettable onReset={() => resetOne('border-radius')} />
        <div className="grid grid-cols-2 gap-2">
          {[
            ['top-left', 'Top left'],
            ['top-right', 'Top right'],
            ['bottom-left', 'Bottom left'],
            ['bottom-right', 'Bottom right'],
          ].map(([key, label]) => (
            <StyleInput
              key={key}
              label={label}
              value={value(`border-${key}-radius`)}
              placeholder="—"
              onChange={(v) => write(`border-${key}-radius`, v)}
              resettable
              onReset={() => resetOne(`border-${key}-radius`)}
            />
          ))}
        </div>
      </Section>

      <Section title="Effects & opacity" action={groupAction('shadow')}>
        <StyleInput label="Box shadow" value={value('box-shadow')} placeholder={placeholder('box-shadow', 'none')} onChange={(v) => write('box-shadow', v)} resettable onReset={() => resetOne('box-shadow')} />
        <div className="flex flex-wrap gap-1">
          {SHADOW_PRESETS.map((s) => (
            <MiniButton key={s.label} onClick={() => write('box-shadow', s.css)}>
              {s.label}
            </MiniButton>
          ))}
        </div>
        <StyleInput label="Opacity" value={value('opacity')} placeholder={placeholder('opacity', '1')} onChange={(v) => write('opacity', v)} resettable onReset={() => resetOne('opacity')} />
        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={Number(value('opacity') || effective.opacity || 1)}
          onChange={(e) => write('opacity', e.target.value)}
          className="w-full accent-[#7c5cff]"
          aria-label="Opacity slider"
        />
        <StyleInput label="Filter" value={value('filter')} placeholder="e.g. blur(4px)" onChange={(v) => write('filter', v)} resettable onReset={() => resetOne('filter')} />
        <StyleInput label="Backdrop filter" value={value('backdrop-filter')} placeholder="e.g. blur(12px)" onChange={(v) => write('backdrop-filter', v)} resettable onReset={() => resetOne('backdrop-filter')} />
        <StyleInput label="Transform" value={value('transform')} placeholder="none" onChange={(v) => write('transform', v)} resettable onReset={() => resetOne('transform')} />
      </Section>

      <Section title="Color palettes" action={<PaletteIcon size={11} className="text-[#6f6f88]" />}>
        <div className="flex items-center gap-1">
          {(['background', 'color'] as const).map((slot) => (
            <button
              key={slot}
              onClick={() => setSwatchTarget(slot)}
              className={cn(
                'h-7 flex-1 rounded-md border text-[10px] font-medium transition',
                swatchTarget === slot
                  ? 'border-accent/40 bg-accent/15 text-[#c8baff]'
                  : 'border-white/[0.08] text-[#77778f] hover:text-white'
              )}
            >
              Apply to {slot === 'background' ? 'background' : 'text'}
            </button>
          ))}
        </div>
        {COLOR_PALETTES.map((pal) => (
          <div key={pal.name} className="flex items-center gap-1.5">
            <span className="w-[72px] shrink-0 truncate text-[9.5px] text-[#7d7d96]" title={pal.name}>
              {pal.name}
            </span>
            <div className="flex flex-1 gap-1">
              {pal.colors.map((color) => (
                <button
                  key={color}
                  title={`Apply ${color}`}
                  onClick={() => {
                    if (swatchTarget === 'background') {
                      write('background', '');
                      write('background-color', color);
                      setGradientMode('solid');
                    } else write('color', color);
                  }}
                  className="h-5 flex-1 rounded border border-white/15 transition hover:scale-110"
                  style={{ background: color }}
                />
              ))}
            </div>
          </div>
        ))}
        {(current?.palettes ?? []).length ? (
          <div className="border-t border-white/[0.06] pt-2">
            <div className="mb-1.5 text-[9px] uppercase tracking-wider text-[#5f5f78]">Saved in project</div>
            {current!.palettes!.map((pal) => (
              <div key={pal.id} className="mb-1 flex items-center gap-1.5">
                <span className="w-[72px] shrink-0 truncate text-[9.5px] text-[#7d7d96]" title={pal.name}>
                  {pal.name}
                </span>
                <div className="flex flex-1 gap-1">
                  {pal.colors.map((color, i) => (
                    <button
                      key={`${pal.id}-${i}`}
                      title={`Apply ${color}`}
                      onClick={() => {
                        if (swatchTarget === 'background') {
                          write('background', '');
                          write('background-color', color);
                          setGradientMode('solid');
                        } else write('color', color);
                      }}
                      className="h-5 flex-1 rounded border border-white/15 transition hover:scale-110"
                      style={{ background: color }}
                    />
                  ))}
                </div>
                <IconAction icon={RotateCcw} label={`Delete palette ${pal.name}`} danger onClick={() => deletePalette(pal.id)} />
              </div>
            ))}
          </div>
        ) : null}
        <div className="flex items-center gap-1.5 pt-1">
          <input
            value={paletteName}
            onChange={(e) => setPaletteName(e.target.value)}
            placeholder="Palette name"
            className="input h-7 min-w-0 flex-1 px-2 text-[10.5px]"
          />
          <MiniButton onClick={saveCurrentPalette}>Save colors</MiniButton>
        </div>
      </Section>

      <Section title="Hover state">
        <p className="text-[10px] leading-relaxed text-[#5f5f78]">
          These rules apply while the visitor hovers this element.
        </p>
        <div className="grid grid-cols-2 gap-2">
          <ColorField label="Background" compact value={el.hover['background'] ?? ''} placeholder={el.style.background || 'transparent'} onChange={(v) => setStyle('background', v, 'hover')} />
          <ColorField label="Text" compact value={el.hover['color'] ?? ''} placeholder={el.style.color || '#fff'} onChange={(v) => setStyle('color', v, 'hover')} />
          <ColorField label="Border color" compact value={el.hover['border-color'] ?? ''} placeholder="inherit" onChange={(v) => setStyle('border-color', v, 'hover')} />
          <StyleInput label="Radius" value={el.hover['border-radius'] ?? ''} placeholder="inherit" onChange={(v) => setStyle('border-radius', v, 'hover')} />
          <StyleInput label="Transform" value={el.hover['transform'] ?? ''} placeholder="none" onChange={(v) => setStyle('transform', v, 'hover')} />
          <StyleInput label="Shadow" value={el.hover['box-shadow'] ?? ''} placeholder="none" onChange={(v) => setStyle('box-shadow', v, 'hover')} />
        </div>
        <div className="flex justify-end">
          <IconAction
            icon={RotateCcw}
            label="Reset hover styles"
            danger
            onClick={() => resetStyleProps(Object.keys(el.hover), 'hover')}
          />
        </div>
      </Section>
    </div>
  );
}


