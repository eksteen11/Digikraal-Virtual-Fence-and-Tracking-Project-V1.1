import type { Metadata } from "next";
import Link from 'next/link';
import { ArrowRight, Check, Wifi, Cloud, Satellite, Zap, Radio } from 'lucide-react';
import GatewayDiagram from '@/components/hardware/GatewayDiagram';
import ProductSpecs from '@/components/hardware/ProductSpecs';
import InstallationGuide from '@/components/hardware/InstallationGuide';

export const metadata: Metadata = {
  title: "Field Gateway - LoRaWAN Base Station",
  description: "Solar-powered field gateway with 15km range, supporting 500+ collars. 4G/5G and satellite connectivity for reliable data transmission.",
  openGraph: {
    title: "Digikraal Field Gateway - LoRaWAN Base Station",
    description: "Solar-powered field gateway with 15km range, supporting 500+ collars.",
  },
};

export default function GatewayPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-green-50 via-white to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-6">
                Infrastructure Component
              </div>
              <h1 className="text-5xl font-bold text-slate-900 mb-6">
                Field Gateway
              </h1>
              <p className="text-xl text-slate-600 mb-8">
                Solar-powered LoRaWAN base station connecting your smart collars to the cloud. 
                15km range, 500+ collar capacity, and 99.8% uptime guarantee.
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
            <div>
              <GatewayDiagram />
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Key Features</h2>
            <p className="text-xl text-slate-600">Reliable connectivity for your entire operation</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Radio,
                title: '15km Range',
                description: 'Omnidirectional antenna covers large areas. Single gateway can serve multiple farms.',
                color: 'blue',
              },
              {
                icon: Wifi,
                title: '500+ Collar Capacity',
                description: 'Handle large herds with a single gateway. Scalable for growing operations.',
                color: 'green',
              },
              {
                icon: Cloud,
                title: 'Dual Connectivity',
                description: '4G/5G primary with satellite backup. Never lose connection.',
                color: 'purple',
              },
              {
                icon: Zap,
                title: 'Solar Powered',
                description: '100W solar panel with 48-hour battery backup. Fully autonomous operation.',
                color: 'yellow',
              },
              {
                icon: Satellite,
                title: '99.8% Uptime SLA',
                description: 'Enterprise-grade reliability. Your data flows continuously.',
                color: 'orange',
              },
              {
                icon: Wifi,
                title: 'Easy Installation',
                description: 'Plug and play setup. Mount on existing structures or dedicated pole.',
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
          <ProductSpecs product="gateway" />
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">
                Why the Field Gateway?
              </h2>
              <div className="space-y-6">
                {[
                  'Single gateway covers large areas - reduce infrastructure costs',
                  'Solar-powered means zero ongoing electricity costs',
                  'Dual connectivity ensures data never stops flowing',
                  'Scalable from small farms to large commercial operations',
                  'Remote monitoring and management via web dashboard',
                  'Designed for harsh African weather conditions',
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <Check className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <p className="text-lg text-slate-700">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-slate-50 rounded-2xl p-8 border border-slate-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Coverage Planning</h3>
              <div className="space-y-4">
                <div className="p-4 bg-white rounded-lg border border-slate-200">
                  <div className="font-semibold text-slate-900 mb-1">Small Farm (1-50 animals)</div>
                  <div className="text-slate-600">1 gateway recommended</div>
                </div>
                <div className="p-4 bg-white rounded-lg border border-slate-200">
                  <div className="font-semibold text-slate-900 mb-1">Medium Farm (50-200 animals)</div>
                  <div className="text-slate-600">1-2 gateways depending on terrain</div>
                </div>
                <div className="p-4 bg-white rounded-lg border border-slate-200">
                  <div className="font-semibold text-slate-900 mb-1">Large Farm (200+ animals)</div>
                  <div className="text-slate-600">Multiple gateways for optimal coverage</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Installation */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InstallationGuide product="gateway" />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-green-600 to-green-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Deploy?</h2>
          <p className="text-xl text-green-50 mb-8">
            Contact us for coverage planning and installation support.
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


