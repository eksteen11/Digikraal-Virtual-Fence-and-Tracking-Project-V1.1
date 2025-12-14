'use client';

import { Check } from 'lucide-react';

interface Spec {
  category: string;
  items: { label: string; value: string }[];
}

interface ProductSpecsProps {
  product: 'collar' | 'gateway' | 'fence-node' | 'drone';
  className?: string;
}

const productSpecs = {
  collar: [
    {
      category: 'Physical',
      items: [
        { label: 'Weight', value: '450g' },
        { label: 'Dimensions', value: '12cm × 8cm × 3cm' },
        { label: 'Material', value: 'Polycarbonate + TPU' },
        { label: 'Waterproof Rating', value: 'IP67' },
      ],
    },
    {
      category: 'Power',
      items: [
        { label: 'Battery Type', value: 'Lithium-ion rechargeable' },
        { label: 'Solar Panel', value: 'Integrated 2W panel' },
        { label: 'Battery Life', value: '5+ years (solar assisted)' },
        { label: 'Charging Time', value: '4-6 hours (full sun)' },
      ],
    },
    {
      category: 'Connectivity',
      items: [
        { label: 'Protocol', value: 'LoRaWAN (868MHz)' },
        { label: 'Range', value: 'Up to 15km to gateway' },
        { label: 'Update Frequency', value: 'Every 5 minutes' },
        { label: 'GPS Accuracy', value: '±3 meters' },
      ],
    },
    {
      category: 'Sensors',
      items: [
        { label: 'GPS', value: 'Yes (GLONASS, Galileo)' },
        { label: 'Accelerometer', value: '3-axis' },
        { label: 'Temperature', value: 'Body temperature sensor' },
        { label: 'Activity Monitor', value: 'Yes' },
      ],
    },
  ],
  gateway: [
    {
      category: 'Physical',
      items: [
        { label: 'Dimensions', value: '30cm × 20cm × 15cm' },
        { label: 'Weight', value: '3.5kg' },
        { label: 'Mounting', value: 'Pole mount (3-5m height)' },
        { label: 'Weatherproof', value: 'IP65 enclosure' },
      ],
    },
    {
      category: 'Coverage',
      items: [
        { label: 'Range', value: '15km radius' },
        { label: 'Capacity', value: '500+ collars' },
        { label: 'Frequency', value: '868MHz (LoRaWAN)' },
        { label: 'Antenna', value: 'Omnidirectional 6dBi' },
      ],
    },
    {
      category: 'Connectivity',
      items: [
        { label: 'Backhaul', value: '4G/5G + Satellite backup' },
        { label: 'Ethernet', value: 'Gigabit port (optional)' },
        { label: 'WiFi', value: '802.11ac (admin access)' },
        { label: 'Uptime', value: '99.8% SLA' },
      ],
    },
    {
      category: 'Power',
      items: [
        { label: 'Solar Panel', value: '100W panel included' },
        { label: 'Battery Backup', value: '48-hour capacity' },
        { label: 'Power Consumption', value: '15W average' },
        { label: 'Installation', value: 'Plug and play' },
      ],
    },
  ],
  'fence-node': [
    {
      category: 'Physical',
      items: [
        { label: 'Dimensions', value: '15cm × 10cm × 5cm' },
        { label: 'Weight', value: '800g' },
        { label: 'Installation', value: 'Ground stake or pole mount' },
        { label: 'Weatherproof', value: 'IP67' },
      ],
    },
    {
      category: 'Coverage',
      items: [
        { label: 'Range', value: '500m between nodes' },
        { label: 'Signal Type', value: 'RF boundary markers' },
        { label: 'Accuracy', value: '±5 meters' },
        { label: 'Zones', value: 'Unlimited virtual zones' },
      ],
    },
    {
      category: 'Power',
      items: [
        { label: 'Battery', value: 'AA batteries (2-year life)' },
        { label: 'Solar Option', value: 'Available' },
        { label: 'Low Power Mode', value: 'Yes' },
        { label: 'Status LED', value: 'Yes' },
      ],
    },
  ],
  drone: [
    {
      category: 'Platform',
      items: [
        { label: 'Type', value: 'Quadcopter (agricultural)' },
        { label: 'Flight Time', value: '45 minutes' },
        { label: 'Range', value: '10km radius' },
        { label: 'Payload', value: '5kg' },
      ],
    },
    {
      category: 'Integration',
      items: [
        { label: 'Collar Communication', value: 'LoRaWAN relay' },
        { label: 'Aerial Survey', value: 'Pasture mapping' },
        { label: 'Emergency Response', value: 'Theft prevention' },
        { label: 'Automated Flights', value: 'Yes' },
      ],
    },
  ],
};

export default function ProductSpecs({ product, className }: ProductSpecsProps) {
  const specs = productSpecs[product] || [];

  return (
    <div className={className}>
      <div className="max-w-4xl mx-auto">
        <h3 className="text-2xl font-bold text-slate-900 mb-6">Technical Specifications</h3>
        
        <div className="grid md:grid-cols-2 gap-6">
          {specs.map((spec, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <h4 className="font-semibold text-slate-900 mb-4 text-lg">{spec.category}</h4>
              <dl className="space-y-3">
                {spec.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex items-start justify-between gap-4">
                    <dt className="text-sm font-medium text-slate-600 flex-1">{item.label}</dt>
                    <dd className="text-sm font-semibold text-slate-900 text-right">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        {/* Compliance & Certifications */}
        <div className="mt-8 p-6 bg-slate-50 rounded-lg border border-slate-200">
          <h4 className="font-semibold text-slate-900 mb-4">Certifications & Compliance</h4>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-green-600" />
              <span className="text-sm text-slate-700">ICASA Approved (South Africa)</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-green-600" />
              <span className="text-sm text-slate-700">CE Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-green-600" />
              <span className="text-sm text-slate-700">FCC Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-green-600" />
              <span className="text-sm text-slate-700">RoHS Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-green-600" />
              <span className="text-sm text-slate-700">ISO 9001 Quality</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-green-600" />
              <span className="text-sm text-slate-700">2-Year Warranty</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}



