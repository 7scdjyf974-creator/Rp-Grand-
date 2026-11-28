import { FormEvent, useEffect, useState } from 'react';
import { CalendarPlus, CalendarX2, Plus, Trash2 } from 'lucide-react';
import { DEFAULT_PROGRAMS, ProgramCategory, ProgramItem } from '../data/rpData';

interface ProgramCalendarSectionProps {
  onNotify: (message: string, type?: 'success' | 'info') => void;
}

const STORAGE_KEY = 'rp_grand_programs_v1';
const FILTER_OPTIONS: Array<'Tümü' | ProgramCategory> = [
  'Tümü',
  'Belediye',
  'FBI',
  'Polis',
  'Hastane',
  'Genel'
];

function getDefaultDateTime(): string {
  const now = new Date();
  now.setHours(now.getHours() + 2, 0, 0, 0);
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
}

function formatTurkishDateTime(dtStr: string): string {
  if (!dtStr) return 'Tarih Belirtilmedi';
  const dateObj = new Date(dtStr);
  if (Number.isNaN(dateObj.getTime())) return dtStr;
  return dateObj.toLocaleString('tr-TR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function getOrgTextColor(org: ProgramCategory): string {
  switch (org) {
    case 'Belediye':
      return 'text-amber-400';
    case 'FBI':
      return 'text-indigo-300';
    case 'Polis':
      return 'text-sky-300';
    case 'Hastane':
      return 'text-rose-300';
    default:
      return 'text-emerald-300';
  }
}

export function ProgramCalendarSection({ onNotify }: ProgramCalendarSectionProps) {
  const [programs, setPrograms] = useState<ProgramItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Fallback to default programs
    }
    return DEFAULT_PROGRAMS;
  });

  const [activeFilter, setActiveFilter] = useState<'Tümü' | ProgramCategory>('Tümü');
  const [title, setTitle] = useState('');
  const [org, setOrg] = useState<ProgramCategory>('Belediye');
  const [datetime, setDatetime] = useState(getDefaultDateTime);
  const [desc, setDesc] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(programs));
    } catch {
      // Ignore storage quota errors
    }
  }, [programs]);

  const filteredPrograms =
    activeFilter === 'Tümü'
      ? programs
      : programs.filter((item) => item.org === activeFilter);

  const handleAddProgram = (e: FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const cleanDesc = desc.trim();
    if (!cleanTitle || !datetime || !cleanDesc) return;

    const newProgram: ProgramItem = {
      id: Date.now(),
      title: cleanTitle,
      org,
      datetime,
      desc: cleanDesc
    };

    setPrograms((prev) => [newProgram, ...prev]);
    setTitle('');
    setDesc('');
    setDatetime(getDefaultDateTime());
    onNotify(`"${cleanTitle}" (${org}) program takvimine eklendi!`, 'success');
  };

  const handleDeleteProgram = (id: number) => {
    setPrograms((prev) => prev.filter((item) => item.id !== id));
    onNotify('Program takvimden kaldırıldı.', 'info');
  };

  return (
    <section id="program-ekleme" className="py-20 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-2 mb-10">
          <p className="text-sm font-medium text-amber-400">Organizasyon & Etkinlik Planlayıcı</p>
          <h2
            className="font-display font-bold text-3xl sm:text-5xl text-white"
            style={{ textWrap: 'balance' }}
          >
            Program Ekleme ve Takvim
          </h2>
          <p className="text-sm sm:text-base text-zinc-400">
            Belediye duyuruları, FBI operasyonları, Polis devriyeleri veya Hastane seminerleri için yeni program oluştur ve canlı takvimde yayınla.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Add Program Form */}
          <div className="lg:col-span-5 rounded-2xl bg-[#11131C] border border-white/10 p-6 sm:p-8">
            <div className="flex items-center gap-3 pb-5 mb-5 border-b border-white/10">
              <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center shrink-0">
                <CalendarPlus className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display font-bold text-2xl text-white">Yeni Program Ekle</h3>
                <p className="text-xs text-zinc-400">Tüm sunucu takvimine anında yansır</p>
              </div>
            </div>

            <form onSubmit={handleAddProgram} className="space-y-4">
              <div>
                <label htmlFor="prog-title" className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Program Başlığı
                </label>
                <input
                  id="prog-title"
                  type="text"
                  required
                  maxLength={60}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Örn: Haftalık Emniyet Genel Devriyesi"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#090A0F] border border-white/15 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="prog-org" className="block text-xs font-semibold text-zinc-300 mb-1.5">
                    Organizasyon Seçimi
                  </label>
                  <select
                    id="prog-org"
                    value={org}
                    onChange={(e) => setOrg(e.target.value as ProgramCategory)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#090A0F] border border-white/15 text-white text-sm focus:outline-none focus:border-amber-400"
                  >
                    <option value="Belediye">Belediye</option>
                    <option value="FBI">FBI</option>
                    <option value="Polis">Polis</option>
                    <option value="Hastane">Hastane</option>
                    <option value="Genel">Genel Sunucu</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="prog-datetime" className="block text-xs font-semibold text-zinc-300 mb-1.5">
                    Tarih & Saat
                  </label>
                  <input
                    id="prog-datetime"
                    type="datetime-local"
                    required
                    value={datetime}
                    onChange={(e) => setDatetime(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#090A0F] border border-white/15 text-white text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="prog-desc" className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Program Açıklaması & Konum
                </label>
                <textarea
                  id="prog-desc"
                  rows={3}
                  required
                  maxLength={220}
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  placeholder="Toplanma noktası, katılım şartları ve program akışını yazın..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#090A0F] border border-white/15 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-amber-400 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl font-bold text-sm bg-amber-500 hover:bg-amber-400 text-zinc-950 flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Programı Listeye Ekle</span>
              </button>
            </form>
          </div>

          {/* Right Column: Filterable Live Program List */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Program filtresi">
                {FILTER_OPTIONS.map((category) => {
                  const isActive = activeFilter === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveFilter(category)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-amber-500 text-zinc-950 font-bold'
                          : 'bg-white/5 text-zinc-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <span className="text-xs font-medium text-zinc-400 tabular-nums">
                {filteredPrograms.length} Program
              </span>
            </div>

            {filteredPrograms.length === 0 ? (
              <div className="rounded-2xl bg-[#11131C] border border-white/10 p-10 text-center space-y-2">
                <CalendarX2 className="w-8 h-8 text-zinc-500 mx-auto" aria-hidden="true" />
                <div className="text-base font-semibold text-zinc-200">
                  Bu kategoride henüz planlanmış program bulunmuyor.
                </div>
                <p className="text-xs text-zinc-400">
                  Sol taraftaki formu kullanarak hemen yeni bir program ekleyebilirsiniz.
                </p>
              </div>
            ) : (
              <div className="space-y-3.5">
                {filteredPrograms.map((prog) => (
                  <article
                    key={prog.id}
                    className="rounded-2xl bg-[#11131C] border border-white/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-white/20 transition-colors"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                        <span className={`font-bold ${getOrgTextColor(prog.org)}`}>{prog.org}</span>
                        <span aria-hidden="true">·</span>
                        <time dateTime={prog.datetime} className="tabular-nums">
                          {formatTurkishDateTime(prog.datetime)}
                        </time>
                      </div>
                      <h4 className="font-display font-bold text-xl text-white">{prog.title}</h4>
                      <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{prog.desc}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDeleteProgram(prog.id)}
                      title="Programı Sil"
                      className="self-end sm:self-center px-3.5 py-2 rounded-xl bg-white/5 hover:bg-rose-500/15 text-zinc-300 hover:text-rose-300 border border-white/10 text-xs font-semibold flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Sil</span>
                    </button>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
