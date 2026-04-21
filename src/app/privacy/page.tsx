import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Marketplace Aid",
  description: "Privacy policy for Marketplace Aid services and website.",
};

const sections = [
  {
    title: "1. Information We Collect",
    body: [
      "We collect information you provide directly to us, such as when you fill out a contact form, subscribe to our newsletter, or engage our services. This may include your name, email address, phone number, company name, and project details.",
      "We also automatically collect certain information about your device and how you interact with our website, including IP address, browser type, pages visited, and referral source. This is typically collected through cookies and analytics tools.",
    ],
  },
  {
    title: "2. How We Use Your Information",
    body: [
      "We use the information we collect to respond to inquiries, deliver contracted services, send service updates, improve our website, and comply with legal obligations.",
      "If you&apos;ve opted in to marketing communications, we may use your email to send occasional newsletters and updates. You can unsubscribe at any time.",
    ],
  },
  {
    title: "3. Information Sharing",
    body: [
      "We do not sell your personal information. We may share data with trusted third-party service providers who help us operate our business (e.g., hosting, email, analytics, payment processing), all under strict confidentiality agreements.",
      "We may disclose information if required by law or to protect our rights, property, or safety, or the rights of others.",
    ],
  },
  {
    title: "4. Cookies & Tracking",
    body: [
      "We use cookies and similar technologies to enhance your browsing experience, analyze website traffic, and personalize content. You can control cookies through your browser settings.",
      "We use third-party analytics services (such as Google Analytics) to understand how users interact with our site. These services may collect data like pages viewed, time on site, and device info.",
    ],
  },
  {
    title: "5. Data Security",
    body: [
      "We implement industry-standard security measures to protect your information, including encryption, secure servers, and access controls. However, no method of transmission over the internet is 100% secure.",
      "In the unlikely event of a data breach affecting your personal information, we will notify you in accordance with applicable laws.",
    ],
  },
  {
    title: "6. Your Rights",
    body: [
      "You have the right to access, correct, or delete your personal information. You can also request that we stop processing your data for marketing purposes.",
      "To exercise these rights, contact us at hello@marketplaceaid.com. We will respond within 30 days.",
    ],
  },
  {
    title: "7. Data Retention",
    body: [
      "We retain personal information for as long as necessary to fulfill the purposes outlined in this policy, comply with legal obligations, and resolve disputes.",
      "Contact form submissions and project-related data are typically retained for the duration of our client relationship plus 3 years for records.",
    ],
  },
  {
    title: "8. International Data Transfers",
    body: [
      "Your information may be transferred to and processed in countries other than your own. We ensure appropriate safeguards are in place to protect your information in accordance with applicable data protection laws.",
    ],
  },
  {
    title: "9. Children&apos;s Privacy",
    body: [
      "Our services are not directed to individuals under 18. We do not knowingly collect personal information from children. If we become aware of such collection, we will take steps to delete that information.",
    ],
  },
  {
    title: "10. Changes to This Policy",
    body: [
      "We may update this privacy policy from time to time. We will notify you of significant changes by posting a notice on our website or sending you an email. Your continued use of our services constitutes acceptance of the updated policy.",
    ],
  },
  {
    title: "11. Contact Us",
    body: [
      "If you have questions about this privacy policy or our data practices, please contact us at hello@marketplaceaid.com.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen pt-24">
      <section className="section-padding !py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-accent-600/10 rounded-full blur-3xl" />
        </div>
        <div className="relative container-custom mx-auto text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-accent-400 mb-4">— Legal</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.05] text-balance mb-4">
            Privacy <em className="text-accent-400 font-light">Policy</em>
          </h1>
          <p className="text-gray-500">Last updated: January 1, 2025</p>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="card-dark p-8 lg:p-12 mb-10">
            <p className="text-gray-300 leading-relaxed">
              Marketplace Aid (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) values
              your privacy. This Privacy Policy explains how we collect, use, and protect your
              information when you visit our website or engage our services.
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
