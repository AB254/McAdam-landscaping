import Navbar from '@/components/public/Navbar'
import Footer from '@/components/public/Footer'

export default function TermsOfServicePage() {
  return (
    <main>
      <Navbar />

      <section className="pt-32 pb-20 bg-cream">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-charcoal mb-4">
            Terms of Service
          </h1>
          <p className="text-stone text-sm mb-12">
            Last updated: January 1, 2026
          </p>

          <div className="prose prose-stone max-w-none space-y-8 text-stone leading-relaxed">
            <section>
              <h2 className="font-display text-2xl font-bold text-charcoal mb-3">
                Agreement to Terms
              </h2>
              <p>
                By accessing or using the McAdam Landscape Professionals website, you agree to be
                bound by these Terms of Service. If you do not agree to these terms, please do not
                use our website.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-charcoal mb-3">
                Services
              </h2>
              <p>
                McAdam Landscape Professionals provides landscaping design, installation, and
                maintenance services. All services are subject to a separate service agreement
                between McAdam Landscape Professionals and the client. Descriptions of services
                on this website are for informational purposes and do not constitute a binding offer.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-charcoal mb-3">
                Estimates and Pricing
              </h2>
              <p>
                Estimates provided through our website or during consultations are non-binding and
                subject to change based on site conditions, material costs, and project scope. Final
                pricing will be confirmed in a written service agreement before work begins.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-charcoal mb-3">
                Intellectual Property
              </h2>
              <p>
                All content on this website — including text, images, logos, designs, and
                photographs — is the property of McAdam Landscape Professionals and is protected
                by copyright and intellectual property laws. You may not reproduce, distribute, or
                use any content without our prior written consent.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-charcoal mb-3">
                Website Use
              </h2>
              <p>You agree not to:</p>
              <ul className="list-disc pl-6 space-y-2 mt-3">
                <li>Use the website for any unlawful purpose</li>
                <li>Attempt to gain unauthorized access to our systems</li>
                <li>Interfere with or disrupt the website&apos;s operation</li>
                <li>Submit false or misleading information through our forms</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-charcoal mb-3">
                Limitation of Liability
              </h2>
              <p>
                McAdam Landscape Professionals shall not be liable for any indirect, incidental,
                or consequential damages arising from your use of this website. Our total liability
                for any claim related to this website shall not exceed the amount you have paid us
                in the preceding twelve months.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-charcoal mb-3">
                Governing Law
              </h2>
              <p>
                These terms are governed by the laws of the State of Illinois. Any disputes arising
                from these terms shall be resolved in the courts of Cook County, Illinois.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-charcoal mb-3">
                Changes to Terms
              </h2>
              <p>
                We reserve the right to modify these terms at any time. Changes take effect
                immediately upon posting to this page. Continued use of the website after changes
                constitutes acceptance of the updated terms.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-charcoal mb-3">
                Contact Us
              </h2>
              <p>
                For questions about these Terms of Service, please contact us at{' '}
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
