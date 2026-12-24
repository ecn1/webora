import React, { useEffect, useMemo, useState } from 'react';
import { Monitor, Plus, Smartphone, Sparkles, Tablet } from 'lucide-react';
import { TEMPLATES } from '../lib/templates';
import { generatePageHtml } from '../lib/codegen';
import { useStore } from '../store/useStore';
import { cn } from '../lib/utils';
import { Button, Modal } from './ui';

const PREVIEW_DEVICES = [
  { id: 'desktop', label: 'Desktop', width: '100%', icon: Monitor },
  { id: 'tablet', label: 'Tablet', width: '834px', icon: Tablet },
  { id: 'mobile', label: 'Mobile', width: '390px', icon: Smartphone },
] as const;

export function TemplatePreviewModal({
  templateId,
  onClose,
}: {
  templateId: string | null;
  onClose: () => void;
}) {
  const createFromTemplate = useStore((s) => s.createFromTemplate);
  const applyTemplateToCurrent = useStore((s) => s.applyTemplateToCurrent);
  const currentProject = useStore((s) => s.current);
  const template = useMemo(() => TEMPLATES.find((t) => t.id === templateId), [templateId]);
  const project = useMemo(() => (template ? template.build() : null), [template]);
  const [device, setDevice] = useState<(typeof PREVIEW_DEVICES)[number]['id']>('desktop');
  const [pageIndex, setPageIndex] = useState(0);
  const [keepCustom, setKeepCustom] = useState(true);

  useEffect(() => {
    setPageIndex(0);
    setDevice('desktop');
  }, [templateId]);

  const page = project?.pages[pageIndex] ?? project?.pages[0];
  const html = useMemo(
    () => (project && page ? generatePageHtml(project, page, { inline: true }) : ''),
    [project, page]
  );

  if (!template || !project || !page) return null;

  const activeDevice = PREVIEW_DEVICES.find((d) => d.id === device)!;

  return (
    <Modal
      open={!!templateId}
      onClose={onClose}
      title={template.name}
      subtitle={`${template.category} · ${project.pages.length} page${project.pages.length === 1 ? '' : 's'} · responsive & animated · fully editable`}
      width="max-w-5xl"
      bodyClassName="p-0"
      footer={
        <div className="flex w-full flex-wrap items-center justify-between gap-3">
          <span className="max-w-[360px] truncate text-[11.5px] text-[#6f6f88]">{template.description}</span>
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="ghost" onClick={onClose}>
              Close
            </Button>
            {currentProject ? (
              <Button
                variant="secondary"
                icon={Sparkles}
                onClick={() => {
                  applyTemplateToCurrent(template.id, {
                    keepAssets: keepCustom,
                    keepCustomCode: keepCustom,
                    keepSettings: keepCustom,
                  });
                  onClose();
                }}
              >
                Apply to current project
              </Button>
            ) : null}
            <Button
              variant="primary"
              icon={Plus}
              onClick={() => {
                createFromTemplate(template.id);
                onClose();
              }}
            >
              New project
            </Button>
          </div>
        </div>
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] bg-ink-900/60 px-5 py-2.5">
        <div className="flex items-center gap-1">
          {PREVIEW_DEVICES.map((d) => (
            <button
              key={d.id}
              onClick={() => setDevice(d.id)}
              className={cn(
                'flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[10.5px] font-medium transition',
                device === d.id
                  ? 'bg-accent/15 text-[#c8baff]'
                  : 'text-[#77778f] hover:bg-white/[0.05] hover:text-white'
              )}
            >
              <d.icon size={12} /> {d.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {project.pages.length > 1 ? (
            <select
              value={pageIndex}
              onChange={(e) => setPageIndex(Number(e.target.value))}
              aria-label="Preview page"
              className="select h-7 py-0 text-[10.5px]"
            >
              {project.pages.map((p, index) => (
                <option key={p.id} value={index}>
                  {p.name} ({p.path})
                </option>
              ))}
            </select>
          ) : null}
          {currentProject ? (
            <label className="flex cursor-pointer items-center gap-1.5 text-[10.5px] text-[#7d7d96]">
              <input
                type="checkbox"
                checked={keepCustom}
                onChange={(e) => setKeepCustom(e.target.checked)}
                className="accent-[#7c5cff]"
              />
              Keep my assets & custom code
            </label>
          ) : null}
        </div>
      </div>
      <div className="checker flex justify-center p-4">
        <div
          className="overflow-hidden rounded-xl border border-white/10 bg-[#07070c] shadow-2xl transition-[width] duration-300"
          style={{ width: activeDevice.width, maxWidth: '100%' }}
        >
          <div className="flex h-8 items-center gap-1.5 border-b border-white/[0.06] bg-[#0d0d16] px-3">
            <span className="h-2 w-2 rounded-full bg-[#ff5f57]/70" />
            <span className="h-2 w-2 rounded-full bg-[#febc2e]/70" />
            <span className="h-2 w-2 rounded-full bg-[#28c840]/70" />
            <span className="ml-3 truncate rounded bg-white/[0.04] px-2 py-0.5 text-[9.5px] text-[#6d6d86]">
              {activeDevice.label.toLowerCase()} · {page.path}
            </span>
          </div>
          <iframe
            key={`${template.id}-${page.id}-${device}`}
            title={`${template.name} template preview`}
            srcDoc={html}
            sandbox="allow-scripts allow-forms"
            className="h-[520px] w-full border-0 bg-[#0a0a12]"
          />
        </div>
      </div>
    </Modal>
  );
}
