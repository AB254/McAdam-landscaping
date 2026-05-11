import Navbar from '@/components/public/Navbar'
import Footer from '@/components/public/Footer'

export default function PrivacyPolicyPage() {
  return (
    <main>
      <Navbar />

      <section className="pt-32 pb-20 bg-cream">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-charcoal mb-4">
            Privacy Policy
          </h1>
          <p className="text-stone text-sm mb-12">
            Last updated: January 1, 2026
          </p>

          <div className="prose prose-stone max-w-none space-y-8 text-stone leading-relaxed">
            <section>
              <h2 className="font-display text-2xl font-bold text-charcoal mb-3">
                Information We Collect
              </h2>
              <p>
                When you contact us through our website, request a consultation, or use our services,
                we may collect personal information including your name, email address, phone number,
                mailing address, and details about your property or project.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-charcoal mb-3">
                How We Use Your Information
              </h2>
              <p>We use the information we collect to:</p>
              <ul className="list-disc pl-6 space-y-2 mt-3">
                <li>Respond to your inquiries and provide requested services</li>
                <li>Schedule consultations, estimates, and service appointments</li>
                <li>Send project updates and service-related communications</li>
                <li>Improve our website and customer experience</li>
                <li>Comply with legal obligations</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-charcoal mb-3">
                Information Sharing
              </h2>
              <p>
                We do not sell, trade, or rent your personal information to third parties.
                We may share information with trusted service providers who assist us in operating
                our website or conducting our business, provided they agree to keep your information
                confidential.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-charcoal mb-3">
                Cookies and Tracking
              </h2>
              <p>
                Our website may use cookies to enhance your browsing experience. You can choose
                to disable cookies through your browser settings, though this may affect some
                website functionality.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-charcoal mb-3">
                Data Security
              </h2>
              <p>
                We implement reasonable security measures to protect your personal information
                from unauthorized access, alteration, disclosure, or destruction. However, no
                method of internet transmission or electronic storage is completely secure.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-charcoal mb-3">
                Your Rights
              </h2>
              <p>
                You may request access to, correction of, or deletion of your personal information
                at any time by contacting us. We will respond to your request within a reasonable
                timeframe.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-charcoal mb-3">
                Changes to This Policy
              </h2>
              <p>
                We may update this Privacy Policy from time to time. Any changes will be posted on
                this page with an updated revision date.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-charcoal mb-3">
                Contact Us
              </h2>
              <p>
                If you have questions about this Privacy Policy, please contact us at{' '}
                <a href="tel:7087712299" className="text-forest hover:text-pine transition-colors">
                  (708) 771-2299
                </a>{' '}
                or visit our{' '}
                <a href="/contact" className="text-forest hover:text-pine transition-colors">
                  contact page
                </a>.
              </p>
            </section>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
