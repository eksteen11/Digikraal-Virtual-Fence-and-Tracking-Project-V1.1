'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, MapPin, Radio, Zap, ArrowRight } from 'lucide-react';

interface InstallationGuideProps {
  product: 'collar' | 'gateway' | 'fence-node' | 'drone';
  className?: string;
}

const installationSteps = {
  collar: [
    { 
      step: 1, 
      title: 'Prepare Collar', 
      description: 'Ensure battery is charged and solar panel is clean',
      visual: 'prep',
    },
    { 
      step: 2, 
      title: 'Fit to Animal', 
      description: 'Secure collar around neck with 2-3 finger clearance',
      visual: 'fit',
    },
    { 
      step: 3, 
      title: 'Activate', 
      description: 'Press power button - LED will blink green when active',
      visual: 'activate',
    },
    { 
      step: 4, 
      title: 'Verify Connection', 
      description: 'Check app to confirm collar appears in system',
      visual: 'verify',
    },
  ],
  gateway: [
    { 
      step: 1, 
      title: 'Choose Location', 
      description: 'Select elevated position with clear line of sight',
      visual: 'location',
    },
    { 
      step: 2, 
      title: 'Mount Tower', 
      description: 'Install on 3-5m pole or existing structure',
      visual: 'mount',
    },
    { 
      step: 3, 
      title: 'Connect Power', 
      description: 'Connect solar panel and verify charging indicator',
      visual: 'power',
    },
    { 
      step: 4, 
      title: 'Network Setup', 
      description: 'Configure 4G/5G connection via admin panel',
      visual: 'network',
    },
    { 
      step: 5, 
      title: 'Test Range', 
      description: 'Verify signal strength covers target area',
      visual: 'test',
    },
  ],
  'fence-node': [
    { 
      step: 1, 
      title: 'Plan Boundaries', 
      description: 'Mark virtual fence boundaries on map',
      visual: 'plan',
    },
    { 
      step: 2, 
      title: 'Install Nodes', 
      description: 'Place nodes at boundary corners (every 500m)',
      visual: 'install',
    },
    { 
      step: 3, 
      title: 'Connect Network', 
      description: 'Nodes connect wirelessly to gateway',
      visual: 'connect',
    },
    { 
      step: 4, 
      title: 'Activate Fence', 
      description: 'Enable virtual fence zones in app',
      visual: 'activate',
    },
  ],
  drone: [
    { 
      step: 1, 
      title: 'Pre-Flight Check', 
      description: 'Verify battery, propellers, and GPS signal',
      visual: 'check',
    },
    { 
      step: 2, 
      title: 'Calibrate Sensors', 
      description: 'Perform compass and gyroscope calibration',
      visual: 'calibrate',
    },
    { 
      step: 3, 
      title: 'Set Flight Path', 
      description: 'Program survey route via mobile app',
      visual: 'path',
    },
    { 
      step: 4, 
      title: 'Launch & Monitor', 
      description: 'Take off and monitor via real-time dashboard',
      visual: 'launch',
    },
  ],
};

// Visual diagram components
const VisualDiagram = ({ type, product }: { type: string; product: string }) => {
  if (product === 'collar') {
    switch (type) {
      case 'prep':
        return (
          <div className="w-full h-32 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg flex items-center justify-center relative overflow-hidden">
            <div className="absolute w-24 h-16 bg-gradient-to-r from-slate-700 to-slate-800 rounded-full">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-6 bg-blue-600 rounded"></div>
            </div>
            <div className="absolute bottom-2 right-2 text-xs text-blue-700 font-medium">Solar Panel</div>
          </div>
        );
      case 'fit':
        return (
          <div className="w-full h-32 bg-gradient-to-br from-green-50 to-green-100 rounded-lg flex items-center justify-center relative overflow-hidden">
            <div className="w-16 h-20 bg-gradient-to-b from-amber-200 to-amber-300 rounded-full relative">
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-20 h-8 bg-slate-700 rounded-full"></div>
            </div>
            <div className="absolute bottom-2 text-xs text-green-700 font-medium">2-3 finger clearance</div>
          </div>
        );
      case 'activate':
        return (
          <div className="w-full h-32 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg flex items-center justify-center relative overflow-hidden">
            <div className="w-20 h-12 bg-slate-800 rounded-lg relative">
              <div className="absolute inset-2 bg-slate-900 rounded flex items-center justify-center">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              </div>
            </div>
            <div className="absolute bottom-2 text-xs text-purple-700 font-medium">Green LED = Active</div>
          </div>
        );
      case 'verify':
        return (
          <div className="w-full h-32 bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-lg flex items-center justify-center relative overflow-hidden">
            <div className="w-16 h-16 bg-white rounded-lg shadow-lg flex items-center justify-center">
              <div className="text-2xl">📱</div>
            </div>
            <ArrowRight className="absolute right-4 w-6 h-6 text-indigo-600" />
            <div className="absolute bottom-2 text-xs text-indigo-700 font-medium">Check Mobile App</div>
          </div>
        );
      default:
        return null;
    }
  }

  if (product === 'gateway') {
    switch (type) {
      case 'location':
        return (
          <div className="w-full h-32 bg-gradient-to-br from-green-50 to-green-100 rounded-lg flex items-center justify-center relative overflow-hidden">
            <div className="absolute bottom-0 w-full h-8 bg-green-600"></div>
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-2 h-16 bg-slate-600"></div>
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-12 h-16 bg-slate-800 rounded"></div>
            <div className="absolute top-2 text-xs text-green-700 font-medium">Elevated 3-5m</div>
          </div>
        );
      case 'mount':
        return (
          <div className="w-full h-32 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg flex items-center justify-center relative overflow-hidden">
            <div className="absolute bottom-0 w-full h-8 bg-blue-600"></div>
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-2 h-20 bg-slate-600"></div>
            <div className="absolute top-6 left-1/2 -translate-x-1/2 w-16 h-20 bg-slate-800 rounded-lg">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-1 h-6 bg-slate-600"></div>
            </div>
            <div className="absolute top-2 text-xs text-blue-700 font-medium">Pole Mount</div>
          </div>
        );
      case 'power':
        return (
          <div className="w-full h-32 bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-lg flex items-center justify-center relative overflow-hidden">
            <div className="w-20 h-16 bg-yellow-400 rounded-lg shadow-lg relative">
              <div className="absolute inset-1 grid grid-cols-4 gap-0.5">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="bg-yellow-600/50 rounded"></div>
                ))}
              </div>
            </div>
            <ArrowRight className="absolute right-8 w-6 h-6 text-yellow-600" />
            <div className="absolute bottom-2 text-xs text-yellow-700 font-medium">Solar Panel → Gateway</div>
          </div>
        );
      case 'network':
        return (
          <div className="w-full h-32 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg flex items-center justify-center relative overflow-hidden">
            <div className="w-16 h-16 bg-slate-800 rounded-lg"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
            <div className="absolute bottom-2 text-xs text-purple-700 font-medium">4G/5G Connected</div>
          </div>
        );
      case 'test':
        return (
          <div className="w-full h-32 bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-lg flex items-center justify-center relative overflow-hidden">
            <div className="w-12 h-12 bg-slate-800 rounded-lg"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="absolute w-24 h-24 border-2 border-indigo-400 rounded-full animate-ping"></div>
              <div className="absolute w-32 h-32 border-2 border-indigo-300 rounded-full animate-ping" style={{ animationDelay: '0.5s' }}></div>
            </div>
            <div className="absolute bottom-2 text-xs text-indigo-700 font-medium">15km Range Test</div>
          </div>
        );
      default:
        return null;
    }
  }

  if (product === 'fence-node') {
    switch (type) {
      case 'plan':
        return (
          <div className="w-full h-32 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-4 border-2 border-dashed border-blue-400 rounded-lg"></div>
            <div className="absolute top-6 left-6 w-2 h-2 bg-blue-600 rounded-full"></div>
            <div className="absolute top-6 right-6 w-2 h-2 bg-blue-600 rounded-full"></div>
            <div className="absolute bottom-6 left-6 w-2 h-2 bg-blue-600 rounded-full"></div>
            <div className="absolute bottom-6 right-6 w-2 h-2 bg-blue-600 rounded-full"></div>
            <div className="absolute bottom-2 text-xs text-blue-700 font-medium">Map Boundaries</div>
          </div>
        );
      case 'install':
        return (
          <div className="w-full h-32 bg-gradient-to-br from-green-50 to-green-100 rounded-lg flex items-center justify-center relative overflow-hidden">
            <div className="absolute bottom-0 w-full h-8 bg-green-600"></div>
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-1 h-12 bg-slate-600"></div>
            <div className="absolute top-8 left-1/2 -translate-x-1/2 w-12 h-8 bg-slate-800 rounded-lg"></div>
            <div className="absolute top-2 text-xs text-green-700 font-medium">Every 500m</div>
          </div>
        );
      case 'connect':
        return (
          <div className="w-full h-32 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg flex items-center justify-center relative overflow-hidden">
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-slate-800 rounded"></div>
              <ArrowRight className="w-6 h-6 text-purple-600" />
              <div className="w-12 h-12 bg-green-600 rounded-lg"></div>
            </div>
            <div className="absolute bottom-2 text-xs text-purple-700 font-medium">Node → Gateway</div>
          </div>
        );
      case 'activate':
        return (
          <div className="w-full h-32 bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-lg flex items-center justify-center relative overflow-hidden">
            <div className="w-16 h-16 bg-white rounded-lg shadow-lg flex items-center justify-center">
              <div className="text-2xl">📱</div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="absolute w-20 h-20 border-2 border-indigo-400 rounded-full animate-pulse"></div>
            </div>
            <div className="absolute bottom-2 text-xs text-indigo-700 font-medium">Activate in App</div>
          </div>
        );
      default:
        return null;
    }
  }

  return null;
};

export default function InstallationGuide({ product, className }: InstallationGuideProps) {
  const steps = installationSteps[product] || [];

  return (
    <div className={className}>
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h3 className="text-2xl font-bold text-slate-900 mb-2">Installation Guide</h3>
          <p className="text-slate-600">
            Follow these steps to install your {product === 'collar' ? 'Smart Collar' : product === 'gateway' ? 'Field Gateway' : product === 'fence-node' ? 'Virtual Fence Node' : 'Agricultural Drone'}
          </p>
        </div>

        <div className="space-y-6">
          {steps.map((item, index) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="flex gap-4 p-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                    <span className="text-lg font-bold text-green-700">{item.step}</span>
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-slate-900 mb-1">{item.title}</h4>
                  <p className="text-sm text-slate-600 mb-4">{item.description}</p>
                  <VisualDiagram type={item.visual} product={product} />
                </div>
                <div className="flex-shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-green-500" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quick Tips */}
        <div className="mt-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
          <h4 className="font-semibold text-blue-900 mb-3">Quick Tips</h4>
          <ul className="space-y-2 text-sm text-blue-800">
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>Ensure optimal positioning for best signal strength</span>
            </li>
            <li className="flex items-start gap-2">
              <Radio className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>Test connectivity before final installation</span>
            </li>
            <li className="flex items-start gap-2">
              <Zap className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>Keep solar panels clean and unobstructed</span>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div className="mt-6 text-center">
          <p className="text-sm text-slate-600">
            Need help? <a href="/contact" className="text-green-600 hover:underline">Contact our support team</a>
          </p>
        </div>
      </div>
    </div>
  );
}



