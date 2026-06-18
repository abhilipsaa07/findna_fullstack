import Navbar from "@/app/components/landing/Navbar";
import HeroSection from "@/app/components/landing/HeroSection";
import HowItWorks from "@/app/components/landing/HowItWorks";
import FeatureGrid from "@/app/components/landing/FeatureGrid";
import SocialProof from "@/app/components/landing/SocialProof";
import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <HowItWorks />
      <FeatureGrid />
      <SocialProof />

      {/* CTA */}
      <section className="py-36 text-center" style={{ background: "#071424" }}>
        <div className="max-w-2xl mx-auto px-8">
          <div className="label-overline mb-6">Get Started</div>
          <h2 className="text-white mb-6">
            Decode Your{" "}
            <span className="gradient-text">Financial DNA</span>{" "}
            Today.
          </h2>
          <p className="text-slate-400 mb-12" style={{ fontSize: "1.1rem" }}>
            7 minutes. 47 behavioral signals. One score that changes everything.
          </p>
          <Link href="/onboarding">
            <button className="btn-primary" style={{ padding: "16px 40px", fontSize: "1rem" }}>
              Start Free Analysis →
            </button>
          </Link>
          <p className="text-slate-600 mt-5" style={{ fontSize: "0.8rem" }}>
            No sign-up required. Data stays on your device.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="py-8"
        style={{ borderTop: "1px solid rgba(78,242,194,0.06)" }}
      >
        <div className="max-w-6xl mx-auto px-8 flex items-center justify-between">
          <span className="font-black" style={{ color: "#4EF2C2", fontSize: "0.95rem" }}>FinDNA</span>
          <span className="text-slate-600" style={{ fontSize: "0.8rem" }}>© 2025 FinDNA. AI Financial DNA Engine.</span>
          <span className="text-slate-700" style={{ fontSize: "0.75rem", fontFamily: "monospace" }}>v2.4.0</span>
        </div>
      </footer>
    </main>
  );
}
