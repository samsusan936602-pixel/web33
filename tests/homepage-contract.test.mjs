import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const homePage = new URL("../src/app/page.tsx", import.meta.url);
const paymentIcons = new URL("../src/components/payment/PaymentIcons.tsx", import.meta.url);
const globalStyles = new URL("../src/app/globals.css", import.meta.url);
const policyLayout = new URL("../src/components/layout/PolicyLayout.tsx", import.meta.url);
const footer = new URL("../src/components/layout/Footer.tsx", import.meta.url);
const aboutPage = new URL("../src/app/about/page.tsx", import.meta.url);
const checkoutPage = new URL("../src/app/checkout/page.tsx", import.meta.url);

test("the home page does not render invented customer testimonials or a founder story", async () => {
  const [home, about] = await Promise.all([
    readFile(homePage, "utf8"),
    readFile(aboutPage, "utf8"),
  ]);

  assert.doesNotMatch(home, /Testimonials|Marcus T\.|Sarah K\.|James R\.|was founded with/i);
  assert.doesNotMatch(about, /was founded with|we test every product/i);
});

test("payment marks are vector paths rather than text glyphs", async () => {
  const source = await readFile(paymentIcons, "utf8");

  assert.doesNotMatch(source, /<text\b/i);
  assert.match(source, /payment-logo/);
  assert.equal((source.match(/file:/g) ?? []).length, 7);
});

test("the routine and category sections use dedicated density-controlled layouts", async () => {
  const source = await readFile(homePage, "utf8");

  assert.match(source, /className="routine-layout"/);
  assert.match(source, /className="category-ribbon"/);
});

test("narrow page containers and policy typography are protected from the global reset", async () => {
  const [styles, policy] = await Promise.all([
    readFile(globalStyles, "utf8"),
    readFile(policyLayout, "utf8"),
  ]);

  assert.match(styles, /\.container-custom:not\(\[class\*="max-w-"\]\)/);
  assert.match(styles, /\.policy-content h2/);
  assert.match(policy, /className="policy-content"/);
});

test("the footer uses a compact, non-duplicative information hierarchy", async () => {
  const source = await readFile(footer, "utf8");

  assert.match(source, /footer-primary-grid/);
  assert.match(source, /footer-policy-grid/);
  assert.match(source, /footer-legal-row/);
  assert.match(source, /footer-section-break/);
  assert.match(source, /footerLinks\.policies\.filter/);
});

test("checkout includes a dedicated, client-side card-details step", async () => {
  const source = await readFile(checkoutPage, "utf8");

  assert.match(source, /const steps = \["Contact", "Shipping", "Payment", "Review"\]/);
  assert.match(source, /Card number/);
  assert.match(source, /Expiration date/);
  assert.match(source, /Security code/);
  assert.match(source, /<fieldset disabled/);
  assert.doesNotMatch(source, /autoComplete="cc-number"/);
  assert.match(source, /<PaymentIcons \/>/);
  assert.doesNotMatch(source, /clearCart\(\)|router.push\("\/checkout\/confirmation"\)/);
});
