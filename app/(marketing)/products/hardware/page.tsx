import type { Metadata } from "next";
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ProductGallery from '@/components/hardware/ProductGallery';
import HardwareComparison from '@/components/hardware/HardwareComparison';
import SystemArchitecture from '@/components/hardware/SystemArchitecture';
import ProductSpecs from '@/components/hardware/ProductSpecs';

export const metadata: Metadata = {
  title: "Hardware Products - Complete Livestock Intelligence System",
  description: "Explore our complete range of hardware products: Smart Collars, Field Gateways, Virtual Fence Nodes, and Agricultural Drones. All designed for South African farming conditions.",
  openGraph: {
    title: "Digikraal Hardware Products - Complete Livestock Intelligence System",
    description: "Explore our complete range of hardware products for livestock tracking and management.",
  },
};

export default function HardwarePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-green-50 via-white to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-6">
              Complete Hardware Ecosystem
            </div>
            <h1 className="text-5xl font-bold text-slate-900 mb-6">
              Hardware Products
            </h1>
            <p className="text-xl text-slate-600 mb-8">
              A complete range of rugged, solar-powered hardware designed for African livestock management. 
              From individual animal tracking to network infrastructure, we have everything you need.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-green-600 text-white px-8 py-4 rounded-lg hover:bg-green-700 transition-colors font-semibold"
              >
                Request Quote
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                href="#comparison"
                className="inline-flex items-center justify-center bg-white text-green-600 px-8 py-4 rounded-lg border-2 border-green-600 hover:bg-green-50 transition-colors font-semibold"
              >
                Compare Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Product Gallery */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProductGallery />
        </div>
      </section>

      {/* System Architecture */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SystemArchitecture />
        </div>
      </section>

      {/* Hardware Comparison */}
      <section id="comparison" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <HardwareComparison />
        </div>
      </section>

      {/* Individual Product Specs */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Technical Specifications</h2>
            <p className="text-slate-600">Detailed specifications for each product</p>
          </div>
          
          <div className="space-y-16">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Smart Collar</h3>
              <ProductSpecs product="collar" />
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Field Gateway</h3>
              <ProductSpecs product="gateway" />
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Virtual Fence Node</h3>
              <ProductSpecs product="fence-node" />
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Agricultural Drone</h3>
              <ProductSpecs product="drone" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-green-600 to-green-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Build Your System?</h2>
          <p className="text-xl text-green-50 mb-8">
            Contact us for custom solutions, bulk pricing, and expert installation support.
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
              View Smart Collar Details
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}


