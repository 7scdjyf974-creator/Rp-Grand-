import { useState } from 'react';
import { Copy, CreditCard, Gamepad2 } from 'lucide-react';
import { FACTION_PACKAGES, FactionPackage } from '../data/rpData';

interface CitizenCardSectionProps {
  onNotify: (message: string, type?: 'success' | 'info') => void;
  onAutoConnect: () => void;
}

export function CitizenCardSection({ onNotify, onAutoConnect }: CitizenCardSectionProps) {
  const [charName, setCharName] = useState('Poyraz Karayel');
  const [selectedFaction, setSelectedFaction] = useState<FactionPackage>(FACTION_PACKAGES[0]);

  const handleCopyPromo = async () => {
    try {
      await navigator.clipboard.writeText(selectedFaction.promoCode);
    } catch {
      // Fallback ignored in restricted clipboard contexts
    }
    onNotify(
      `Promosyon kodu kopyalandı: ${selectedFaction.promoCode} — Oyunda /kod yazarak aktif edebilirsin!`,
      'success'
    );
  };

  return (
    <section id="baslangic-rehberi" className="py-20 bg-[#0D0E14] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-2 mb-10">
          <p className="text-sm font-medium text-amber-400">Hızlı Başlangıç & Dijital Kimlik</p>
          <h2
            className="font-display font-bold text-3xl sm:text-5xl text-white"
            style={{ textWrap: 'balance' }}
          >
            Vatandaşlık Kartı Oluşturucu
          </h2>
          <p className="text-sm sm:text-base text-zinc-400">
            Karakter adını ve başlangıç kurumunu belirle; ilk girişte oyun içi /kod komutuyla kullanacağın hediye paketini alıp doğrudan oyuna bağlan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Controls */}
          <div className="lg:col-span-6 rounded-2xl bg-[#11131C] border border-white/10 p-6 sm:p-8 space-y-5">
            <div>
              <label htmlFor="char-name" className="block text-xs font-semibold text-zinc-300 mb-1.5">
                Karakter Adı Soyadı
              </label>
              <input
                id="char-name"
                type="text"
                maxLength={32}
                value={charName}
                onChange={(e) => setCharName(e.target.value)}
                placeholder="Örn: Poyraz Karayel"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#090A0F] border border-white/15 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <span className="block text-xs font-semibold text-zinc-300 mb-2">
                Başlangıç Organizasyonu & Hediye Paketi
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {FACTION_PACKAGES.map((pkg) => {
                  const isActive = selectedFaction.id === pkg.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setSelectedFaction(pkg)}
                      className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'border-amber-400 bg-amber-500/15'
                          : 'border-white/10 bg-[#090A0F] hover:border-white/25'
                      }`}
                    >
                      <div className="text-sm font-bold text-white">{pkg.label}</div>
                      <div
                        className={`text-xs mt-0.5 font-medium ${
                          isActive ? 'text-amber-300' : 'text-zinc-400'
                        }`}
                      >
                        {pkg.shortPerk}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={onAutoConnect}
              className="w-full py-3 rounded-xl font-bold text-sm bg-white/5 hover:bg-white/10 border border-white/15 text-white flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Gamepad2 className="w-4 h-4 text-amber-400" aria-hidden="true" />
              <span>Oyundan Otomatik Bağlan</span>
            </button>
          </div>

          {/* Right Live Citizen ID Card Preview */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-gradient-to-br from-[#161926] to-[#0B0D14] border border-white/15 p-6 sm:p-8 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <CreditCard className="w-5 h-5 text-amber-400" aria-hidden="true" />
                  <span className="font-display font-bold text-xl tracking-wide text-white">
                    RP GRAND VATANDAŞLIK KARTI
                  </span>
                </div>
                <span className="font-mono text-xs text-zinc-400 tabular-nums">SERİ #TR-2026</span>
              </div>

              <div className="grid grid-cols-2 gap-5">
                <div>
                  <div className="text-xs text-zinc-400">Vatandaş Adı</div>
                  <div className="font-display font-bold text-2xl text-white truncate mt-0.5">
                    {charName.trim() || 'İsimsiz Vatandaş'}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-zinc-400">Bağlantı Modu</div>
                  <div className="font-display font-bold text-xl text-amber-400 mt-0.5">
                    Otomatik Oyun Bağlantısı
                  </div>
                </div>
                <div>
                  <div className="text-xs text-zinc-400">Seçilen Kurum</div>
                  <div className="text-sm font-bold text-zinc-100 mt-0.5">
                    {selectedFaction.factionName}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-zinc-400">Başlangıç Hediyesi</div>
                  <div className="text-sm font-semibold text-zinc-200 mt-0.5">
                    {selectedFaction.bonusDesc}
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-[#090A0F] border border-dashed border-amber-400/50 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs text-zinc-400">Oyun İçi Promosyon Kodun (/kod)</div>
                  <div className="font-mono font-bold text-xl tracking-widest text-amber-400 mt-0.5">
                    {selectedFaction.promoCode}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyPromo}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Kodu Kopyala</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
