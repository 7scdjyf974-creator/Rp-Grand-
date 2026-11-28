import { FormEvent, useState } from 'react';
import { Check, Landmark, Send, Shield, Siren, Stethoscope } from 'lucide-react';
import { ORGANIZATIONS, OrgKey } from '../data/rpData';

interface OrganizationsSectionProps {
  onNotify: (message: string, type?: 'success' | 'info') => void;
}

const ORG_ORDER: OrgKey[] = ['belediye', 'fbi', 'polis', 'hastane'];

function OrgIcon({ orgKey }: { orgKey: OrgKey }) {
  switch (orgKey) {
    case 'belediye':
      return <Landmark className="w-5 h-5" aria-hidden="true" />;
    case 'fbi':
      return <Siren className="w-5 h-5" aria-hidden="true" />;
    case 'polis':
      return <Shield className="w-5 h-5" aria-hidden="true" />;
    case 'hastane':
      return <Stethoscope className="w-5 h-5" aria-hidden="true" />;
  }
}

export function OrganizationsSection({ onNotify }: OrganizationsSectionProps) {
  const [selectedOrg, setSelectedOrg] = useState<OrgKey>('belediye');
  const [charName, setCharName] = useState('');
  const [discordTag, setDiscordTag] = useState('');
  const [experienceNote, setExperienceNote] = useState('');
  const [submittedOrg, setSubmittedOrg] = useState<string | null>(null);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const org = ORGANIZATIONS[selectedOrg];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = charName.trim();
    const trimmedDiscord = discordTag.trim();
    const trimmedNote = experienceNote.trim();

    if (!trimmedName || !trimmedDiscord || !trimmedNote) {
      onNotify('Lütfen başvuru formundaki tüm alanları doldurun.', 'info');
      return;
    }

    setSubmittedOrg(org.name);
    onNotify(
      `${org.shortName} başvurunuz alındı! İnsan kaynakları ekibi Discord üzerinden dönüş yapacaktır.`,
      'success'
    );
    setCharName('');
    setDiscordTag('');
    setExperienceNote('');
  };

  return (
    <section id="organizasyonlar" className="py-20 bg-[#0D0E14] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-2 mb-10">
          <p className="text-sm font-medium text-amber-400">Resmi Kurumlar & Kariyer</p>
          <h2
            className="font-display font-bold text-3xl sm:text-5xl text-white"
            style={{ textWrap: 'balance' }}
          >
            Devlet ve Kamu Organizasyonları
          </h2>
          <p className="text-sm sm:text-base text-zinc-400">
            Şehrin yönetiminde, güvenliğinde veya sağlık sisteminde söz sahibi ol. Bir kurum seçerek görev detaylarını incele ve anında başvuru yap.
          </p>
        </div>

        {/* Interactive Organization Segmented Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8" role="tablist" aria-label="Organizasyon seçimi">
          {ORG_ORDER.map((key) => {
            const item = ORGANIZATIONS[key];
            const isActive = selectedOrg === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setSelectedOrg(key);
                  setSubmittedOrg(null);
                }}
                className={`p-4 rounded-xl border text-left transition-colors flex items-center gap-3.5 cursor-pointer ${
                  isActive
                    ? 'bg-amber-500 text-zinc-950 border-amber-400'
                    : 'bg-[#11131C] text-zinc-200 border-white/10 hover:border-white/25'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                    isActive ? 'bg-zinc-950/15 text-zinc-950' : 'bg-white/5 text-amber-400'
                  }`}
                >
                  <OrgIcon orgKey={key} />
                </div>
                <div className="min-w-0">
                  <div className="font-display font-bold text-xl leading-tight truncate">
                    {item.shortName}
                  </div>
                  <div
                    className={`text-xs truncate ${
                      isActive ? 'text-zinc-900 font-medium' : 'text-zinc-400'
                    }`}
                  >
                    {item.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Organization Detail + Quick Application Panel */}
        <div className="rounded-2xl bg-[#11131C] border border-white/10 p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Info & Visual */}
            <div className="lg:col-span-7 space-y-6">
              <div className="aspect-[16/9] rounded-xl overflow-hidden border border-white/10 bg-[#090A0F]">
                {!imgErrors[org.key] ? (
                  <img
                    src={org.image}
                    alt={org.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgErrors((prev) => ({ ...prev, [org.key]: true }))}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                    <OrgIcon orgKey={org.key} />
                    <span className="font-display font-bold text-2xl text-white mt-2">{org.name}</span>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                  <span className={`font-semibold ${org.accentText}`}>{org.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-emerald-400 font-semibold">{org.statusLabel}</span>
                </div>

                <h3
                  className="font-display font-bold text-2xl sm:text-4xl text-white"
                  style={{ textWrap: 'balance' }}
                >
                  {org.title}
                </h3>

                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">{org.desc}</p>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-white/10">
                <div className="text-xs font-semibold text-zinc-400">Temel Görev ve Yetkiler</div>
                <ul className="space-y-2">
                  {org.duties.map((duty) => (
                    <li key={duty} className="flex items-start gap-2.5 text-sm text-zinc-200">
                      <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{duty}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/10">
                <div>
                  <div className="text-xs text-zinc-400">Maaş & Ek Gelir</div>
                  <div className="text-sm font-bold text-amber-400 mt-1 tabular-nums">{org.salary}</div>
                </div>
                <div>
                  <div className="text-xs text-zinc-400">Katılım Şartları</div>
                  <div className="text-sm font-semibold text-zinc-100 mt-1">{org.requirements}</div>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10 text-xs text-zinc-300 leading-relaxed">
                <span className="text-zinc-400 font-semibold">Rütbe Hiyerarşisi: </span>
                {org.ranks}
              </div>
            </div>

            {/* Right Quick Application Form */}
            <div className="lg:col-span-5 bg-[#090A0F] rounded-xl p-6 border border-white/10 space-y-5">
              <div className="flex items-center gap-3 pb-4 border-b border-white/10">
                <div className="w-10 h-10 rounded-lg bg-amber-500/15 text-amber-400 flex items-center justify-center shrink-0">
                  <OrgIcon orgKey={org.key} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-2xl text-white">{org.shortName} Başvurusu</h4>
                  <p className="text-xs text-zinc-400">Hızlı Personel Başvuru Formu</p>
                </div>
              </div>

              {submittedOrg && (
                <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-3.5 text-xs text-emerald-300 leading-relaxed">
                  <strong>{submittedOrg}</strong> için başvurunuz kayda alındı. Mülakat daveti Discord üzerinden iletilecektir.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="org-char-name" className="block text-xs font-semibold text-zinc-300 mb-1.5">
                    Oyun İçi Karakter Adı
                  </label>
                  <input
                    id="org-char-name"
                    type="text"
                    required
                    value={charName}
                    onChange={(e) => setCharName(e.target.value)}
                    placeholder="Örn: Kartal Yılmaz"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#11131C] border border-white/15 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label htmlFor="org-discord" className="block text-xs font-semibold text-zinc-300 mb-1.5">
                    Discord Kullanıcı Adı / Oyun ID
                  </label>
                  <input
                    id="org-discord"
                    type="text"
                    required
                    value={discordTag}
                    onChange={(e) => setDiscordTag(e.target.value)}
                    placeholder="Örn: kartal.rp veya ID: 4821"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#11131C] border border-white/15 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label htmlFor="org-note" className="block text-xs font-semibold text-zinc-300 mb-1.5">
                    Kısa Deneyim Notu
                  </label>
                  <textarea
                    id="org-note"
                    rows={3}
                    required
                    value={experienceNote}
                    onChange={(e) => setExperienceNote(e.target.value)}
                    placeholder="Örn: 2 yıllık RP tecrübem var, akşamları aktifim."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#11131C] border border-white/15 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-amber-400 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl font-bold text-sm bg-amber-500 hover:bg-amber-400 text-zinc-950 flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Başvuruyu Gönder</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
