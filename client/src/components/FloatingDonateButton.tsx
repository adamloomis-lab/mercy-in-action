import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { give } from "../lib/config";

export default function FloatingDonateButton() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 300);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;
  return (
    <a
      href={give.general}
      target="_blank"
      rel="noopener noreferrer"
      className="lg:hidden fixed bottom-5 right-5 z-50 btn-gold !rounded-full !px-5 !py-3 shadow-lg"
    >
      <Heart size={18} /> Donate
    </a>
  );
}
