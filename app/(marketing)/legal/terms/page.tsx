import type { Metadata } from "next";
import Link from 'next/link';

export const metadata: Metadata = {
  title: "Terms of Service - Digikraal",
  description: "Terms of service for Digikraal livestock management platform.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <h1 className="text-4xl font-bold text-slate-900 mb-8">Terms of Service</h1>
      
      <div className="prose prose-slate max-w-none space-y-6 text-slate-700">
        <section>
          <p className="text-lg text-slate-600">
            <strong>Last updated:</strong> {new Date().toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
          <p>
            Please read these Terms of Service (&quot;Terms&quot;) carefully before using Digikraal&apos;s website, 
            products, and services (collectively, the &quot;Service&quot;). By accessing or using our Service, 
            you agree to be bound by these Terms.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">1. Acceptance of Terms</h2>
          <p>
            By accessing or using Digikraal&apos;s Service, you acknowledge that you have read, understood, 
            and agree to be bound by these Terms and our Privacy Policy. If you do not agree to these Terms, 
            you may not use our Service.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">2. Description of Service</h2>
          <p>
            Digikraal provides livestock tracking, virtual fencing, health monitoring, and related 
            agricultural technology services. Our Service includes hardware products (smart collars, 
            gateways, fence nodes, drones), software platforms, mobile applications, and cloud services.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">3. Account Registration</h2>
          <p>To use certain features of our Service, you must:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Create an account with accurate and complete information</li>
            <li>Maintain the security of your account credentials</li>
            <li>Notify us immediately of any unauthorized access</li>
            <li>Be at least 18 years old or have parental consent</li>
            <li>Comply with all applicable laws and regulations</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">4. Use of Service</h2>
          <h3 className="text-xl font-semibold text-slate-900 mb-3">Permitted Use</h3>
          <p>You may use our Service for lawful purposes related to livestock management and agricultural operations.</p>

          <h3 className="text-xl font-semibold text-slate-900 mb-3 mt-6">Prohibited Activities</h3>
          <p>You agree not to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Violate any applicable laws or regulations</li>
            <li>Infringe upon intellectual property rights</li>
            <li>Interfere with or disrupt the Service</li>
            <li>Attempt to gain unauthorized access to systems or data</li>
            <li>Use the Service for any illegal or unauthorized purpose</li>
            <li>Reverse engineer, decompile, or disassemble our products</li>
            <li>Resell or redistribute our products without authorization</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">5. Hardware and Products</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Hardware products are subject to warranty terms provided at purchase</li>
            <li>You are responsible for proper installation, use, and maintenance</li>
            <li>Modifications to hardware may void warranties</li>
            <li>Products must be used in accordance with provided documentation</li>
            <li>Digikraal is not liable for damage caused by misuse or improper installation</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">6. Software and Intellectual Property</h2>
          <p>
            All software, content, trademarks, and intellectual property associated with Digikraal are 
            owned by Digikraal or its licensors. You are granted a limited, non-exclusive, non-transferable 
            license to use the Service for its intended purpose.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">7. Payment and Billing</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Fees are as specified in your service agreement or subscription plan</li>
            <li>Payment is due according to the billing schedule</li>
            <li>We reserve the right to change pricing with advance notice</li>
            <li>Refunds are subject to our refund policy</li>
            <li>Failure to pay may result in service suspension or termination</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">8. Service Availability</h2>
          <p>
            While we strive for high availability, we do not guarantee uninterrupted or error-free service. 
            The Service may be unavailable due to maintenance, technical issues, or circumstances beyond our control.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">9. Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by law, Digikraal shall not be liable for any indirect, incidental, 
            special, consequential, or punitive damages, including but not limited to loss of profits, data, 
            livestock, or business opportunities, arising from your use of the Service.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">10. Indemnification</h2>
          <p>
            You agree to indemnify and hold Digikraal harmless from any claims, damages, losses, liabilities, 
            and expenses arising from your use of the Service, violation of these Terms, or infringement of 
            any rights of another party.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">11. Termination</h2>
          <p>
            We may suspend or terminate your access to the Service at any time, with or without cause or notice, 
            for any reason including violation of these Terms. You may terminate your account at any time by 
            contacting us.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">12. Governing Law</h2>
          <p>
            These Terms shall be governed by and construed in accordance with the laws of South Africa. Any 
            disputes shall be subject to the exclusive jurisdiction of the courts of South Africa.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">13. Changes to Terms</h2>
          <p>
            We reserve the right to modify these Terms at any time. Material changes will be notified through 
            the Service or via email. Continued use of the Service after changes constitutes acceptance of 
            the modified Terms.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">14. Contact Information</h2>
          <p>
            For questions about these Terms, please contact us:
          </p>
          <div className="mt-4 space-y-2">
            <p>
              <strong>Email:</strong>{' '}
              <a href="mailto:legal@digikraal.com" className="text-green-600 hover:text-green-700">
                legal@digikraal.com
              </a>
            </p>
            <p>
              <strong>Phone:</strong> +27 12 345 6789
            </p>
            <p>
              <strong>Address:</strong> Pretoria, South Africa
            </p>
          </div>
        </section>
      </div>

      <div className="mt-12">
        <Link
          href="/"
          className="text-green-600 hover:text-green-700 font-medium"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}


