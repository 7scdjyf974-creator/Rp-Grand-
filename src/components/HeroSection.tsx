import { useState } from 'react';
import { Gamepad2, Play } from 'lucide-react';
import { HERO_IMAGE } from '../data/rpData';

interface HeroSectionProps {
  onAutoConnect: () => void;
  onOpenTrailer: () => void;
}

const KEY_METRICS = [
  { value: '2.709', label: 'Anlık Çevrimiçi Oyuncu' },
  { value: '4 Kurum', label: 'Resmi Devlet Teşkilatı' },
  { value: '128 Tick', label: 'Düşük Gecikme Altyapısı' },
  { value: '50.000$', label: 'Vatandaşlık Başlangıç Fonu' }
];

export function HeroSection({ onAutoConnect, onOpenTrailer }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="ana-sayfa" className="relative overflow-hidden border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-sm font-medium text-amber-400 tracking-wide">
              Türkiye Roleplay Evreni · Otomatik Oyun Bağlantısı
            </p>

            <h1
              className="font-display font-extrabold text-white tracking-tight leading-[1.02]"
              style={{
                fontSize: 'clamp(2.65rem, 4.4vw, 4.25rem)',
                textWrap: 'balance'
              }}
            >
              Şehrin Kurallarını Sen Yaz, Hikayeni Sokaklarda Kur.
            </h1>

            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-xl">
              Şehir seçimiyle uğraşmadan tek tıkla oyundan otomatik bağlan. Belediye meclisinden federal istihbarata, devriyelerden acil sağlık ekiplerine kadar kendi kariyerini kur.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={onAutoConnect}
                className="px-7 py-3.5 rounded-xl font-bold text-sm sm:text-base bg-amber-500 hover:bg-amber-400 text-zinc-950 flex items-center justify-center gap-2.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Gamepad2 className="w-4 h-4" aria-hidden="true" />
                <span>Oyundan Otomatik Bağlan</span>
              </button>

              <button
                type="button"
                onClick={onOpenTrailer}
                className="px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-white bg-white/5 hover:bg-white/10 border border-white/15 flex items-center justify-center gap-2.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="w-4 h-4 text-amber-400" aria-hidden="true" />
                <span>Fragmanı İzle</span>
              </button>
            </div>
          </div>

          {/* Right Media Column */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] lg:min-h-[420px] rounded-2xl overflow-hidden border border-white/10 bg-[#11131C]">
              {!imgError ? (
                <img
                  src={HERO_IMAGE}
                  alt="RP Grand Türkiye akşam şehir panoraması ve otoyol görünümü"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#141724] to-[#0B0C12]">
                  <span className="font-display font-bold text-3xl text-white">RP GRAND TÜRKİYE</span>
                  <span className="text-sm text-zinc-400 mt-1">Otomatik Oyun Bağlantısı</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#090A0F]/85 via-[#090A0F]/20 to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs sm:text-sm text-zinc-200">
                <span>RP Grand Ana Sunucu · Otomatik Bağlantı</span>
                <span className="font-mono tabular-nums text-amber-300 font-semibold">128 Tick</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Metric Strip below Hero Split */}
        <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {KEY_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <div className="font-display font-bold text-3xl sm:text-4xl text-white tabular-nums">
                {metric.value}
              </div>
              <div className="text-xs sm:text-sm text-zinc-400">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
