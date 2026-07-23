import LegalPage from '../components/common/LegalPage';

export default function Terms() {
  return (
    <LegalPage eyebrow="Legal" title="Terms of Service">
      <p>
        By using this website or placing an order through it, you agree to the following simple terms.
        Menu prices are shown in Indian Rupees and may change without prior notice to reflect ingredient
        costs.
      </p>
      <p>
        Orders placed through WhatsApp are confirmed directly by our team before preparation begins.
        We reserve the right to decline an order if an item is unavailable at that time.
      </p>
      <p>
        Accounts created on this site are for a smoother ordering experience and do not store payment
        information — all payments are handled in person or via WhatsApp at the time of pickup.
      </p>
      <p className="text-xs text-espresso/50">This is placeholder terms text for a student portfolio project and is not legal advice.</p>
    </LegalPage>
  );
}
