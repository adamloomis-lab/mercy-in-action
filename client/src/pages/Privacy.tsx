import { useSeo } from "../lib/seo";
import LegalPage from "../components/LegalPage";
import Brand from "../components/Brand";

export default function Privacy() {
  useSeo({
    title: "Privacy Policy | Mercy in Action International",
    description: "How Mercy in Action International collects, uses, and protects your information.",
    path: "/privacy",
  });
  return (
    <LegalPage title="Privacy Policy" updated="May 2026">
      <p>
        <Brand>Mercy in Action International</Brand> (<Brand>"MIA,"</Brand> "we," "us") respects your privacy. This
        policy explains what information we collect through our website and how we use it.
      </p>
      <h2>Information We Collect</h2>
      <p>
        We collect information you voluntarily provide through our contact form — such as
        your name, email address, phone number, and message. We do not collect this
        information unless you choose to submit it.
      </p>
      <h2>Donations</h2>
      <p>
        Donations are processed by Stripe, a third-party payment processor. <Brand>MIA</Brand> does not
        collect or store your full payment card details. Please review Stripe's privacy
        policy for information on how your payment data is handled.
      </p>
      <h2>How We Use Your Information</h2>
      <p>
        We use the information you provide solely to respond to your inquiries, process
        and acknowledge donations, and communicate with you about our ministry. We do not
        sell, rent, or trade your personal information.
      </p>
      <h2>Cookies &amp; Analytics</h2>
      <p>
        Our site may use basic cookies and analytics to understand how visitors use the
        site so we can improve it. You can disable cookies in your browser settings.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about this policy? Please reach out via our{" "}
        <a href="/contact">contact page</a> or by mail at 573 Goodale Rd., Jefferson, OH
        44047.
      </p>
    </LegalPage>
  );
}
