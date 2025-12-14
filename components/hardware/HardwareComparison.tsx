'use client';

import { Check, X } from 'lucide-react';
import { motion } from 'framer-motion';

interface HardwareComparisonProps {
  className?: string;
}

const comparisonData = {
  features: [
    'GPS Tracking',
    'Health Monitoring',
    'Virtual Fence',
    'LoRaWAN Connectivity',
    'Solar Powered',
    'Mobile App Integration',
    'Real-time Alerts',
    'Long Battery Life',
    'Weatherproof (IP67+)',
    'Theft Prevention',
    'Activity Monitoring',
    'Cloud Sync',
  ],
  products: [
    {
      name: 'Smart Collar',
      icon: '📱',
      features: {
        'GPS Tracking': true,
        'Health Monitoring': true,
        'Virtual Fence': true,
        'LoRaWAN Connectivity': true,
        'Solar Powered': true,
        'Mobile App Integration': true,
        'Real-time Alerts': true,
        'Long Battery Life': true,
        'Weatherproof (IP67+)': true,
        'Theft Prevention': true,
        'Activity Monitoring': true,
        'Cloud Sync': true,
      },
      price: 'R2,500',
      bestFor: 'Individual livestock tracking',
    },
    {
      name: 'Field Gateway',
      icon: '📡',
      features: {
        'GPS Tracking': false,
        'Health Monitoring': false,
        'Virtual Fence': false,
        'LoRaWAN Connectivity': true,
        'Solar Powered': true,
        'Mobile App Integration': true,
        'Real-time Alerts': true,
        'Long Battery Life': true,
        'Weatherproof (IP67+)': true,
        'Theft Prevention': false,
        'Activity Monitoring': false,
        'Cloud Sync': true,
      },
      price: 'R15,000',
      bestFor: 'Network infrastructure',
    },
    {
      name: 'Fence Node',
      icon: '📍',
      features: {
        'GPS Tracking': false,
        'Health Monitoring': false,
        'Virtual Fence': true,
        'LoRaWAN Connectivity': true,
        'Solar Powered': false,
        'Mobile App Integration': true,
        'Real-time Alerts': true,
        'Long Battery Life': true,
        'Weatherproof (IP67+)': true,
        'Theft Prevention': false,
        'Activity Monitoring': false,
        'Cloud Sync': true,
      },
      price: 'R800',
      bestFor: 'Boundary marking',
    },
    {
      name: 'Agricultural Drone',
      icon: '🚁',
      features: {
        'GPS Tracking': true,
        'Health Monitoring': false,
        'Virtual Fence': false,
        'LoRaWAN Connectivity': true,
        'Solar Powered': false,
        'Mobile App Integration': true,
        'Real-time Alerts': true,
        'Long Battery Life': false,
        'Weatherproof (IP67+)': false,
        'Theft Prevention': true,
        'Activity Monitoring': false,
        'Cloud Sync': true,
      },
      price: 'R45,000',
      bestFor: 'Aerial surveillance',
    },
  ],
};

export default function HardwareComparison({ className }: HardwareComparisonProps) {
  return (
    <div className={className}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 text-center">
          <h3 className="text-3xl font-bold text-slate-900 mb-2">Hardware Comparison</h3>
          <p className="text-slate-600">Compare features across our product range</p>
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="text-left p-4 font-semibold text-slate-900 sticky left-0 bg-slate-50 z-10">
                    Feature
                  </th>
                  {comparisonData.products.map((product, index) => (
                    <motion.th
                      key={product.name}
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="text-center p-4 font-semibold text-slate-900 min-w-[200px]"
                    >
                      <div className="flex flex-col items-center gap-2">
                        <span className="text-2xl">{product.icon}</span>
                        <span>{product.name}</span>
                        <span className="text-sm font-normal text-green-600">{product.price}</span>
                      </div>
                    </motion.th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonData.features.map((feature, featureIndex) => (
                  <motion.tr
                    key={feature}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: featureIndex * 0.05 }}
                    className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                  >
                    <td className="p-4 font-medium text-slate-700 sticky left-0 bg-white z-10">
                      {feature}
                    </td>
                    {comparisonData.products.map((product) => (
                      <td key={product.name} className="p-4 text-center">
                        {product.features[feature as keyof typeof product.features] ? (
                          <div className="flex justify-center">
                            <Check className="w-6 h-6 text-green-600" />
                          </div>
                        ) : (
                          <div className="flex justify-center">
                            <X className="w-6 h-6 text-slate-300" />
                          </div>
                        )}
                      </td>
                    ))}
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Best For Section */}
        <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {comparisonData.products.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-sm border border-slate-200 p-6"
            >
              <div className="text-3xl mb-3">{product.icon}</div>
              <h4 className="font-semibold text-slate-900 mb-2">{product.name}</h4>
              <p className="text-sm text-slate-600">
                <span className="font-medium">Best for:</span> {product.bestFor}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Summary */}
        <div className="mt-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
          <h4 className="font-semibold text-blue-900 mb-3">Complete System Recommendation</h4>
          <p className="text-blue-800 text-sm">
            For a complete livestock intelligence system, we recommend combining the Smart Collar 
            (for tracking), Field Gateway (for connectivity), and Virtual Fence Nodes (for boundary 
            management). The Agricultural Drone is optional for large operations requiring aerial 
            surveillance and extended range coverage.
          </p>
        </div>
      </div>
    </div>
  );
}


