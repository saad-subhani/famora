import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Terms of Service | Famora Marketing",
  description: "Read the terms that apply to using Famora Marketing's website and services.",
};

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-black text-white font-general selection:bg-accent-electric selection:text-white">
      <Navbar />

      <main className="pt-40 pb-24 container mx-auto px-6 max-w-4xl">
        <div className="prose prose-invert prose-lg max-w-none">
          <h1 className="text-4xl md:text-5xl font-medium mb-12">Terms of Service</h1>
          <p className="text-white/60 mb-8">Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>

          <section className="mb-12">
            <h2 className="text-2xl font-medium text-white mb-4">1. Agreement to Terms</h2>
            <p className="text-white/70 leading-relaxed">
              These Terms of Service constitute a legally binding agreement made between you, whether personally or on behalf of an entity ("you") and Famora Marketing ("Company", "we", "us", or "our"),
              concerning your access to and use of our website and any services we provide to you.
              By accessing our services, you agree that you have read, understood, and agreed to be bound by all of these Terms of Service.
            </p>
          </section>

          <section className="mb-12">
          <h2 className="text-2xl font-medium text-white mb-4">2. Our Services</h2>
            <p className="text-white/70 leading-relaxed mb-4">
              Famora Marketing provides creative, marketing, brand, and digital services. The scope, timing, deliverables, fees, and any project-specific terms are agreed with each client before work begins.
            </p>
            <ul className="list-disc pl-6 space-y-2 text-white/70">
              <li><strong>Project scope:</strong> Changes to agreed work may affect fees and timelines and should be approved by both parties.</li>
              <li><strong>Client materials:</strong> You are responsible for having the rights needed to provide materials and instructions for a project.</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-medium text-white mb-4">3. User Representations</h2>
            <p className="text-white/70 leading-relaxed mb-4">
              By using our Site and Services, you represent and warrant that:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-white/70">
              <li>All registration information you submit will be true, accurate, current, and complete.</li>
              <li>You will maintain the accuracy of such information and promptly update it as necessary.</li>
              <li>You have the legal capacity and you agree to comply with these Terms of Service.</li>
              <li>You will not access the Site through automated or non-human means (e.g., scraping), unless permitted by us in writing.</li>
              <li>You will not use the Site or our Services for any illegal or unauthorized purpose.</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-medium text-white mb-4">4. Intellectual Property Rights</h2>
            <p className="text-white/70 leading-relaxed">
              Unless otherwise indicated, the Site and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site
              (collectively, the "Content") and the trademarks, service marks, and logos contained therein are owned or controlled by us or licensed to us,
              and are protected by copyright and trademark laws.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-medium text-white mb-4">5. Modifications and Interruptions</h2>
            <p className="text-white/70 leading-relaxed">
              We reserve the right to change, modify, or remove the contents of the Site at any time or for any reason at our sole discretion without notice.
              We cannot guarantee the Site will be available at all times. We may experience hardware, software, or other problems or need to perform maintenance related to the Site, resulting in interruptions, delays, or errors.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-medium text-white mb-4">6. Governing Law</h2>
            <p className="text-white/70 leading-relaxed">
              Any project-specific agreement between Famora Marketing and a client will identify the terms that apply to that work. These website terms do not replace any signed project agreement.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-medium text-white mb-4">7. Contact Information</h2>
            <p className="text-white/70 leading-relaxed">
              In order to resolve a complaint regarding the Site or to receive further information regarding use of the Site, please contact us at: <br/><br/>
              <strong>Email:</strong> hello@famoramarketing.com
            </p>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}
