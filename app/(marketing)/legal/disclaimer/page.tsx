import type { Metadata } from "next";
import Link from 'next/link';

export const metadata: Metadata = {
  title: "Legal Disclaimer - Digikraal",
  description: "Legal disclaimer and terms of use for Digikraal livestock management platform.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function DisclaimerPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <h1 className="text-4xl font-bold text-slate-900 mb-8">Legal Disclaimer</h1>
      
      <div className="prose prose-slate max-w-none space-y-6 text-slate-700">
        <section>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">General Information</h2>
          <p>
            The information contained on this website and in Digikraal products is for general information 
            purposes only. While we endeavor to keep the information up to date and correct, we make no 
            representations or warranties of any kind, express or implied, about the completeness, accuracy, 
            reliability, suitability, or availability with respect to the website or the information, products, 
            services, or related graphics contained on the website for any purpose.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Product Performance</h2>
          <p>
            Digikraal products are designed for livestock tracking and management purposes. While our 
            systems are engineered for reliability and accuracy, actual performance may vary based on 
            environmental conditions, terrain, network coverage, and other factors beyond our control.
          </p>
          <p>
            We do not guarantee that our products will prevent all instances of livestock theft, health 
            issues, or other losses. Our systems are tools designed to assist in livestock management, 
            but they do not replace proper farm management practices, veterinary care, or security measures.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Limitation of Liability</h2>
          <p>
            In no event will Digikraal, its directors, employees, or agents be liable for any loss or 
            damage including without limitation, indirect or consequential loss or damage, or any loss 
            or damage whatsoever arising from loss of data or profits arising out of, or in connection with, 
            the use of this website or Digikraal products.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Technology Limitations</h2>
          <p>
            GPS tracking accuracy, network connectivity, battery life, and system availability may be 
            affected by various factors including but not limited to:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Weather conditions and environmental factors</li>
            <li>Terrain and geographic features</li>
            <li>Network coverage and connectivity issues</li>
            <li>Hardware damage or malfunction</li>
            <li>Power supply interruptions</li>
            <li>Interference from other devices</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Regulatory Compliance</h2>
          <p>
            Users are responsible for ensuring compliance with all applicable laws, regulations, and 
            licensing requirements in their jurisdiction, including but not limited to:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>ICASA regulations (South Africa)</li>
            <li>Aviation regulations (for drone operations)</li>
            <li>Data protection and privacy laws</li>
            <li>Agricultural and livestock regulations</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Third-Party Services</h2>
          <p>
            Digikraal products may integrate with third-party services, networks, and platforms. We are 
            not responsible for the availability, reliability, or performance of these third-party services. 
            Users are subject to the terms and conditions of these third-party providers.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Updates and Modifications</h2>
          <p>
            Digikraal reserves the right to modify, update, or discontinue any product, service, or feature 
            at any time without prior notice. We are not obligated to provide updates, support, or maintenance 
            beyond what is specified in our service agreements.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Professional Advice</h2>
          <p>
            The information provided by Digikraal is not intended to replace professional veterinary, 
            agricultural, or legal advice. Always consult with qualified professionals for specific advice 
            regarding your livestock, farm operations, or legal matters.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Contact</h2>
          <p>
            For questions about this disclaimer or our products, please contact us at{' '}
            <a href="mailto:info@digikraal.com" className="text-green-600 hover:text-green-700">
              info@digikraal.com
            </a>
          </p>
        </section>

        <section className="pt-8 border-t border-slate-200">
          <p className="text-sm text-slate-500">
            Last updated: {new Date().toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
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


