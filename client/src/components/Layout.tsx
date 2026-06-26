import { useEffect, type ReactNode } from "react";
import { useLocation } from "wouter";
import Header from "./Header";
import Footer from "./Footer";
import FloatingDonateButton from "./FloatingDonateButton";

export default function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  // Scroll to top on route change.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:shadow-lg focus:text-gray-900">Skip to content</a>
      <Header />
      <main id="main-content">{children}</main>
      <Footer />
      <FloatingDonateButton />
    </>
  );
}
