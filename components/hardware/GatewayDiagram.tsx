'use client';

import { motion } from 'framer-motion';
import { Radio, Wifi, Cloud, Satellite, Zap } from 'lucide-react';

interface GatewayDiagramProps {
  className?: string;
}

export default function GatewayDiagram({ className }: GatewayDiagramProps) {
  return (
    <div className={className}>
      <div className="relative w-full max-w-2xl mx-auto">
        {/* Gateway Visualization */}
        <div className="relative bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-8 shadow-xl border border-slate-200">
          {/* Main Gateway Unit */}
          <div className="relative mx-auto w-48 h-64 bg-gradient-to-b from-slate-700 to-slate-900 rounded-lg shadow-2xl">
            {/* Antenna */}
            <div className="absolute -top-8 left-1/2 -translate-x-1/2">
              <div className="w-2 h-12 bg-slate-600 rounded-full" />
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-6 h-6 bg-slate-500 rounded-full" />
            </div>

            {/* Status LED */}
            <div className="absolute top-4 right-4">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-lg shadow-green-500/50" />
            </div>

            {/* Display Panel */}
            <div className="absolute inset-x-4 top-12 h-32 bg-slate-900 rounded border-2 border-slate-600">
              <div className="p-3 space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-green-400">STATUS</span>
                  <span className="text-green-400">● ONLINE</span>
                </div>
                <div className="text-xs text-slate-400 mt-2">
                  <div>Collars: 127</div>
                  <div>Uptime: 99.8%</div>
                  <div>Signal: -85 dBm</div>
                </div>
              </div>
            </div>

            {/* Ports */}
            <div className="absolute bottom-8 left-4 right-4 flex gap-2">
              <div className="flex-1 h-8 bg-slate-800 rounded border border-slate-600" />
              <div className="flex-1 h-8 bg-slate-800 rounded border border-slate-600" />
            </div>
          </div>

          {/* Connection Flow */}
          <div className="mt-8 space-y-4">
            {/* Collars to Gateway */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-4"
            >
              <div className="flex-1 flex items-center gap-3 p-4 bg-white rounded-lg shadow border border-slate-200">
                <div className="p-2 bg-blue-100 rounded">
                  <Radio className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <div className="font-medium text-sm">LoRaWAN Collars</div>
                  <div className="text-xs text-slate-500">127 active devices</div>
                </div>
              </div>
              <div className="w-12 h-0.5 bg-gradient-to-r from-blue-400 to-green-400" />
              <div className="p-2 bg-green-100 rounded">
                <Wifi className="w-5 h-5 text-green-600" />
              </div>
            </motion.div>

            {/* Gateway to Cloud */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="flex items-center gap-4"
            >
              <div className="p-2 bg-green-100 rounded">
                <Wifi className="w-5 h-5 text-green-600" />
              </div>
              <div className="w-12 h-0.5 bg-gradient-to-r from-green-400 to-purple-400" />
              <div className="flex-1 flex items-center gap-3 p-4 bg-white rounded-lg shadow border border-slate-200">
                <div className="p-2 bg-purple-100 rounded">
                  <Cloud className="w-5 h-5 text-purple-600" />
                </div>
                <div className="flex-1">
                  <div className="font-medium text-sm">Cloud Platform</div>
                  <div className="text-xs text-slate-500">Real-time sync</div>
                </div>
              </div>
            </motion.div>

            {/* Power Source */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex items-center justify-center gap-2 p-4 bg-yellow-50 rounded-lg border border-yellow-200"
            >
              <Zap className="w-5 h-5 text-yellow-600" />
              <span className="text-sm font-medium text-yellow-800">Solar Powered + Battery Backup</span>
            </motion.div>
          </div>
        </div>

        {/* Specifications */}
        <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
          <div className="p-4 bg-slate-50 rounded-lg">
            <div className="font-medium text-slate-700 mb-1">Coverage</div>
            <div className="text-slate-600">15km radius</div>
          </div>
          <div className="p-4 bg-slate-50 rounded-lg">
            <div className="font-medium text-slate-700 mb-1">Capacity</div>
            <div className="text-slate-600">500+ collars</div>
          </div>
          <div className="p-4 bg-slate-50 rounded-lg">
            <div className="font-medium text-slate-700 mb-1">Connectivity</div>
            <div className="text-slate-600">4G/5G + Satellite</div>
          </div>
          <div className="p-4 bg-slate-50 rounded-lg">
            <div className="font-medium text-slate-700 mb-1">Uptime</div>
            <div className="text-slate-600">99.8% SLA</div>
          </div>
        </div>
      </div>
    </div>
  );
}



