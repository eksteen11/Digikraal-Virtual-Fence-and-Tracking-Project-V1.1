import type { Metadata } from "next";
import Link from 'next/link';
import { ArrowRight, Check, MapPin, Radio, Battery, Zap } from 'lucide-react';
import ProductSpecs from '@/components/hardware/ProductSpecs';
import InstallationGuide from '@/components/hardware/InstallationGuide';

export const metadata: Metadata = {
  title: "Virtual Fence Nodes - Boundary Markers",
  description: "RF boundary markers for virtual fencing. 500m range, 2-year battery life, weatherproof design. Create flexible boundaries without physical fences.",
  openGraph: {
    title: "Digikraal Virtual Fence Nodes - Boundary Markers",
    description: "RF boundary markers for virtual fencing. Create flexible boundaries without physical fences.",
  },
};

export default function FenceNodesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-green-50 via-white to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-6">
                Virtual Fencing Solution
              </div>
              <h1 className="text-5xl font-bold text-slate-900 mb-6">
                Virtual Fence Nodes
              </h1>
              <p className="text-xl text-slate-600 mb-8">
                RF boundary markers that work with smart collars to create virtual fences. 
                No physical barriers needed. Flexible, cost-effective, and easy to relocate.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center bg-green-600 text-white px-8 py-4 rounded-lg hover:bg-green-700 transition-colors font-semibold"
                >
                  Request Quote
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                <Link
                  href="#specs"
                  className="inline-flex items-center justify-center bg-white text-green-600 px-8 py-4 rounded-lg border-2 border-green-600 hover:bg-green-50 transition-colors font-semibold"
                >
                  View Specifications
                </Link>
              </div>
            </div>
            <div className="bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-12">
              <div className="grid grid-cols-2 gap-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="bg-white rounded-lg p-6 shadow-lg border border-slate-200">
                    <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                      <Radio className="w-8 h-8 text-green-600" />
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-medium text-slate-600">Node {i}</div>
                      <div className="text-xs text-slate-500 mt-1">500m range</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 text-center text-sm text-slate-600">
                Deploy nodes to mark virtual boundaries
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Key Features</h2>
            <p className="text-xl text-slate-600">Flexible virtual fencing technology</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: MapPin,
                title: '500m Range',
                description: 'Each node covers 500m. Place nodes at boundary corners to create virtual fences.',
                color: 'blue',
              },
              {
                icon: Battery,
                title: '2-Year Battery Life',
                description: 'AA batteries last 2 years. Optional solar panel for extended operation.',
                color: 'green',
              },
              {
                icon: Radio,
                title: 'RF Boundary Markers',
                description: 'Wireless communication with smart collars. No physical connection needed.',
                color: 'purple',
              },
              {
                icon: Zap,
                title: 'Easy Installation',
                description: 'Ground stake or pole mount. Quick setup in minutes.',
                color: 'yellow',
              },
              {
                icon: MapPin,
                title: 'Unlimited Zones',
                description: 'Create as many virtual boundaries as needed. Change them anytime.',
                color: 'orange',
              },
              {
                icon: Radio,
                title: 'Status Monitoring',
                description: 'LED indicators show node status. Monitor via app.',
                color: 'indigo',
              },
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="p-6 rounded-xl border border-slate-200 hover:shadow-lg transition-shadow bg-white">
                  <div className="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-slate-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section id="specs" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProductSpecs product="fence-node" />
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">
                Benefits of Virtual Fencing
              </h2>
              <div className="space-y-6">
                {[
                  'Eliminate physical fence maintenance costs',
                  'Create and modify boundaries in minutes via app',
                  'Rotate pastures without moving physical barriers',
                  'Protect sensitive areas (water sources, crops)',
                  'Reduce livestock stress with gentle haptic feedback',
                  'Track boundary crossings for pasture utilization analysis',
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <Check className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <p className="text-lg text-slate-700">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-slate-50 rounded-2xl p-8 border border-slate-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Use Cases</h3>
              <ul className="space-y-4">
                {[
                  'Pasture rotation and management',
                  'Protecting water sources and crops',
                  'Creating temporary grazing areas',
                  'Wildlife exclusion zones',
                  'Road and property boundary protection',
                ].map((item, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Installation */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InstallationGuide product="fence-node" />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-green-600 to-green-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Go Virtual?</h2>
          <p className="text-xl text-green-50 mb-8">
            Contact us to learn how virtual fencing can transform your farm management.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-white text-green-600 px-8 py-4 rounded-lg hover:bg-green-50 transition-colors font-semibold text-lg shadow-lg"
            >
              Request a Quote
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              href="/products/smart-collar"
              className="inline-flex items-center justify-center bg-green-800 text-white px-8 py-4 rounded-lg hover:bg-green-900 transition-colors font-semibold text-lg border-2 border-white/20"
            >
              View Smart Collar
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}


