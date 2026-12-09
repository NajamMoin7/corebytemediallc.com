import { BRAND, CONTACT, SITE_URL } from '@/data/site';
import PolicyPage, { PolicyList, PolicyNote } from '@/components/PolicyPage';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Privacy Policy',
  description:
    'What information Core Byte Media LLC collects, how it is used and protected, who it is shared with, how card payments are handled, and what rights you have over your information.',
  path: '/privacy-policy',
});

const ADDRESS = `${CONTACT.location.street}, ${CONTACT.location.city}, ${CONTACT.location.state} ${CONTACT.location.postalCode}, ${CONTACT.location.country}`;

const SECTIONS = [
  {
    id: 'scope',
    title: 'Scope of this policy',
    body: (
      <>
        <p>
          This policy explains how {BRAND.legalName} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects,
          uses and protects personal information when you visit{' '}
          <span className="font-mono text-xs text-cream">{SITE_URL}</span>, place an order, or contact
          us.
        </p>
        <PolicyNote title="In short">
          We collect only what we need to take payment for, produce and deliver your order and to
          answer your questions. We do not sell or rent personal information, we do not run
          advertising trackers, and card details are never stored on this website.
        </PolicyNote>
      </>
    ),
  },
  {
    id: 'information-collected',
    title: 'Information collected',
    body: (
      <>
        <p>The information involved when you use this website:</p>
        <PolicyList
          items={[
            <>
              <strong className="text-cream">Contact information</strong> — your name, email address
              and phone number, entered at checkout.
            </>,
            <>
              <strong className="text-cream">Shipping and billing address</strong> — the address we
              deliver to and the billing address of your card, entered at checkout.
            </>,
            <>
              <strong className="text-cream">Order information</strong> — the products, sizes,
              colours and quantities you order, the order total and number, and any delivery notes.
            </>,
            <>
              <strong className="text-cream">Payment information</strong> — card details are entered
              directly into fields hosted by our payment processor, NMI. We receive only a transaction
              reference and the payment result, never your full card number or security code.
            </>,
            <>
              <strong className="text-cream">Artwork</strong> — design files you send us by email for
              a customised order. Files placed in the on-site customiser stay in your browser and are
              not uploaded.
            </>,
            <>
              <strong className="text-cream">Technical information</strong> — your IP address and
              browser details, which our hosting provider records in standard server logs and which
              are used at checkout to help prevent fraud.
            </>,
          ]}
        />
      </>
    ),
  },
  {
    id: 'how-used',
    title: 'How information is used',
    body: (
      <PolicyList
        items={[
          'To process your card payment and prevent fraudulent transactions.',
          'To produce, pack and deliver the items you ordered.',
          'To contact you about your order, including sending tracking details and collecting artwork for a custom item.',
          'To answer questions you send us by email or phone.',
          'To handle cancellations, returns, exchanges and refunds.',
          'To keep the business and tax records we are legally required to keep.',
        ]}
      />
    ),
  },
  {
    id: 'payment',
    title: 'Payment information',
    body: (
      <>
        <PolicyNote title="Card details are never stored on this site.">
          Card payments are processed by our payment processor, NMI (Network Merchants, LLC). The
          card number, expiry date and security code fields at checkout are hosted by NMI and sent
          directly to them over an encrypted connection — this website never receives or stores
          them. NMI returns a single-use token that we use to complete the charge.
        </PolicyNote>
        <p>
          To process a card payment we share your name, billing and shipping address, email address,
          phone number, IP address, order total and order number with NMI, which handles that
          information under its own security standards and privacy policy. We keep the transaction
          reference NMI returns so we can match payments to orders and issue refunds.
        </p>
      </>
    ),
  },
  {
    id: 'sharing',
    title: 'Who we share information with',
    body: (
      <>
        <p>We share personal information only with the service providers needed to run the store:</p>
        <PolicyList
          items={[
            <>
              <strong className="text-cream">Payment processor (NMI)</strong> — to authorise and
              process your card payment, as described above.
            </>,
            <>
              <strong className="text-cream">Shipping carriers</strong> — the name, delivery address
              and phone number needed to deliver your parcel.
            </>,
            <>
              <strong className="text-cream">Hosting provider</strong> — serves this website and keeps
              standard server logs.
            </>,
          ]}
        />
        <p>
          We may also disclose information where the law requires it. We do not sell, rent or trade
          personal information, and we do not share it with advertisers.
        </p>
      </>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies and local storage',
    body: (
      <>
        <p>
          This website sets no advertising or analytics cookies. It uses your browser&apos;s own
          storage to remember things between page loads:
        </p>
        <div className="overflow-x-auto rounded-lg border border-line">
          <table className="w-full min-w-[30rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-line bg-charcoal/50">
                <th scope="col" className="px-4 py-3 text-left text-[0.68rem] uppercase tracking-[0.14em] text-gold">
                  Key
                </th>
                <th scope="col" className="px-4 py-3 text-left text-[0.68rem] uppercase tracking-[0.14em] text-gold">
                  Purpose
                </th>
                <th scope="col" className="px-4 py-3 text-left text-[0.68rem] uppercase tracking-[0.14em] text-gold">
                  Lifetime
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-line/60">
                <td className="px-4 py-3 font-mono text-xs text-cream">cbm.cart.v1</td>
                <td className="px-4 py-3">Keeps your cart between visits</td>
                <td className="px-4 py-3">Until cleared</td>
              </tr>
              <tr className="border-b border-line/60">
                <td className="px-4 py-3 font-mono text-xs text-cream">cbm.customizer.v1</td>
                <td className="px-4 py-3">Saves your in-progress custom design</td>
                <td className="px-4 py-3">Until cleared</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-mono text-xs text-cream">cbm.orders.v1</td>
                <td className="px-4 py-3">Shows your order confirmation screen</td>
                <td className="px-4 py-3">Until the tab is closed</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          These stay on your device. Clearing your browser&apos;s site data removes them, which also
          empties your cart and any saved design. Our payment processor may set its own cookies on
          the secure card fields to protect the payment.
        </p>
      </>
    ),
  },
  {
    id: 'protection',
    title: 'How we protect your information',
    body: (
      <>
        <PolicyList
          items={[
            'The whole website is served over HTTPS, so information you enter is encrypted in transit.',
            'Card details go directly to NMI through secure hosted fields and are never stored on this website.',
            'Order totals are recalculated on our server from our own price list before any card is charged.',
            'Checkout attempts are rate-limited, and card security-code mismatches are automatically reversed, to guard against card fraud.',
            'Access to order information is limited to the people who need it to fulfil and support your order.',
          ]}
        />
        <p>
          No method of transmission over the internet is completely secure. Please never send card
          numbers, passwords or identity documents to us by email.
        </p>
      </>
    ),
  },
  {
    id: 'retention',
    title: 'How long we keep information',
    body: (
      <p>
        Order and payment records are kept for as long as needed to fulfil your order, handle
        returns, refunds and chargebacks, and meet our accounting and tax obligations. Emails you
        send us are kept for as long as needed to resolve your enquiry. Artwork files are used only
        to produce your order.
      </p>
    ),
  },
  {
    id: 'children',
    title: 'Children',
    body: (
      <p>
        This website is not directed at children under 13, and we do not knowingly collect personal
        information from them. Orders must be placed by an adult able to enter into a contract.
      </p>
    ),
  },
  {
    id: 'rights',
    title: 'Your rights',
    body: (
      <>
        <p>Regarding information you have given us, you can ask to:</p>
        <PolicyList
          items={[
            'See what information we hold about you and your orders.',
            'Have inaccurate details corrected.',
            'Have your information deleted, where we are not required to keep it for legal, tax or accounting reasons.',
            'Ask a question about how your information has been handled.',
          ]}
        />
        <p>
          To make a request, contact us using the details below. We do not send marketing emails, so
          there is nothing to unsubscribe from.
        </p>
      </>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    body: (
      <p>
        We may update this policy as our services change. The date at the top of this page shows when
        it was last revised.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact about privacy',
    body: (
      <>
        <p>Questions about this policy, or a request about your information:</p>
        <PolicyList
          items={[
            <>Business: {BRAND.legalName}</>,
            <>Address: {ADDRESS}</>,
            <>
              Email:{' '}
              <a href={`mailto:${CONTACT.email}`} className="text-gold hover:text-champagne">
                {CONTACT.email}
              </a>
            </>,
            <>Phone: {CONTACT.phoneDisplay}</>,
          ]}
        />
        <p>{CONTACT.responseTime}</p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage
      breadcrumb="Privacy Policy"
      eyebrow="Your information"
      title="Privacy Policy"
      description="What information we collect, how it is used and protected, who it is shared with, and the choices you have."
      sections={SECTIONS}
    />
  );
}
