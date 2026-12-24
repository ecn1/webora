import React, { useMemo } from 'react';
import { Play, RotateCcw, Sparkles } from 'lucide-react';
import { useStore } from '../store/useStore';
import type { AnimationPreset, AnimationSpec, AnimationTrigger, WebElement } from '../types';
import {
  ANIMATION_EASINGS,
  ANIMATION_PRESETS,
  ANIMATION_TRIGGERS,
  DEFAULT_ANIMATION,
  normalizeAnimation,
} from '../lib/animation';
import { Button, Toggle } from '../components/ui';
import { Field, Select } from '../components/ui';
import { NumberField, Section } from './inspectorControls';

export function replayCanvasAnimations() {
  if (typeof window !== 'undefined') window.dispatchEvent(new Event('webora:replay-animations'));
}

export function AnimationInspector({ el }: { el: WebElement }) {
  const setAnimation = useStore((s) => s.setAnimation);
  const toast = useStore((s) => s.toast);
  const spec = useMemo<AnimationSpec>(() => normalizeAnimation(el.animation) ?? DEFAULT_ANIMATION, [el.animation]);
  const active = !!normalizeAnimation(el.animation);

  const patch = (partial: Partial<AnimationSpec>) => {
    const next: AnimationSpec = { ...spec, ...partial };
    if (next.preset === 'none') setAnimation(null);
    else setAnimation(next);
  };

  const groups = useMemo(() => {
    const out: Record<string, typeof ANIMATION_PRESETS> = {};
    for (const preset of ANIMATION_PRESETS) {
      (out[preset.group] ??= []).push(preset);
    }
    return out;
  }, []);

  return (
    <div className="space-y-1 p-3">
      <Section title="Animation" defaultOpen action={<Sparkles size={11} className="text-accent-soft" />}>
        <div className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-2">
          <span className="text-[11.5px] text-[#b9b9ce]">Enable animation</span>
          <Toggle
            checked={active}
            onChange={(enabled) =>
              enabled
                ? setAnimation({ ...spec, preset: spec.preset === 'none' ? 'fade-up' : spec.preset })
                : setAnimation(null)
            }
          />
        </div>

        {active ? (
          <>
            <Field label="Trigger">
              <Select
                value={spec.trigger}
                onChange={(e) => patch({ trigger: e.target.value as AnimationTrigger })}
                className="h-8 py-0 text-[11.5px]"
              >
                {ANIMATION_TRIGGERS.filter((t) => t.value !== 'none').map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </Select>
            </Field>

            <Field label="Preset">
              <Select
                value={spec.preset}
                onChange={(e) => patch({ preset: e.target.value as AnimationPreset })}
                className="h-8 py-0 text-[11.5px]"
              >
                {Object.entries(groups).map(([group, presets]) => (
                  <optgroup key={group} label={group}>
                    {presets.filter((p) => p.id !== 'none').map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.label}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </Select>
            </Field>

            <div className="grid grid-cols-2 gap-2">
              <NumberField
                label="Duration"
                suffix="ms"
                value={String(spec.duration)}
                min={100}
                step={50}
                onChange={(v) => patch({ duration: Math.max(100, Math.min(5000, Number(v) || 600)) })}
              />
              <NumberField
                label="Delay"
                suffix="ms"
                value={String(spec.delay)}
                min={0}
                step={50}
                onChange={(v) => patch({ delay: Math.max(0, Math.min(5000, Number(v) || 0)) })}
              />
            </div>

            <Field label="Easing">
              <Select
                value={spec.easing}
                onChange={(e) => patch({ easing: e.target.value })}
                className="h-8 py-0 text-[11.5px]"
              >
                {ANIMATION_EASINGS.map((ease) => (
                  <option key={ease.value} value={ease.value}>
                    {ease.label}
                  </option>
                ))}
              </Select>
            </Field>

            <div className="grid grid-cols-2 gap-2">
              <Field label="Direction">
                <Select
                  value={spec.direction}
                  onChange={(e) => patch({ direction: e.target.value as AnimationSpec['direction'] })}
                  className="h-8 py-0 text-[11.5px]"
                >
                  <option value="normal">Normal</option>
                  <option value="reverse">Reverse</option>
                  <option value="alternate">Alternate</option>
                </Select>
              </Field>
              <Field label="Repeat">
                <Select
                  value={spec.iteration}
                  onChange={(e) => patch({ iteration: e.target.value as AnimationSpec['iteration'] })}
                  className="h-8 py-0 text-[11.5px]"
                >
                  <option value="once">Once</option>
                  <option value="infinite">Infinite</option>
                </Select>
              </Field>
            </div>

            <NumberField
              label="Travel distance"
              suffix="px"
              value={String(spec.distance)}
              min={0}
              step={4}
              onChange={(v) => patch({ distance: Math.max(0, Math.min(200, Number(v) || 0)) })}
            />
            <p className="text-[10px] leading-relaxed text-[#5f5f78]">
              Distance controls slide and fade presets. Scroll animations play once when the element enters view.
            </p>
            <div className="flex gap-1.5 pt-1">
              <Button
                variant="secondary"
                size="sm"
                icon={Play}
                className="flex-1"
                onClick={() => {
                  replayCanvasAnimations();
                  toast('Replaying canvas animations', 'info');
                }}
              >
                Preview
              </Button>
              <Button variant="ghost" size="sm" icon={RotateCcw} onClick={() => setAnimation(null)}>
                Clear
              </Button>
            </div>
          </>
        ) : (
          <div className="space-y-2 rounded-lg border border-dashed border-white/[0.09] px-3 py-4 text-center">
            <Sparkles size={16} className="mx-auto text-[#5f5f78]" />
            <p className="text-[10.5px] leading-relaxed text-[#7d7d96]">
              Add entrance, hover or scroll-triggered motion. Exported sites respect reduced-motion preferences.
            </p>
          </div>
        )}
      </Section>
    </div>
  );
}
