import { useSeo } from "../lib/seo";
import LegalPage from "../components/LegalPage";
import Brand from "../components/Brand";

export default function Terms() {
  useSeo({
    title: "Terms of Use | Mercy in Action International",
    description: "The terms governing your use of the Mercy in Action International website.",
    path: "/terms",
  });
  return (
    <LegalPage title="Terms of Use" updated="May 2026">
      <p>
        By accessing and using the <Brand>Mercy in Action International</Brand> website, you agree to
        these Terms of Use. If you do not agree, please do not use the site.
      </p>
      <h2>Use of the Site</h2>
      <p>
        This website is provided for informational purposes and to facilitate donations to
        our ministry. You agree to use the site only for lawful purposes and not to
        interfere with its operation or security.
      </p>
      <h2>Donations</h2>
      <p>
        All donations are processed securely through Stripe and are voluntary. <Brand>Mercy in
        Action International</Brand> is a registered 501(c)3 nonprofit; donations are
        tax-deductible to the fullest extent allowed by law. Donations are generally
        non-refundable; if you believe a gift was made in error, please contact us.
      </p>
      <h2>Intellectual Property</h2>
      <p>
        The content, images, and materials on this site are the property of <Brand>Mercy in
        Action International</Brand> unless otherwise noted, and may not be reproduced without
        permission.
      </p>
      <h2>External Links</h2>
      <p>
        Our site links to third-party services such as Stripe. We are not responsible for
        the content or practices of external websites.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about these terms? Reach us through our{" "}
        <a href="/contact">contact page</a>.
      </p>
    </LegalPage>
  );
}
