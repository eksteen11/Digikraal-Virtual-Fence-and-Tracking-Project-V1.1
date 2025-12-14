import type { Metadata } from "next";
import Link from 'next/link';
import { ArrowRight, Check, Radio, Camera, MapPin, Zap } from 'lucide-react';
import ProductSpecs from '@/components/hardware/ProductSpecs';

export const metadata: Metadata = {
  title: "Agricultural Drone - Aerial Monitoring & Emergency Response",
  description: "Agricultural drone with LoRaWAN relay, automated flights, pasture mapping, and emergency response capabilities for livestock management.",
  openGraph: {
    title: "Digikraal Agricultural Drone - Aerial Monitoring",
    description: "Agricultural drone with LoRaWAN relay, automated flights, and emergency response capabilities.",
  },
};

export default function DronePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-green-50 via-white to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-6">
                Advanced Solution
              </div>
              <h1 className="text-5xl font-bold text-slate-900 mb-6">
                Agricultural Drone
              </h1>
              <p className="text-xl text-slate-600 mb-8">
                Autonomous agricultural drone with LoRaWAN relay capabilities. 
                Aerial surveys, emergency response, and extended range communication for remote areas.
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
              <div className="relative w-full aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-32 bg-white rounded-lg shadow-xl border-4 border-green-600 flex items-center justify-center">
                    <Radio className="w-16 h-16 text-green-600" />
                  </div>
                </div>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-8">
                  <div className="w-16 h-4 bg-slate-700 rounded"></div>
                </div>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-8">
                  <div className="w-16 h-4 bg-slate-700 rounded"></div>
                </div>
                <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-8">
                  <div className="h-16 w-4 bg-slate-700 rounded"></div>
                </div>
                <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-8">
                  <div className="h-16 w-4 bg-slate-700 rounded"></div>
                </div>
              </div>
              <div className="mt-6 text-center text-sm text-slate-600">
                Quadcopter with LoRaWAN relay capability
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
            <p className="text-xl text-slate-600">Advanced aerial capabilities for modern farming</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Radio,
                title: 'LoRaWAN Relay',
                description: 'Extends communication range by relaying signals from collars to gateway in remote areas.',
                color: 'blue',
              },
              {
                icon: Camera,
                title: 'Aerial Survey',
                description: 'Automated pasture mapping and monitoring. High-resolution imagery for analysis.',
                color: 'green',
              },
              {
                icon: MapPin,
                title: 'Emergency Response',
                description: 'Rapid deployment for theft alerts. Track and locate stolen livestock from the air.',
                color: 'red',
              },
              {
                icon: Zap,
                title: 'Automated Flights',
                description: 'Pre-programmed flight paths. Scheduled surveys and patrols without manual control.',
                color: 'yellow',
              },
              {
                icon: MapPin,
                title: '10km Range',
                description: 'Operate up to 10km from base. Ideal for large farms and remote areas.',
                color: 'orange',
              },
              {
                icon: Zap,
                title: '45-Minute Flight Time',
                description: 'Extended flight duration for comprehensive coverage. Quick battery swap for continuous operation.',
                color: 'purple',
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
          <ProductSpecs product="drone" />
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">
                Why Add a Drone to Your System?
              </h2>
              <div className="space-y-6">
                {[
                  'Extend communication range in remote or mountainous terrain',
                  'Rapid response to theft alerts with aerial tracking',
                  'Automated pasture surveys for better utilization planning',
                  'Visual confirmation of livestock location and condition',
                  'Monitor hard-to-reach areas without physical access',
                  'Integration with existing collar and gateway system',
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <Check className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <p className="text-lg text-slate-700">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-slate-50 rounded-2xl p-8 border border-slate-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Ideal For</h3>
              <ul className="space-y-4">
                {[
                  'Large farms with remote grazing areas',
                  'Mountainous or difficult terrain',
                  'Farms requiring frequent aerial surveys',
                  'High-theft risk areas needing rapid response',
                  'Operations with extensive boundary monitoring',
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

      {/* Use Cases */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Use Cases</h2>
            <p className="text-xl text-slate-600">Real-world applications</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Theft Response',
                description: 'When a theft alert is triggered, the drone automatically launches to track and locate stolen livestock from the air.',
              },
              {
                title: 'Pasture Mapping',
                description: 'Automated weekly flights create detailed maps of pasture utilization, helping optimize grazing patterns.',
              },
              {
                title: 'Range Extension',
                description: 'In remote valleys or behind hills, the drone acts as a relay to maintain communication with collars.',
              },
            ].map((useCase, index) => (
              <div key={index} className="bg-white p-6 rounded-xl border border-slate-200">
                <h3 className="text-xl font-semibold text-slate-900 mb-3">{useCase.title}</h3>
                <p className="text-slate-600">{useCase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-green-600 to-green-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Take Flight?</h2>
          <p className="text-xl text-green-50 mb-8">
            Contact us to learn how our agricultural drone can enhance your livestock management system.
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


