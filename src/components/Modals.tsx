import { FormEvent, useState } from 'react';
import { CheckCircle2, Gamepad2, Play, X } from 'lucide-react';
import { HERO_IMAGE } from '../data/rpData';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAutoConnect: () => void;
  onNotify: (message: string, type?: 'success' | 'info') => void;
}

export function AuthModal({ isOpen, onClose, onAutoConnect, onNotify }: AuthModalProps) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !email.trim()) return;
    onClose();
    onNotify(
      `Hesabınız oluşturuldu (${username.trim()})! 50.000$ başlangıç bonusu tanımlandı, oyundan otomatik bağlanılıyor.`,
      'success'
    );
    onAutoConnect();
    setUsername('');
    setEmail('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-[#11131C] border border-white/15 p-6 sm:p-8 shadow-2xl space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 id="auth-modal-title" className="font-display font-bold text-3xl text-white">
              Vatandaş Kaydı Oluştur
            </h3>
            <p className="text-xs text-zinc-400 mt-1">
              Kayıt sonrası şehir seçimi olmadan oyundan otomatik bağlanır.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kayıt penceresini kapat"
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="auth-username" className="block text-xs font-semibold text-zinc-300 mb-1.5">
              Karakter Kullanıcı Adı
            </label>
            <input
              id="auth-username"
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Örn: poyraz_tr"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#090A0F] border border-white/15 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-amber-400"
            />
          </div>

          <div>
            <label htmlFor="auth-email" className="block text-xs font-semibold text-zinc-300 mb-1.5">
              E-posta Adresi
            </label>
            <input
              id="auth-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ornek@rpgrand.com.tr"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#090A0F] border border-white/15 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-amber-400"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl font-bold text-sm bg-amber-500 hover:bg-amber-400 text-zinc-950 flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span>Kaydı Tamamla ve Otomatik Bağlan</span>
          </button>
        </form>

        <div className="pt-3 border-t border-white/10">
          <button
            type="button"
            onClick={() => {
              onClose();
              onAutoConnect();
            }}
            className="w-full py-2.5 rounded-xl font-semibold text-xs bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-200 flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Gamepad2 className="w-4 h-4 text-amber-400" aria-hidden="true" />
            <span>Hesabım Var — Oyundan Otomatik Bağlan</span>
          </button>
        </div>
      </div>
    </div>
  );
}

interface TrailerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function TrailerModal({ isOpen, onClose }: TrailerModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="trailer-modal-title"
    >
      <div className="w-full max-w-2xl rounded-2xl bg-[#11131C] border border-white/15 overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <Play className="w-4 h-4 text-amber-400" aria-hidden="true" />
            <h3 id="trailer-modal-title" className="font-display font-bold text-2xl text-white">
              RP Grand Sezon 2026 Tanıtım Özeti
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tanıtım penceresini kapat"
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="relative aspect-video bg-[#090A0F]">
          <img
            src={HERO_IMAGE}
            alt="RP Grand Türkiye tanıtım karesi"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090A0F] via-[#090A0F]/40 to-transparent flex flex-col justify-end p-6 space-y-2">
            <div className="font-display font-bold text-2xl sm:text-3xl text-white">
              RP Grand Türkiye · Tek Dünya, Otomatik Bağlantı
            </div>
            <p className="text-sm text-zinc-200 max-w-xl">
              Özel geliştirilmiş ekonomik sistem, 4 resmi devlet teşkilatı, yüksek tick altyapısı ve haftalık canlı topluluk etkinlikleri ile Türkiye roleplay deneyimi.
            </p>
          </div>
        </div>

        <div className="px-6 py-4 flex flex-wrap items-center justify-between gap-3 bg-[#0D0E14]">
          <span className="text-xs text-zinc-400">
            Resmi kurumlara katılmak için organizasyon başvurularını inceleyin.
          </span>
          <a
            href="#organizasyonlar"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl font-bold text-sm bg-amber-500 hover:bg-amber-400 text-zinc-950 transition-colors"
          >
            Organizasyonları İncele
          </a>
        </div>
      </div>
    </div>
  );
}
