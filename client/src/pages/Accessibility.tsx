import { useSeo } from "../lib/seo";
import LegalPage from "../components/LegalPage";
import Brand from "../components/Brand";
import { phones } from "../lib/config";

export default function Accessibility() {
  useSeo({
    title: "Accessibility Statement | Mercy in Action International",
    description: "Mercy in Action International is committed to making our website accessible to everyone.",
    path: "/accessibility",
  });
  return (
    <LegalPage title="Accessibility Statement" updated="June 2026">
      <h2>Our commitment</h2>
      <p>
        <Brand>Mercy in Action International</Brand> is committed to ensuring our website is
        accessible to people of all abilities. This site is built to WCAG 2.1 Level AA, the
        standard referenced by the ADA for web accessibility. We review and update our
        accessibility practices on an ongoing basis.
      </p>

      <h2>What we have done</h2>
      <p>
        We have taken the following steps to improve the experience for users of all abilities:
      </p>
      <ul>
        <li>
          Skip links are provided so keyboard and screen reader users can bypass navigation
          and get straight to the main content without tabbing through every menu item.
        </li>
        <li>
          A visible outline appears on every interactive element when navigated by keyboard,
          so it is always clear which element has focus.
        </li>
        <li>
          Text colors are chosen to meet the 4.5:1 minimum contrast ratio for readability
          by people with low vision.
        </li>
        <li>
          All form fields, buttons, and interactive elements have descriptive labels so screen
          readers can convey their purpose accurately.
        </li>
        <li>
          Animations automatically reduce for users who have the Reduce Motion preference
          enabled on their device.
        </li>
      </ul>

      <h2>Report an issue</h2>
      <p>
        If you encounter any accessibility barrier on our site, please contact us and we will
        address it promptly. You can reach us by calling{" "}
        <a href={`tel:${phones.lori.tel}`}>{phones.lori.label}</a> or through our{" "}
        <a href="/contact">contact page</a>.
      </p>
    </LegalPage>
  );
}
