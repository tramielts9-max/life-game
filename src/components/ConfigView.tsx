import React, { useState } from 'react';
import {
  Cloud,
  Download,
  Upload,
  RotateCcw,
  Save,
  Copy,
  Check,
  Database,
} from 'lucide-react';
import { useGameStore } from '../store/useGameStore';

const SUPABASE_SQL_SCHEMA = `-- Chay 1 lan trong Supabase SQL Editor de bat Public Leaderboard & Cloud Sync (Phase 2)
create table if not exists public.ascend_profiles (
  id uuid primary key default gen_random_uuid(),
  handle text unique not null,
  display_name text not null,
  main_discipline text not null,
  current_tier int not null default 1,
  earned_revenue_vnd bigint not null default 0,
  hourly_rate_vnd bigint not null default 0,
  season_score int not null default 0,
  arena_rank text not null default 'Bronze',
  state_json jsonb,
  updated_at timestamptz not null default now()
);

alter table public.ascend_profiles enable row level security;

create policy "Public leaderboard read"
  on public.ascend_profiles for select using (true);

create policy "Upsert own profile"
  on public.ascend_profiles for all using (true) with check (true);`;

export const ConfigView: React.FC = () => {
  const store = useGameStore();
  const [name, setName] = useState(store.displayName);
  const [disc, setDisc] = useState(store.mainDiscipline);
  const [cap, setCap] = useState(store.optimalDailyTeachingCap);

  const [p1on1, setP1on1] = useState(store.pricing.core1on1Vnd);
  const [pGroup, setPGroup] = useState(store.pricing.group2to4Vnd);
  const [pHybrid, setPHybrid] = useState(store.pricing.hybrid4wVnd);
  const [pAnchor, setPAnchor] = useState(store.pricing.anchorVipOfflineVnd);

  const [sbUrl, setSbUrl] = useState(store.cloudConfig.supabaseUrl);
  const [sbKey, setSbKey] = useState(store.cloudConfig.supabaseAnonKey);
  const [handle, setHandle] = useState(store.cloudConfig.publicHandle);

  const [importText, setImportText] = useState('');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [copiedSql, setCopiedSql] = useState(false);

  const notify = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(null), 3000);
  };

  const handleExport = () => {
    const raw = localStorage.getItem('ascend-os-tram-ielts-v1');
    if (!raw) return;
    const blob = new Blob([raw], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ascend-os-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Đã xuất file backup JSON thành công!');
  };

  const handleImport = () => {
    try {
      const parsed = JSON.parse(importText);
      const statePayload = parsed.state ? parsed.state : parsed;
      const ok = store.importStateJson(JSON.stringify(statePayload));
      if (ok) {
        notify('Khôi phục dữ liệu thành công!');
        setImportText('');
      } else {
        notify('File JSON không đúng định dạng Ascend OS.');
      }
    } catch {
      notify('Lỗi cú pháp JSON — kiểm tra lại nội dung dán vào.');
    }
  };

  return (
    <div className="space-y-6">
      {statusMsg && (
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-3 text-sm font-semibold text-emerald-200">
          {statusMsg}
        </div>
      )}

      {/* PROFILE & PRICING */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-[#111520] p-5 space-y-4">
          <h2 className="text-base font-bold text-white">Hồ Sơ Nhân Vật & Tải Khiếu</h2>
          <div className="space-y-3">
            <div>
              <label className="text-xs text-slate-400">Tên hiển thị</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-[#0b0f18] px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400">Lưu phái chính (Main Track)</label>
              <input
                value={disc}
                onChange={(e) => setDisc(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-[#0b0f18] px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400">
                Trần Tải Khiếu tối ưu (số ca dạy/ngày chống burnout)
              </label>
              <input
                type="number"
                min={1}
                max={8}
                value={cap}
                onChange={(e) => setCap(Number(e.target.value))}
                className="mt-1 w-28 rounded-lg border border-slate-700 bg-[#0b0f18] px-3 py-2 font-mono text-sm text-white"
              />
            </div>
            <button
              onClick={() => {
                store.updateProfile({
                  displayName: name,
                  mainDiscipline: disc,
                  optimalDailyTeachingCap: cap,
                });
                notify('Đã lưu hồ sơ nhân vật!');
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-cyan-400"
            >
              <Save className="h-4 w-4" /> Lưu Hồ Sơ
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#111520] p-5 space-y-4">
          <h2 className="text-base font-bold text-white">Bảng Giá Gốc Trạm IELTS (VNĐ)</h2>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-400">1-1 Online / ca (2h)</label>
              <input
                type="number"
                value={p1on1}
                onChange={(e) => setP1on1(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-[#0b0f18] px-3 py-2 font-mono text-xs text-white"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400">Nhóm 2–4 / ca (2h)</label>
              <input
                type="number"
                value={pGroup}
                onChange={(e) => setPGroup(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-[#0b0f18] px-3 py-2 font-mono text-xs text-white"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400">Hybrid LMS / 4 tuần</label>
              <input
                type="number"
                value={pHybrid}
                onChange={(e) => setPHybrid(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-[#0b0f18] px-3 py-2 font-mono text-xs text-white"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400">VIP Offline Anchor / ca</label>
              <input
                type="number"
                value={pAnchor}
                onChange={(e) => setPAnchor(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-[#0b0f18] px-3 py-2 font-mono text-xs text-white"
              />
            </div>
          </div>
          <button
            onClick={() => {
              store.updatePricing({
                core1on1Vnd: p1on1,
                group2to4Vnd: pGroup,
                hybrid4wVnd: pHybrid,
                anchorVipOfflineVnd: pAnchor,
              });
              notify('Đã cập nhật bảng giá chuẩn toàn hệ thống!');
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400"
          >
            <Save className="h-4 w-4" /> Cập Nhật Bảng Giá
          </button>
        </div>
      </div>

      {/* BACKUP & RESTORE */}
      <div className="rounded-2xl border border-slate-800 bg-[#111520] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Database className="h-5 w-5 text-cyan-400" />
            <h2 className="text-base font-bold text-white">
              Local-First Storage · Sao Lưu & Khôi Phục JSON
            </h2>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/40 bg-cyan-500/15 px-3.5 py-2 text-xs font-bold text-cyan-200 hover:bg-cyan-500/25"
            >
              <Download className="h-4 w-4" /> Export Backup JSON
            </button>
            <button
              onClick={() => {
                if (window.confirm('Đặt lại toàn bộ về Preset Trạm IELTS ban đầu?')) {
                  store.resetToPreset();
                  notify('Đã reset về Preset Trạm IELTS mặc định.');
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2 text-xs font-bold text-rose-300 hover:bg-rose-500/20"
            >
              <RotateCcw className="h-4 w-4" /> Reset Preset
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <textarea
            rows={3}
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            placeholder="Dán nội dung file backup JSON vào đây để đồng bộ sang máy tính / điện thoại khác..."
            className="w-full rounded-xl border border-slate-700 bg-[#0b0f18] p-3 font-mono text-xs text-slate-200"
          />
          <button
            onClick={handleImport}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-bold text-white hover:bg-slate-700"
          >
            <Upload className="h-4 w-4" /> Import JSON
          </button>
        </div>
      </div>

      {/* PHASE 2 CLOUD SYNC (SUPABASE READY) */}
      <div className="rounded-2xl border border-violet-500/30 bg-[#111520] p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Cloud className="h-5 w-5 text-violet-400" />
          <h2 className="text-base font-bold text-white">
            Kết Nối Cloud Sync & Public Leaderboard (Supabase Free Tier)
          </h2>
        </div>
        <p className="text-xs text-slate-400">
          App hiện chạy mượt 100% Local-First trên GitHub Pages. Khi nào muốn đồng bộ tự động giữa
          PC & điện thoại và mở Public Leaderboard cho nhiều người chơi thật, chỉ cần tạo 1 project
          miễn phí trên <strong>supabase.com</strong>, chạy đoạn SQL bên dưới và dán URL + Anon Key
          vào đây.
        </p>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <input
            value={sbUrl}
            onChange={(e) => setSbUrl(e.target.value)}
            placeholder="https://xxxx.supabase.co"
            className="rounded-lg border border-slate-700 bg-[#0b0f18] px-3 py-2 font-mono text-xs text-white"
          />
          <input
            value={sbKey}
            onChange={(e) => setSbKey(e.target.value)}
            placeholder="Supabase Anon Public Key"
            className="rounded-lg border border-slate-700 bg-[#0b0f18] px-3 py-2 font-mono text-xs text-white"
          />
          <div className="flex gap-2">
            <input
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              placeholder="Public Handle"
              className="flex-1 rounded-lg border border-slate-700 bg-[#0b0f18] px-3 py-2 font-mono text-xs text-white"
            />
            <button
              onClick={() => {
                store.updateCloudConfig({
                  provider: sbUrl && sbKey ? 'supabase' : 'none',
                  supabaseUrl: sbUrl,
                  supabaseAnonKey: sbKey,
                  publicHandle: handle,
                });
                notify('Đã lưu cấu hình Supabase!');
              }}
              className="rounded-lg bg-violet-500 px-3.5 py-2 text-xs font-bold text-white hover:bg-violet-400"
            >
              Lưu
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#090b10] p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[11px] text-slate-400">SQL Schema (Supabase)</span>
            <button
              onClick={() => {
                navigator.clipboard.writeText(SUPABASE_SQL_SCHEMA);
                setCopiedSql(true);
                setTimeout(() => setCopiedSql(false), 1800);
              }}
              className="inline-flex items-center gap-1 rounded bg-slate-800 px-2 py-1 text-[11px] text-cyan-300"
            >
              {copiedSql ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
              {copiedSql ? 'Copied' : 'Copy SQL'}
            </button>
          </div>
          <pre className="overflow-x-auto font-mono text-[11px] text-slate-300">
            {SUPABASE_SQL_SCHEMA}
          </pre>
        </div>
      </div>
    </div>
  );
};
