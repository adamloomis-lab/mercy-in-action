import { Link } from "wouter";
import { useSeo } from "../lib/seo";

export default function NotFound() {
  useSeo({
    title: "Page Not Found | Mercy in Action International",
    description: "Sorry, the page you are looking for doesn't exist.",
    path: "/404",
  });
  return (
    <section className="bg-[#1A1A1A] text-white min-h-[60vh] flex items-center">
      <div className="container-x text-center">
        <p className="text-7xl md:text-8xl font-bold text-[#C9A84C] font-heading">404</p>
        <h1 className="mt-4 text-3xl md:text-4xl font-bold">Page Not Found</h1>
        <p className="mt-3 text-white/70">
          Sorry, the page you are looking for doesn't exist. It may have been moved or
          deleted.
        </p>
        <div className="mt-8">
          <Link href="/" className="btn-gold">
            Go Home
          </Link>
        </div>
      </div>
    </section>
  );
}
