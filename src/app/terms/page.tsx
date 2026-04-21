import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | Marketplace Aid",
  description: "Terms of service for engaging Marketplace Aid and using our website.",
};

const sections = [
  {
    title: "1. Acceptance of Terms",
    body: [
      "By accessing or using Marketplace Aid&apos;s website and services, you agree to be bound by these Terms of Service. If you do not agree, please do not use our website or services.",
      "These terms apply to all visitors, clients, and anyone else accessing or using our services.",
    ],
  },
  {
    title: "2. Services",
    body: [
      "Marketplace Aid provides digital services including but not limited to website development, mobile app development, e-commerce development, Amazon listing optimization, Google Ads management, social media marketing, lead management, and brand strategy.",
      "Specific deliverables, timelines, and fees are agreed upon in separate written proposals or Statements of Work (SOW) for each engagement.",
    ],
  },
  {
    title: "3. Payment Terms",
    body: [
      "Unless otherwise specified in the SOW, invoices are due within 15 days of issue. Late payments may be subject to a 1.5% monthly late fee.",
      "For ongoing retainers, payment is due in advance of each service period. We reserve the right to pause services for unpaid invoices after written notice.",
    ],
  },
  {
    title: "4. Intellectual Property",
    body: [
      "Upon full payment, clients own all final deliverables (designs, code, copy, visuals) produced specifically for their project.",
      "We retain rights to any pre-existing tools, frameworks, methodologies, and general know-how used in delivery. We may showcase completed work in our portfolio unless a non-disclosure agreement is in place.",
    ],
  },
  {
    title: "5. Confidentiality",
    body: [
      "We treat all client information as confidential and will not disclose it to third parties without permission, except as required by law or to deliver contracted services.",
      "Mutual non-disclosure agreements are available upon request for sensitive engagements.",
    ],
  },
  {
    title: "6. Warranties & Disclaimers",
    body: [
      "We warrant that our services will be performed with professional care and in accordance with industry standards.",
      "We make no guarantees about specific business outcomes (e.g., sales, traffic, rankings) as these depend on many factors outside our control. Our services are provided &ldquo;as is&rdquo; without warranties of merchantability or fitness for a particular purpose.",
    ],
  },
  {
    title: "7. Limitation of Liability",
    body: [
      "To the maximum extent permitted by law, Marketplace Aid&apos;s total liability for any claim arising out of or relating to our services shall not exceed the total fees paid by the client in the three (3) months preceding the claim.",
      "We are not liable for indirect, incidental, consequential, or punitive damages, including lost profits or business interruption.",
    ],
  },
  {
    title: "8. Client Responsibilities",
    body: [
      "Clients are responsible for providing accurate information, timely feedback, required approvals, and necessary access (domains, accounts, assets) to enable service delivery.",
      "Delays caused by client inaction may extend project timelines and are not grounds for refund.",
    ],
  },
  {
    title: "9. Cancellation & Refunds",
    body: [
      "Fixed-scope projects may be cancelled by either party with written notice. Completed work up to the cancellation date is due and payable.",
      "Monthly retainers may be cancelled with 30 days written notice. Prepaid fees for uncompleted service periods will be refunded.",
    ],
  },
  {
    title: "10. Third-Party Services",
    body: [
      "Our services may integrate with third-party platforms (e.g., Google, Meta, Amazon, Shopify, hosting providers). We are not responsible for the availability, policies, or actions of these third parties.",
      "Client is responsible for any third-party fees (ad spend, platform subscriptions, hosting) unless explicitly included in the SOW.",
    ],
  },
  {
    title: "11. Governing Law",
    body: [
      "These terms are governed by the laws of India without regard to its conflict of laws principles. Any disputes shall be resolved in the courts of Rajkot, Gujarat, India.",
    ],
  },
  {
    title: "12. Changes to Terms",
    body: [
      "We may update these Terms of Service from time to time. Continued use of our services after changes constitutes acceptance of the updated terms.",
    ],
  },
  {
    title: "13. Contact",
    body: [
      "Questions about these terms? Contact us at hello@marketplaceaid.com.",
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="min-h-screen pt-24">
      <section className="section-padding !py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-accent-600/10 rounded-full blur-3xl" />
        </div>
        <div className="relative container-custom mx-auto text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-accent-400 mb-4">— Legal</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.05] text-balance mb-4">
            Terms of <em className="text-accent-400 font-light">Service</em>
          </h1>
          <p className="text-gray-500">Last updated: January 1, 2025</p>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="card-dark p-8 lg:p-12 mb-10">
            <p className="text-gray-300 leading-relaxed">
              These Terms of Service govern your use of Marketplace Aid&apos;s website and
              services. Please read them carefully. By engaging our services, you agree to these
              terms.
            </p>
          </div>

          <div className="space-y-8">
            {sections.map((s) => (
              <div key={s.title} className="card-dark p-8 lg:p-10">
                <h2 className="text-xl lg:text-2xl font-bold text-white mb-5">{s.title}</h2>
                <div className="space-y-4">
                  {s.body.map((p, i) => (
                    <p key={i} className="text-gray-300 leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
