"use client";

const items = [
  "Website Development",
  "App Development",
  "E-Commerce",
  "Amazon Listings",
  "Google Ads",
  "Social Media",
  "SEO",
  "Lead Management",
  "Brand Strategy",
  "Performance Max",
];

export default function Marquee() {
  return (
    <section className="border-y border-white/[0.06] overflow-hidden bg-dark-900/50">
      <div className="relative flex overflow-x-hidden py-6">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...items, ...items].map((item, i) => (
            <div key={i} className="mx-8 flex items-center gap-8">
              <span className="text-2xl sm:text-3xl font-medium text-white/40 hover:text-accent-400 transition-colors">
                {item}
              </span>
              <span className="text-2xl text-accent-400">✦</span>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </section>
  );
}
