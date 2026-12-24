import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Folder,
  ImagePlus,
  Images,
  RefreshCw,
  Search,
  Trash2,
  Type,
  Upload,
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { bridge } from '../lib/bridge';
import { CONTAINER_TYPES, createElement, findElement } from '../lib/docEngine';
import { countAssetReferences } from '../lib/assets';
import { customFontFaceCss, fontFamilyForAsset, isFontAsset } from '../lib/styling';
import { cn } from '../lib/utils';
import { Button } from '../components/ui';

function formatBytes(bytes: number): string {
  if (!bytes) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / Math.pow(1024, i)).toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
}

export function EditorAssetsPanel() {
  const current = useStore((s) => s.current);
  const pageId = useStore((s) => s.selectedPageId);
  const selectedId = useStore((s) => s.selectedId);
  const addAssets = useStore((s) => s.addAssets);
  const removeAsset = useStore((s) => s.removeAsset);
  const replaceAsset = useStore((s) => s.replaceAsset);
  const addElementObject = useStore((s) => s.addElementObject);
  const setStyle = useStore((s) => s.setStyle);
  const setView = useStore((s) => s.setView);
  const toast = useStore((s) => s.toast);

  const [busy, setBusy] = useState(false);
  const [filter, setFilter] = useState<'all' | 'images' | 'fonts' | 'other'>('all');
  const [search, setSearch] = useState('');
  const [folder, setFolder] = useState('all');

  const assets = current?.assets ?? [];
  const images = useMemo(() => assets.filter((asset) => asset.type.startsWith('image/')), [assets]);
  const folders = useMemo(
    () => Array.from(new Set(assets.map((a) => a.folder).filter((f): f is string => !!f))).sort(),
    [assets]
  );
  const shown = useMemo(() => {
    const q = search.trim().toLowerCase();
    return assets.filter((a) => {
      if (q && !`${a.name} ${a.folder ?? ''}`.toLowerCase().includes(q)) return false;
      if (folder !== 'all' && a.folder !== folder) return false;
      if (filter === 'images') return a.type.startsWith('image/');
      if (filter === 'fonts') return isFontAsset(a);
      if (filter === 'other') return !a.type.startsWith('image/') && !isFontAsset(a);
      return true;
    });
  }, [assets, filter, search, folder]);

  const pick = async () => {
    setBusy(true);
    try {
      const picked = await bridge.pickAssets();
      if (picked.length) await addAssets(picked);
    } catch {
      toast('Could not import those files', 'error');
    } finally {
      setBusy(false);
    }
  };

  const replace = async (id: string) => {
    if (!current) return;
    setBusy(true);
    try {
      const picked = await bridge.pickAssets();
      if (picked[0]) replaceAsset(current.id, id, picked[0]);
    } catch {
      toast('Could not read the replacement file', 'error');
    } finally {
      setBusy(false);
    }
  };

  const insertImage = (dataUrl: string, name: string) => {
    const page = current?.pages.find((p) => p.id === pageId);
    let parentId: string | null = null;
    if (page && selectedId) {
      const found = findElement(page.elements, selectedId);
      if (found && CONTAINER_TYPES.includes(found.el.type)) parentId = selectedId;
    }
    addElementObject(
      createElement('image', {
        name: name.replace(/\.[a-z0-9]+$/i, ''),
        props: { src: dataUrl, alt: name },
        style: {
          width: '100%',
          'max-width': '100%',
          'border-radius': '12px',
          display: 'block',
          height: 'auto',
        },
      }),
      parentId
    );
    toast('Image placed on the canvas', 'success');
  };

  const applyFont = (name: string) => {
    if (!selectedId) {
      toast('Select an element on the canvas first', 'info');
      return;
    }
    setStyle('font-family', fontFamilyForAsset({ name }), 'desktop');
    toast(`Applied font “${name.replace(/\.[a-z0-9]+$/i, '')}”`, 'success');
  };

  const fonts = assets.filter(isFontAsset);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <style>{customFontFaceCss(fonts)}</style>
      <div className="border-b border-white/[0.06] px-3 py-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5f5f78]">Assets</span>
          <button
            onClick={pick}
            disabled={busy}
            className="flex h-6 items-center gap-1 rounded-md border border-white/10 px-1.5 text-[10px] font-medium text-[#a4a4bb] transition hover:border-accent/40 hover:text-white disabled:opacity-50"
          >
            <Upload size={11} /> Import
          </button>
        </div>
        <div className="relative mt-2">
          <Search size={11} className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-[#5b5b73]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search assets…"
            className="input h-7 w-full py-0 pl-6 text-[10.5px]"
          />
        </div>
        <div className="mt-2 flex items-center gap-1 rounded-lg border border-white/10 bg-ink-900/70 p-0.5">
          {(
            [
              ['all', 'All', assets.length],
              ['images', 'Images', images.length],
              ['fonts', 'Fonts', fonts.length],
              ['other', 'Other', assets.length - images.length - fonts.length],
            ] as const
          ).map(([id, label, count]) => (
            <button
              key={id}
              onClick={() => setFilter(id)}
              className={cn(
                'flex flex-1 items-center justify-center gap-1 rounded-md px-1.5 py-1 text-[9.5px] font-medium transition',
                filter === id ? 'bg-white/[0.08] text-white' : 'text-[#7d7d96] hover:text-white'
              )}
            >
              {label}
              <span className="font-mono text-[8px] text-[#55556c]">{count}</span>
            </button>
          ))}
        </div>
        {folders.length ? (
          <div className="mt-2 flex items-center gap-1 overflow-x-auto pb-0.5">
            <Folder size={10} className="shrink-0 text-[#5f5f78]" />
            {['all', ...folders].map((f) => (
              <button
                key={f}
                onClick={() => setFolder(f)}
                className={cn(
                  'shrink-0 rounded px-1.5 py-0.5 text-[9px] transition',
                  folder === f ? 'bg-accent/15 text-[#c8baff]' : 'text-[#6f6f88] hover:text-white'
                )}
              >
                {f === 'all' ? 'All folders' : f}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-2.5">
        {shown.length === 0 ? (
          <div className="flex flex-col items-center px-3 py-10 text-center">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#6f6f8b]">
              <Images size={17} />
            </span>
            <div className="mt-3 text-[11px] font-medium text-[#b0b0c6]">
              {assets.length === 0 ? 'No assets yet' : 'Nothing matches'}
            </div>
            <p className="mt-1 text-[10px] leading-relaxed text-[#5c5c74]">
              Import images, video or fonts. They embed inside this project and export with the site.
            </p>
            <Button variant="secondary" size="sm" icon={Upload} onClick={pick} loading={busy} className="mt-3">
              Import files
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            {shown.map((asset) => {
              const isImage = asset.type.startsWith('image/');
              const isFont = isFontAsset(asset);
              const refs = current ? countAssetReferences(current, asset.dataUrl) : 0;
              return (
                <div
                  key={asset.id}
                  className="group overflow-hidden rounded-lg border border-white/[0.07] bg-white/[0.025] transition hover:border-accent/30"
                >
                  <div className="checker relative flex h-[68px] items-center justify-center overflow-hidden">
                    {isImage ? (
                      <img
                        src={asset.dataUrl}
                        alt={asset.name}
                        className="h-full w-full object-cover"
                        draggable={false}
                      />
                    ) : isFont ? (
                      <div className="flex flex-col items-center gap-0.5 text-[#c9c9dc]">
                        <Type size={14} className="text-[#9b8ce0]" />
                        <span className="text-[14px] leading-none" style={{ fontFamily: fontFamilyForAsset(asset) }}>
                          Aa 123
                        </span>
                      </div>
                    ) : (
                      <span className="px-1 text-center text-[8.5px] uppercase tracking-wider text-[#7c7c98]">
                        {asset.type.split('/')[0] || 'file'}
                      </span>
                    )}
                    {asset.folder ? (
                      <span className="absolute left-1 top-1 flex max-w-[80%] items-center gap-0.5 truncate rounded bg-black/60 px-1 py-0.5 text-[7.5px] text-white/70">
                        <Folder size={7} /> {asset.folder}
                      </span>
                    ) : null}
                    <div className="absolute inset-0 flex items-center justify-center gap-1 bg-black/60 opacity-0 transition group-hover:opacity-100">
                      {isImage ? (
                        <button
                          onClick={() => insertImage(asset.dataUrl, asset.name)}
                          title="Insert into page"
                          className="flex h-6 items-center gap-1 rounded bg-white px-1.5 text-[9px] font-semibold text-[#12121c] hover:bg-[#ddd]"
                        >
                          <ImagePlus size={10} /> Insert
                        </button>
                      ) : null}
                      {isFont ? (
                        <button
                          onClick={() => applyFont(asset.name)}
                          title="Apply font to selected element"
                          className="flex h-6 items-center gap-1 rounded bg-white px-1.5 text-[9px] font-semibold text-[#12121c] hover:bg-[#ddd]"
                        >
                          <Type size={10} /> Apply
                        </button>
                      ) : null}
                      <button
                        onClick={() => void replace(asset.id)}
                        disabled={busy}
                        title="Replace file"
                        className="flex h-6 w-6 items-center justify-center rounded bg-black/60 text-[#b9b9ce] hover:bg-white/20"
                      >
                        <RefreshCw size={10} />
                      </button>
                      <button
                        onClick={() => {
                          if (refs > 0 && !window.confirm(`Used ${refs} time${refs === 1 ? '' : 's'}. Delete anyway?`)) return;
                          removeAsset(asset.id);
                        }}
                        title="Delete asset"
                        className="flex h-6 w-6 items-center justify-center rounded bg-black/60 text-red-300 hover:bg-red-500/30"
                      >
                        <Trash2 size={10} />
                      </button>
                    </div>
                  </div>
                  <div className="px-1.5 py-1">
                    <div className="truncate text-[9.5px] font-medium text-[#c2c2d6]" title={asset.name}>
                      {asset.name}
                    </div>
                    <div className="flex items-center justify-between text-[8.5px] text-[#515168]">
                      <span>{formatBytes(asset.size)}</span>
                      {refs > 0 ? <span className="text-[#b9a9ea]">{refs} in use</span> : null}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <button
        onClick={() => setView('assets')}
        className="flex items-center justify-between border-t border-white/[0.06] px-3 py-2.5 text-[10px] font-medium text-[#7d7d96] transition hover:text-white"
      >
        Open full asset library
        <ArrowUpRight size={11} />
      </button>
    </div>
  );
}
