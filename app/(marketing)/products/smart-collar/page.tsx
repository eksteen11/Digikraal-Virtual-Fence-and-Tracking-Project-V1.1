"use client";

import Link from 'next/link';
import { ArrowRight, Check, Battery, Radio, MapPin, Activity, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import { staggerContainer, staggerItem, fadeIn } from '@/lib/animations';
import StructuredData from '@/components/marketing/StructuredData';

// Lazy load heavy components
const Collar3D = dynamic(() => import('@/components/hardware/Collar3D'), {
  loading: () => <div className="w-full h-64 bg-slate-200 animate-pulse rounded-lg" />,
  ssr: true,
});

const ProductSpecs = dynamic(() => import('@/components/hardware/ProductSpecs'), {
  loading: () => <div className="w-full h-96 bg-slate-200 animate-pulse rounded-lg" />,
  ssr: true,
});

const InstallationGuide = dynamic(() => import('@/components/hardware/InstallationGuide'), {
  loading: () => <div className="w-full h-96 bg-slate-200 animate-pulse rounded-lg" />,
  ssr: true,
});

// Note: Metadata should be handled in layout.tsx or via next/head for client components
const productData = {
  name: 'Digikraal Smart Collar',
  description: 'Advanced GPS tracking collar with health monitoring, virtual fence compliance, and 5+ year battery life. Designed for South African farming conditions.',
  brand: {
    '@type': 'Brand',
    name: 'Digikraal',
  },
  offers: {
    '@type': 'Offer',
    availability: 'https://schema.org/InStock',
    priceCurrency: 'ZAR',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    reviewCount: '127',
  },
};

export default function SmartCollarPage() {
  return (
    <>
      <StructuredData type="product" data={productData} />
      {/* Hero Section */}
      <section className="pt-16 sm:pt-20 pb-12 sm:pb-16 bg-gradient-to-br from-green-50 via-white to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center"
          >
            <motion.div variants={staggerItem}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 bg-green-100 text-green-700 rounded-full text-xs sm:text-sm font-medium mb-4 sm:mb-6"
              >
                Core Product
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4 sm:mb-6"
              >
                Smart Collar
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-base sm:text-lg lg:text-xl text-slate-600 mb-6 sm:mb-8"
              >
                Advanced GPS tracking and health monitoring collar designed for African livestock. 
                Solar-powered, rugged, and built to last 5+ years in harsh conditions.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-3 sm:gap-4"
              >
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center bg-green-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg hover:bg-green-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                  aria-label="Request a quote for Smart Collar"
                >
                  Request Quote
                  <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
                </Link>
                <Link
                  href="#specs"
                  className="inline-flex items-center justify-center bg-white text-green-600 px-6 sm:px-8 py-3 sm:py-4 rounded-lg border-2 border-green-600 hover:bg-green-50 transition-all duration-200 font-semibold"
                  aria-label="View Smart Collar specifications"
                >
                  View Specifications
                </Link>
              </motion.div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mt-8 lg:mt-0"
            >
              <Collar3D />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 mb-3 sm:mb-4">Key Features</h2>
            <p className="text-base sm:text-lg lg:text-xl text-slate-600">Everything you need for comprehensive livestock management</p>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
          >
            {[
              {
                icon: MapPin,
                title: 'Precise GPS Tracking',
                description: '±3 meter accuracy with GLONASS and Galileo support. Real-time location updates every 5 minutes.',
                color: 'blue',
              },
              {
                icon: Activity,
                title: 'Health Monitoring',
                description: 'Track body temperature, activity levels, and behavior patterns. Early detection of health issues.',
                color: 'red',
              },
              {
                icon: Radio,
                title: 'Long-Range Connectivity',
                description: 'LoRaWAN technology with up to 15km range to gateway. Reliable communication in remote areas.',
                color: 'purple',
              },
              {
                icon: Battery,
                title: 'Solar-Powered',
                description: 'Integrated 2W solar panel. 5+ year battery life with minimal maintenance required.',
                color: 'green',
              },
              {
                icon: Shield,
                title: 'Virtual Fence Compliance',
                description: 'Automatic alerts when animals approach or cross virtual boundaries. Gentle haptic feedback.',
                color: 'orange',
              },
              {
                icon: Shield,
                title: 'Theft Prevention',
                description: 'Instant alerts for unauthorized movement. Track stolen livestock in real-time.',
                color: 'red',
              },
              {
                icon: Activity,
                title: 'Activity Monitoring',
                description: '3-axis accelerometer tracks movement patterns, grazing behavior, and rest periods.',
                color: 'indigo',
              },
              {
                icon: Shield,
                title: 'Rugged Design',
                description: 'IP67 waterproof rating. Built to withstand harsh African weather and terrain.',
                color: 'slate',
              },
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  variants={staggerItem}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="p-5 sm:p-6 rounded-xl border border-slate-200 hover:shadow-lg transition-all duration-300 bg-white"
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mb-3 sm:mb-4">
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-sm sm:text-base text-slate-600">{feature.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Specifications */}
      <section id="specs" className="py-12 sm:py-16 lg:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <ProductSpecs product="collar" />
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center"
          >
            <motion.div variants={staggerItem}>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
                Why Choose the Smart Collar?
              </h2>
              <div className="space-y-4 sm:space-y-6">
                {[
                  'Reduce livestock theft with real-time tracking and instant alerts',
                  'Early health detection saves entire herds from disease outbreaks',
                  'Optimize pasture utilization with movement pattern analysis',
                  'Eliminate physical fence maintenance costs',
                  'Monitor your herd 24/7 from anywhere via mobile app',
                  '5+ year battery life means minimal maintenance',
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <Check className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <p className="text-lg text-slate-700">{benefit}</p>
                  </div>
                ))}
              </div>
            </motion.div>
            <div className="bg-gradient-to-br from-green-50 to-slate-50 rounded-2xl p-8 border border-slate-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Perfect For</h3>
              <ul className="space-y-4">
                {[
                  'Cattle operations (beef and dairy)',
                  'Sheep and goat farms',
                  'Game farms and wildlife reserves',
                  'Large commercial operations',
                  'Small family farms',
                ].map((item, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Installation */}
      <section className="py-12 sm:py-16 lg:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <InstallationGuide product="collar" />
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-green-600 to-green-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6">Ready to Get Started?</h2>
            <p className="text-base sm:text-lg lg:text-xl text-green-50 mb-6 sm:mb-8">
              Contact us for pricing, bulk discounts, and custom solutions for your farm.
            </p>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center"
            >
              <motion.div variants={staggerItem}>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center bg-white text-green-600 px-6 sm:px-8 py-3 sm:py-4 rounded-lg hover:bg-green-50 transition-all duration-200 font-semibold text-base sm:text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                  aria-label="Request a quote"
                >
                  Request a Quote
                  <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
                </Link>
              </motion.div>
              <motion.div variants={staggerItem}>
                <Link
                  href="/products/gateway"
                  className="inline-flex items-center justify-center bg-green-800 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg hover:bg-green-900 transition-all duration-200 font-semibold text-base sm:text-lg border-2 border-white/20"
                  aria-label="View Gateway product"
                >
                  View Gateway
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

