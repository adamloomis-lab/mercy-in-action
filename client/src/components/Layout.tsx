import { useEffect, useState, type ReactNode } from "react";
import { useLocation } from "wouter";
import EmergencyBanner from "./EmergencyBanner";
import Header from "./Header";
import Footer from "./Footer";
import FloatingDonateButton from "./FloatingDonateButton";

export default function Layout({ children }: { children: ReactNode }) {
  const [bannerOpen, setBannerOpen] = useState(true);
  const [location] = useLocation();

  // Scroll to top on route change.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <>
      {bannerOpen && <EmergencyBanner onDismiss={() => setBannerOpen(false)} />}
      <Header bannerOpen={bannerOpen} />
      <main style={{ paddingTop: bannerOpen ? 130 : 90 }}>{children}</main>
      <Footer />
      <FloatingDonateButton />
    </>
  );
}
