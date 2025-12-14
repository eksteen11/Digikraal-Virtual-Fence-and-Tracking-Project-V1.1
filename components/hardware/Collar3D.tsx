'use client';

import { motion } from 'framer-motion';
import { Battery, Radio, MapPin, Activity } from 'lucide-react';
import { useState } from 'react';

interface Collar3DProps {
  className?: string;
}

export default function Collar3D({ className }: Collar3DProps) {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  return (
    <div className={className}>
      <div className="relative w-full max-w-md mx-auto">
        {/* Collar Render Container */}
        <div className="relative aspect-square bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-8 shadow-xl">
          {/* Collar Visualization */}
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
              className="relative w-3/4 h-32"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Main Collar Band */}
              <div className="absolute inset-0 bg-gradient-to-r from-slate-700 via-slate-600 to-slate-700 rounded-full shadow-2xl">
                {/* Solar Panel */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-8 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg shadow-lg">
                  <div className="absolute inset-0 grid grid-cols-4 gap-0.5 p-1">
                    {Array.from({ length: 8 }).map((_, i) => (
                      <div key={i} className="bg-blue-400/30 rounded-sm" />
                    ))}
                  </div>
                </div>
                
                {/* Control Unit */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-20 h-12 bg-slate-800 rounded-lg shadow-xl border-2 border-slate-600">
                  <div className="absolute inset-1 bg-slate-900 rounded flex items-center justify-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Feature Icons */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="grid grid-cols-2 gap-8 w-full px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex flex-col items-center gap-2"
              >
                <div className="p-3 bg-white/90 rounded-full shadow-lg">
                  <Battery className="w-6 h-6 text-green-600" />
                </div>
                <span className="text-xs font-medium text-slate-700">Solar Powered</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col items-center gap-2"
              >
                <div className="p-3 bg-white/90 rounded-full shadow-lg">
                  <Radio className="w-6 h-6 text-blue-600" />
                </div>
                <span className="text-xs font-medium text-slate-700">LoRaWAN</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-col items-center gap-2"
              >
                <div className="p-3 bg-white/90 rounded-full shadow-lg">
                  <MapPin className="w-6 h-6 text-red-600" />
                </div>
                <span className="text-xs font-medium text-slate-700">GPS Tracking</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-col items-center gap-2"
              >
                <div className="p-3 bg-white/90 rounded-full shadow-lg">
                  <Activity className="w-6 h-6 text-purple-600" />
                </div>
                <span className="text-xs font-medium text-slate-700">Health Monitor</span>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Specifications */}
        <div className="mt-6 space-y-2 text-sm text-slate-600">
          <div className="flex justify-between">
            <span className="font-medium">Weight:</span>
            <span>450g</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Battery Life:</span>
            <span>5+ years (solar)</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Range:</span>
            <span>15km to gateway</span>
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



