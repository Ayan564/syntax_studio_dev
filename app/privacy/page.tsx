export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen px-6 md:px-12 pt-24 md:pt-28 pb-24 max-w-4xl mx-auto">
      <div className="mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white mb-4">
          Privacy Policy
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400">
          Last updated:{" "}
          {new Date().toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
          })}
        </p>
      </div>

      <div className="space-y-10 text-zinc-600 dark:text-zinc-300 leading-relaxed">
        <section>
          <p className="text-lg">
            SynthetixStudio ("we", "our", or "us"), a brand wholly owned and
            operated by <strong>Runtime Technologies</strong> (an MSME
            Registered Enterprise in India), respects your privacy and is
            committed to protecting your personal data. This Privacy Policy
            explains how we collect, use, disclose, and safeguard your
            information when you visit our website (synthetixstudiodev.com) or
            engage with our software engineering and design services.
          </p>
          <p className="mt-4">
            Please read this privacy policy carefully. If you do not agree with
            the terms of this privacy policy, please do not access the site.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">
            1. Information We Collect
          </h2>
          <p className="mb-4">
            We may collect information about you in a variety of ways, primarily
            depending on how you interact with our website and our team:
          </p>
          <ul className="list-disc pl-6 space-y-3">
            <li>
              <strong className="text-zinc-800 dark:text-zinc-200">
                Personal Data:
              </strong>{" "}
              Personally identifiable information, such as your name, email
              address, telephone number, and company details, that you
              voluntarily give to us when you fill out contact forms, request a
              project quote, or initiate a consultation.
            </li>
            <li>
              <strong className="text-zinc-800 dark:text-zinc-200">
                Project Data:
              </strong>{" "}
              Information, specifications, business requirements, and
              proprietary data you share with us to help us estimate, architect,
              or develop your requested software solutions.
            </li>
            <li>
              <strong className="text-zinc-800 dark:text-zinc-200">
                Derivative Data:
              </strong>{" "}
              Information our servers automatically collect when you access the
              site, such as your IP address, browser type, operating system,
              access times, and the pages you have viewed directly before and
              after accessing the Site.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">
            2. How We Use Your Information
          </h2>
          <p className="mb-4">
            Having accurate information about you permits us to provide you with
            a smooth, efficient, and customized experience. Specifically, we may
            use information collected about you via the site to:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Deliver targeted project proposals, architecture outlines, and
              financial quotes.
            </li>
            <li>Respond to product and customer service requests.</li>
            <li>
              Administer client onboarding, project management, and final
              product delivery.
            </li>
            <li>
              Compile anonymous statistical data and analysis for use internally
              to improve our agency's web presence.
            </li>
            <li>
              Notify you of updates to our agency services, pricing, or terms.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">
            3. Third-Party Data Processing
          </h2>
          <p>
            We do not sell, trade, or otherwise transfer your Personally
            Identifiable Information to outside parties without your consent,
            except to trusted third parties who assist us in operating our
            website, conducting our business, or servicing you.
          </p>
          <p className="mt-4">
            Notably, we utilize <strong>Web3Forms</strong> to securely process
            contact inquiries from our website. Data submitted through our
            contact forms is transmitted via Web3Forms' secure APIs directly to
            our administrative email (info@synthetixstudiodev.com). We encourage
            you to review the privacy policies of our third-party infrastructure
            providers.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">
            4. Data Security
          </h2>
          <p>
            We use administrative, technical, and physical security measures to
            help protect your personal information. While we have taken
            reasonable steps to secure the personal information you provide to
            us, please be aware that despite our efforts, no security measures
            are perfect or impenetrable, and no method of data transmission can
            be guaranteed against any interception or other type of misuse.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">
            5. Contact Us
          </h2>
          <p>
            If you have questions or comments about this Privacy Policy, our
            data collection practices, or wish to request the deletion of your
            data from our systems, please contact us at:
          </p>
          <div className="mt-4 p-6 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl">
            <p className="font-medium text-zinc-900 dark:text-white">
              SynthetixStudio
            </p>
            <p className="text-sm mt-1">
              A brand of Runtime Technologies (MSME)
            </p>
            <p className="text-sm mt-1">Kolkata, India</p>
            <a
              href="mailto:info@synthetixstudiodev.com"
              className="text-emerald-500 hover:text-emerald-600 font-medium mt-4 inline-block transition-colors"
            >
              info@synthetixstudiodev.com
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
