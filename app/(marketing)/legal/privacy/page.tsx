import type { Metadata } from "next";
import Link from 'next/link';

export const metadata: Metadata = {
  title: "Privacy Policy - Digikraal",
  description: "Privacy policy for Digikraal livestock management platform. Learn how we collect, use, and protect your data.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <h1 className="text-4xl font-bold text-slate-900 mb-8">Privacy Policy</h1>
      
      <div className="prose prose-slate max-w-none space-y-6 text-slate-700">
        <section>
          <p className="text-lg text-slate-600">
            <strong>Last updated:</strong> {new Date().toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
          <p>
            Digikraal (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy 
            explains how we collect, use, disclose, and safeguard your information when you use our website, 
            products, and services.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Information We Collect</h2>
          <h3 className="text-xl font-semibold text-slate-900 mb-3">Personal Information</h3>
          <p>We may collect personal information that you provide to us, including:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Name and contact information (email, phone, address)</li>
            <li>Farm and business information</li>
            <li>Payment and billing information</li>
            <li>Account credentials</li>
            <li>Communication preferences</li>
          </ul>

          <h3 className="text-xl font-semibold text-slate-900 mb-3 mt-6">Livestock and Farm Data</h3>
          <p>When using our products, we collect:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Livestock location and tracking data</li>
            <li>Health monitoring metrics</li>
            <li>Fence event and boundary data</li>
            <li>Pasture utilization information</li>
            <li>Alert and notification data</li>
          </ul>

          <h3 className="text-xl font-semibold text-slate-900 mb-3 mt-6">Technical Information</h3>
          <p>We automatically collect certain technical information, including:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Device information and identifiers</li>
            <li>IP addresses and network information</li>
            <li>Usage data and analytics</li>
            <li>System logs and error reports</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">How We Use Your Information</h2>
          <p>We use the collected information for the following purposes:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Providing and maintaining our services</li>
            <li>Processing transactions and managing accounts</li>
            <li>Delivering livestock tracking and monitoring features</li>
            <li>Sending alerts, notifications, and updates</li>
            <li>Improving our products and services</li>
            <li>Customer support and communication</li>
            <li>Compliance with legal obligations</li>
            <li>Preventing fraud and ensuring security</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Data Sharing and Disclosure</h2>
          <p>We do not sell your personal information. We may share your information in the following circumstances:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Service Providers:</strong> With trusted third-party service providers who assist in operating our services</li>
            <li><strong>Legal Requirements:</strong> When required by law or to protect our rights and safety</li>
            <li><strong>Business Transfers:</strong> In connection with mergers, acquisitions, or asset sales</li>
            <li><strong>With Your Consent:</strong> When you explicitly authorize us to share information</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Data Security</h2>
          <p>
            We implement appropriate technical and organizational security measures to protect your information 
            against unauthorized access, alteration, disclosure, or destruction. However, no method of 
            transmission over the internet or electronic storage is 100% secure.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Data Retention</h2>
          <p>
            We retain your information for as long as necessary to provide our services, comply with legal 
            obligations, resolve disputes, and enforce our agreements. Livestock tracking data is retained 
            according to your subscription plan and service agreement.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Your Rights (POPIA Compliance)</h2>
          <p>Under South Africa&apos;s Protection of Personal Information Act (POPIA), you have the right to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Access your personal information</li>
            <li>Correct inaccurate or incomplete information</li>
            <li>Request deletion of your information (subject to legal requirements)</li>
            <li>Object to processing of your information</li>
            <li>Request restriction of processing</li>
            <li>Data portability</li>
            <li>Lodge a complaint with the Information Regulator</li>
          </ul>
          <p className="mt-4">
            To exercise these rights, please contact us at{' '}
            <a href="mailto:privacy@digikraal.com" className="text-green-600 hover:text-green-700">
              privacy@digikraal.com
            </a>
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Cookies and Tracking</h2>
          <p>
            Our website uses cookies and similar tracking technologies to enhance your experience, analyze 
            usage, and assist with marketing efforts. You can control cookie preferences through your browser settings.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Children&apos;s Privacy</h2>
          <p>
            Our services are not intended for individuals under the age of 18. We do not knowingly collect 
            personal information from children.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">International Data Transfers</h2>
          <p>
            Your information may be transferred to and processed in countries other than South Africa. We ensure 
            appropriate safeguards are in place to protect your information in accordance with this Privacy Policy.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. We will notify you of any material changes by 
            posting the new policy on this page and updating the &quot;Last updated&quot; date.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy or our data practices, please contact us:
          </p>
          <div className="mt-4 space-y-2">
            <p>
              <strong>Email:</strong>{' '}
              <a href="mailto:privacy@digikraal.com" className="text-green-600 hover:text-green-700">
                privacy@digikraal.com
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


