'use client';

import { motion } from 'framer-motion';
import { Radio, Zap, MapPin, Battery } from 'lucide-react';
import { useState } from 'react';

interface FenceNode3DProps {
  className?: string;
}

export default function FenceNode3D({ className }: FenceNode3DProps) {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  return (
    <div className={className}>
      <div className="relative w-full max-w-md mx-auto">
        {/* Fence Node Render Container */}
        <div className="relative aspect-square bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-8 shadow-xl">
          {/* Fence Node Visualization */}
          <div 
            className="relative w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const y = e.clientY - rect.top;
              setRotation({
                x: (y / rect.height - 0.5) * 20,
                y: (x / rect.width - 0.5) * 20,
              });
            }}
            onMouseLeave={() => setRotation({ x: 0, y: 0 })}
          >
            <motion.div
              animate={{ rotateX: rotation.x, rotateY: rotation.y }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="relative w-48 h-32"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Main Node Body */}
              <div className="absolute inset-0 bg-gradient-to-br from-slate-600 to-slate-800 rounded-lg shadow-2xl border-2 border-slate-500">
                {/* Top Surface */}
                <div className="absolute inset-x-2 top-2 h-8 bg-gradient-to-b from-slate-500 to-slate-700 rounded border border-slate-400">
                  {/* Status LED */}
                  <div className="absolute top-1 right-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-lg shadow-green-500/50" />
                  </div>
                </div>

                {/* Antenna/Transmitter */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="w-1 h-6 bg-slate-500 rounded-full" />
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-slate-400 rounded-full" />
                </div>

                {/* Side Panels */}
                <div className="absolute left-0 top-8 bottom-8 w-2 bg-slate-700 rounded-r" />
                <div className="absolute right-0 top-8 bottom-8 w-2 bg-slate-700 rounded-l" />

                {/* Mounting Points */}
                <div className="absolute bottom-2 left-4 right-4 flex gap-2">
                  <div className="flex-1 h-4 bg-slate-900 rounded border border-slate-600" />
                  <div className="flex-1 h-4 bg-slate-900 rounded border border-slate-600" />
                </div>
              </div>

              {/* Ground Stake (if mounted) */}
              <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-1 h-12 bg-gradient-to-b from-slate-400 to-slate-600 rounded-full" />
            </motion.div>
          </div>

          {/* Feature Icons */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="grid grid-cols-2 gap-8 w-full px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex flex-col items-center gap-2"
              >
                <div className="p-3 bg-white/90 rounded-full shadow-lg">
                  <Radio className="w-6 h-6 text-blue-600" />
                </div>
                <span className="text-xs font-medium text-slate-700">RF Boundary</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col items-center gap-2"
              >
                <div className="p-3 bg-white/90 rounded-full shadow-lg">
                  <MapPin className="w-6 h-6 text-red-600" />
                </div>
                <span className="text-xs font-medium text-slate-700">500m Range</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-col items-center gap-2"
              >
                <div className="p-3 bg-white/90 rounded-full shadow-lg">
                  <Battery className="w-6 h-6 text-green-600" />
                </div>
                <span className="text-xs font-medium text-slate-700">2-Year Battery</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-col items-center gap-2"
              >
                <div className="p-3 bg-white/90 rounded-full shadow-lg">
                  <Zap className="w-6 h-6 text-yellow-600" />
                </div>
                <span className="text-xs font-medium text-slate-700">Low Power</span>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Specifications */}
        <div className="mt-6 space-y-2 text-sm text-slate-600">
          <div className="flex justify-between">
            <span className="font-medium">Weight:</span>
            <span>800g</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Battery Life:</span>
            <span>2+ years (AA batteries)</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Range:</span>
            <span>500m between nodes</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Durability:</span>
            <span>IP67 waterproof</span>
          </div>
        </div>
      </div>
    </div>
  );
}


