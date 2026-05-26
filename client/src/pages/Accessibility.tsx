import { useSeo } from "../lib/seo";
import LegalPage from "../components/LegalPage";

export default function Accessibility() {
  useSeo({
    title: "Accessibility Statement | Mercy in Action International",
    description: "Mercy in Action International is committed to making our website accessible to everyone.",
    path: "/accessibility",
  });
  return (
    <LegalPage title="Accessibility Statement" updated="May 2026">
      <p>
        Mercy in Action International is committed to ensuring that our website is
        accessible to people of all abilities. We strive to meet the Web Content
        Accessibility Guidelines (WCAG) 2.1 Level AA standards.
      </p>
      <h2>Our Efforts</h2>
      <p>
        We work to provide meaningful text alternatives for images, sufficient color
        contrast, keyboard-navigable controls, and a structure that works well with screen
        readers and assistive technologies.
      </p>
      <h2>Ongoing Improvement</h2>
      <p>
        Accessibility is an ongoing effort. We regularly review our site and make
        improvements as needed to provide the best possible experience for all visitors.
      </p>
      <h2>Feedback</h2>
      <p>
        If you encounter any difficulty using our website, or have suggestions for how we
        can improve, please let us know through our{" "}
        <a href="/contact">contact page</a> or by calling (330) 957-1795. We welcome your
        feedback and will do our best to address concerns promptly.
      </p>
    </LegalPage>
  );
}
