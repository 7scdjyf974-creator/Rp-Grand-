interface FooterProps {
  onOpenAuth: () => void;
}

export function Footer({ onOpenAuth }: FooterProps) {
  return (
    <footer className="bg-[#090A0F] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="font-display font-extrabold text-2xl text-white tracking-wide">
            RP GRAND
          </div>
          <p className="text-xs text-zinc-400">
            © 2026 RP Grand Türkiye Roleplay Topluluğu. Tüm hakları saklıdır.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-zinc-400">
          <a href="#organizasyonlar" className="hover:text-white transition-colors">
            Organizasyonlar
          </a>
          <a href="#program-ekleme" className="hover:text-white transition-colors">
            Program Takvimi
          </a>
          <a href="#baslangic-rehberi" className="hover:text-white transition-colors">
            Vatandaşlık Kartı
          </a>
          <button
            type="button"
            onClick={onOpenAuth}
            className="text-amber-400 hover:text-amber-300 font-semibold transition-colors cursor-pointer"
          >
            Kayıt Ol
          </button>
        </div>
      </div>
    </footer>
  );
}
