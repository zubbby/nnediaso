import { Outlet } from "react-router-dom";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import { ScrollToTop } from "./ScrollToTop";
import { WhatsAppFAB } from "./WhatsAppFAB";

export function SiteLayout() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-slate-50">
      <ScrollToTop />
      <div className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-trustBlue-700 opacity-10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 top-36 h-96 w-96 rounded-full bg-emeraldSoft-500 opacity-10 blur-[120px]" />

      <Navbar />

      <main className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-28 md:px-6 lg:px-8">
        <Outlet />
      </main>

      <Footer />
      <WhatsAppFAB />
    </div>
  );
}
