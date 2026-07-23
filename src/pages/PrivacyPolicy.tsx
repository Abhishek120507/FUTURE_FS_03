import LegalPage from '../components/common/LegalPage';

export default function PrivacyPolicy() {
  return (
    <LegalPage eyebrow="Legal" title="Privacy Policy">
      <p>
        Tea &amp; Snacks Spot collects only the details you choose to share with us — such as your name,
        email and phone number when creating an account, or your order details when messaging us on
        WhatsApp. We use this information solely to process orders, respond to enquiries, and improve
        our service.
      </p>
      <p>
        We never sell or share your personal information with third parties for marketing purposes.
        Order conversations happen directly on WhatsApp, subject to WhatsApp's own privacy policy.
      </p>
      <p>
        You can request that we delete any account information we hold by emailing
        hello@teaandsnacksspot.in at any time.
      </p>
      <p className="text-xs text-espresso/50">This is placeholder policy text for a student portfolio project and is not legal advice.</p>
    </LegalPage>
  );
}
