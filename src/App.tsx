import { useCallback, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { OrganizationsSection } from './components/OrganizationsSection';
import { ProgramCalendarSection } from './components/ProgramCalendarSection';
import { CitizenCardSection } from './components/CitizenCardSection';
import { Footer } from './components/Footer';
import { AuthModal, TrailerModal } from './components/Modals';
import { ToastContainer, ToastMessage } from './components/Toast';
import { GAME_CONNECT_URI, GAME_SERVER_HOST } from './data/rpData';

export default function App() {
  const [authOpen, setAuthOpen] = useState(false);
  const [trailerOpen, setTrailerOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const notify = useCallback(
    (text: string, type: 'success' | 'info' = 'success') => {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      setToasts((prev) => [...prev.slice(-2), { id, text, type }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 4200);
    },
    [dismissToast]
  );

  const handleAutoConnect = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(GAME_SERVER_HOST);
    } catch {
      // Ignore clipboard permission errors in restricted contexts
    }

    // Attempt automatic launch through the registered game client URI without navigating away
    const link = document.createElement('a');
    link.href = GAME_CONNECT_URI;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    notify(
      `Oyun istemcisi üzerinden otomatik bağlantı başlatıldı (${GAME_SERVER_HOST}). Adres panoya da kopyalandı.`,
      'success'
    );
  }, [notify]);

  return (
    <div className="min-h-screen bg-[#090A0F] text-[#F4F4F6] flex flex-col">
      <Navbar onOpenAuth={() => setAuthOpen(true)} />

      <main className="flex-1">
        <HeroSection
          onAutoConnect={handleAutoConnect}
          onOpenTrailer={() => setTrailerOpen(true)}
        />
        <OrganizationsSection onNotify={notify} />
        <ProgramCalendarSection onNotify={notify} />
        <CitizenCardSection onNotify={notify} onAutoConnect={handleAutoConnect} />
      </main>

      <Footer onOpenAuth={() => setAuthOpen(true)} />

      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        onAutoConnect={handleAutoConnect}
        onNotify={notify}
      />

      <TrailerModal isOpen={trailerOpen} onClose={() => setTrailerOpen(false)} />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
