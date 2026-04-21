import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "App Privacy Policy | Marketplace Aid",
  description:
    "Privacy policy for Marketplace Aid mobile applications available on Google Play Store and Apple App Store.",
};

const effectiveDate = "January 1, 2025";
const appName = "Marketplace Aid";
const contactEmail = "hello@marketplaceaid.com";
const companyAddress =
  "1007, 1008, RK Iconic, 150ft Ring Road, Rajkot – 360006, Gujarat, India";
const phone = "+91 74053 37635";

const sections = [
  {
    title: "1. Introduction",
    body: [
      `${appName} (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) operates the ${appName} mobile application (the &ldquo;App&rdquo;). This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our App available on Google Play Store and Apple App Store.`,
      "By downloading, accessing, or using our App, you agree to the collection and use of information in accordance with this policy. If you do not agree with the terms of this Privacy Policy, please do not use our App.",
    ],
  },
  {
    title: "2. Information We Collect",
    body: [
      "We collect several types of information to provide and improve our App and services.",
    ],
    subsections: [
      {
        heading: "a. Personal Information You Provide",
        items: [
          "Name, email address, and phone number (when you register or contact us)",
          "Billing information and address (if you make in-app purchases)",
          "Profile information you voluntarily provide",
          "Communication data (messages, feedback, support requests)",
        ],
      },
      {
        heading: "b. Information Collected Automatically",
        items: [
          "Device information: device model, operating system, unique device identifiers (UDID, IMEI, Advertising ID)",
          "Log data: IP address, app version, access times, features used, crashes, and performance data",
          "Usage analytics: screens viewed, time spent in the App, interaction patterns",
          "Network information: connection type, carrier, mobile country code",
        ],
      },
      {
        heading: "c. Permissions We May Request",
        items: [
          "Camera: to capture and upload photos or scan QR codes (only when you use these features)",
          "Storage / Media: to access photos and files for uploads or downloads",
          "Location: to provide location-based services (only with your explicit consent)",
          "Notifications: to send important updates and alerts",
          "Contacts: to enable features requiring contact selection (only when used)",
          "Microphone: for voice features (only when actively used)",
        ],
      },
      {
        heading: "d. Information We Do NOT Collect",
        items: [
          "We do not collect sensitive personal information such as financial account credentials, health data, or government ID numbers unless explicitly required for a specific feature and with your consent.",
          "We do not knowingly collect information from children under 13.",
        ],
      },
    ],
  },
  {
    title: "3. How We Use Your Information",
    body: ["We use the information we collect for the following purposes:"],
    list: [
      "To provide, operate, and maintain the App and its features",
      "To process transactions and send related information (order confirmations, receipts)",
      "To personalize your experience and deliver relevant content",
      "To send service-related announcements, updates, and security alerts",
      "To respond to your inquiries, feedback, and support requests",
      "To analyze app usage, improve features, and fix bugs",
      "To detect, prevent, and address technical or security issues and fraud",
      "To comply with legal obligations and enforce our terms",
    ],
  },
  {
    title: "4. Legal Basis for Processing (GDPR)",
    body: [
      "If you are located in the European Economic Area (EEA) or United Kingdom, we process your personal information based on the following legal grounds:",
    ],
    list: [
      "Consent — when you give us permission to use your information for specific purposes",
      "Contractual necessity — to provide services you requested",
      "Legitimate interests — to operate our business and improve the App",
      "Legal obligation — to comply with applicable laws and regulations",
    ],
  },
  {
    title: "5. Data Sharing and Disclosure",
    body: [
      "We do not sell, rent, or trade your personal information. We may share your information in the following limited circumstances:",
    ],
    subsections: [
      {
        heading: "a. Service Providers",
        items: [
          "Cloud hosting and storage (e.g., Amazon Web Services, Google Cloud, Vercel)",
          "Analytics providers (e.g., Google Analytics, Firebase Analytics)",
          "Crash reporting (e.g., Firebase Crashlytics, Sentry)",
          "Payment processors (e.g., Razorpay, Stripe, Google Play Billing)",
          "Push notification services (e.g., Firebase Cloud Messaging, OneSignal)",
        ],
      },
      {
        heading: "b. Legal Requirements",
        items: [
          "To comply with applicable laws, regulations, or valid legal processes (subpoenas, court orders)",
          "To protect our rights, privacy, safety, or property, or that of our users",
          "In connection with a merger, acquisition, or sale of assets (with continued privacy obligations)",
        ],
      },
      {
        heading: "c. With Your Consent",
        items: [
          "We may share information for other purposes with your explicit consent.",
        ],
      },
    ],
  },
  {
    title: "6. Third-Party SDKs and Services",
    body: [
      "Our App integrates with trusted third-party services. Each has its own privacy policy governing how they handle data:",
    ],
    list: [
      "Google Firebase (Analytics, Crashlytics, Cloud Messaging) — https://firebase.google.com/support/privacy",
      "Google Analytics — https://policies.google.com/privacy",
      "Google AdMob (if applicable for ads) — https://policies.google.com/privacy",
      "Meta (Facebook) SDK (if applicable) — https://www.facebook.com/privacy/policy",
      "Payment processors (if applicable) — refer to their respective privacy policies",
    ],
  },
  {
    title: "7. Data Security",
    body: [
      "We implement industry-standard security measures to protect your information, including:",
    ],
    list: [
      "Encryption of data in transit using TLS/SSL",
      "Encryption of sensitive data at rest",
      "Secure authentication mechanisms",
      "Regular security audits and updates",
      "Restricted access controls to production data",
    ],
    extra: [
      "However, no method of transmission over the Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your information, we cannot guarantee its absolute security.",
    ],
  },
  {
    title: "8. Data Retention",
    body: [
      `We retain your personal information only for as long as necessary to fulfill the purposes outlined in this Privacy Policy, comply with legal obligations, resolve disputes, and enforce our agreements.`,
      "Account data is retained for as long as your account is active. You may request deletion at any time by contacting us.",
      "Anonymized analytics data may be retained indefinitely for business insights.",
    ],
  },
  {
    title: "9. Your Rights and Choices",
    body: [
      "Depending on your location, you may have the following rights regarding your personal information:",
    ],
    list: [
      "Access — request a copy of the personal information we hold about you",
      "Correction — request correction of inaccurate or incomplete data",
      "Deletion — request deletion of your personal information (subject to legal retention requirements)",
      "Portability — request your data in a structured, machine-readable format",
      "Objection — object to our processing of your information",
      "Restriction — request restriction of processing in certain circumstances",
      "Withdraw consent — where processing is based on consent",
    ],
    extra: [
      `To exercise any of these rights, contact us at ${contactEmail}. We will respond within 30 days. You may also manage app permissions directly in your device settings.`,
      `Account deletion: You can request deletion of your account and associated data by emailing ${contactEmail} with the subject line &ldquo;Delete My Account.&rdquo;`,
    ],
  },
  {
    title: "10. Children's Privacy",
    body: [
      "Our App is not directed to children under the age of 13 (or 16 in the EEA). We do not knowingly collect personal information from children. If you are a parent or guardian and believe your child has provided us with personal information, please contact us immediately so we can delete the information and terminate the account.",
    ],
  },
  {
    title: "11. International Data Transfers",
    body: [
      "Your information may be transferred to — and maintained on — servers located outside of your state, province, country, or governmental jurisdiction where data protection laws may differ. By using the App, you consent to this transfer. We ensure that appropriate safeguards are in place for such transfers in accordance with applicable law.",
    ],
  },
  {
    title: "12. Advertising and Analytics",
    body: [
      "We may use advertising identifiers (such as Google Advertising ID) and analytics to understand how users interact with our App and to deliver relevant content.",
      "You can reset or limit ad tracking in your device settings:",
    ],
    list: [
      "Android: Settings → Google → Ads → Reset advertising ID / Opt out of Ads Personalization",
      "iOS: Settings → Privacy & Security → Tracking / Apple Advertising",
    ],
  },
  {
    title: "13. Push Notifications",
    body: [
      "We may send push notifications for service updates, promotional offers, and important alerts. You can disable push notifications at any time through your device settings.",
    ],
  },
  {
    title: "14. Changes to This Privacy Policy",
    body: [
      "We may update our Privacy Policy from time to time. We will notify you of any changes by:",
    ],
    list: [
      "Posting the new Privacy Policy on this page with a revised &ldquo;Last Updated&rdquo; date",
      "Sending an in-app notification for material changes",
      "Requesting your acceptance for significant updates",
    ],
    extra: [
      "You are advised to review this Privacy Policy periodically. Continued use of the App after changes constitutes your acceptance of the updated policy.",
    ],
  },
  {
    title: "15. Third-Party Links",
    body: [
      "Our App may contain links to third-party websites or services. We are not responsible for the privacy practices or content of these third parties. We encourage you to review the privacy policies of any third-party services you use.",
    ],
  },
  {
    title: "16. Governing Law",
    body: [
      "This Privacy Policy is governed by the laws of India, without regard to its conflict of law principles. Any disputes arising from this policy shall be subject to the exclusive jurisdiction of the courts in Rajkot, Gujarat, India.",
    ],
  },
  {
    title: "17. Contact Us",
    body: [
      "If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:",
    ],
    contact: true,
  },
];

export default function AppPrivacyPage() {
  return (
    <div className="min-h-screen pt-24">
      <section className="section-padding !py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-accent-600/10 rounded-full blur-3xl" />
        </div>
        <div className="relative container-custom mx-auto text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-accent-400 mb-4">
            — Mobile App Legal
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.05] text-balance mb-4">
            App Privacy <em className="text-accent-400 font-light">Policy</em>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto mb-2">
            Privacy policy applicable to our mobile applications distributed via Google Play Store
            and Apple App Store.
          </p>
          <p className="text-gray-500 text-sm">Effective Date: {effectiveDate}</p>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          {/* Intro card */}
          <div className="card-dark p-8 lg:p-12 mb-10">
            <p className="text-gray-300 leading-relaxed">
              This App Privacy Policy is specifically designed for our mobile application and
              complies with the requirements of{" "}
              <span className="text-white font-semibold">Google Play Store</span>,{" "}
              <span className="text-white font-semibold">Apple App Store</span>, GDPR, CCPA, and
              applicable Indian data protection laws (including the Digital Personal Data
              Protection Act, 2023).
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-8">
            {sections.map((s) => (
              <div key={s.title} className="card-dark p-8 lg:p-10">
                <h2 className="text-xl lg:text-2xl font-bold text-white mb-5">{s.title}</h2>

                {s.body?.map((p, i) => (
                  <p
                    key={`body-${i}`}
                    className="text-gray-300 leading-relaxed mb-4 last:mb-0"
                    dangerouslySetInnerHTML={{ __html: p }}
                  />
                ))}

                {s.subsections && (
                  <div className="space-y-6 mt-5">
                    {s.subsections.map((sub) => (
                      <div key={sub.heading}>
                        <h3 className="text-base lg:text-lg font-semibold text-accent-400 mb-3">
                          {sub.heading}
                        </h3>
                        <ul className="space-y-2 ml-4">
                          {sub.items.map((item, idx) => (
                            <li
                              key={idx}
                              className="text-gray-300 leading-relaxed list-disc marker:text-accent-400"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                {s.list && (
                  <ul className="space-y-2 ml-4 mt-2">
                    {s.list.map((item, idx) => (
                      <li
                        key={idx}
                        className="text-gray-300 leading-relaxed list-disc marker:text-accent-400"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}

                {s.extra?.map((p, i) => (
                  <p
                    key={`extra-${i}`}
                    className="text-gray-300 leading-relaxed mt-4"
                    dangerouslySetInnerHTML={{ __html: p }}
                  />
                ))}

                {s.contact && (
                  <div className="mt-4 space-y-3">
                    <div className="flex items-start gap-2">
                      <span className="text-accent-400 font-semibold min-w-[80px]">Email:</span>
                      <a
                        href={`mailto:${contactEmail}`}
                        className="text-white hover:text-accent-400 transition"
                      >
                        {contactEmail}
                      </a>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-accent-400 font-semibold min-w-[80px]">Phone:</span>
                      <a
                        href={`tel:+917405337635`}
                        className="text-white hover:text-accent-400 transition"
                      >
                        {phone}
                      </a>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-accent-400 font-semibold min-w-[80px]">Address:</span>
                      <span className="text-white">{companyAddress}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-accent-400 font-semibold min-w-[80px]">Website:</span>
                      <a
                        href="https://marketplaceaid.com"
                        className="text-white hover:text-accent-400 transition"
                      >
                        https://marketplaceaid.com
                      </a>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Footer note */}
          <div className="mt-10 text-center text-sm text-gray-500">
            Last Updated: {effectiveDate} · Version 1.0
          </div>
        </div>
      </section>
    </div>
  );
}
