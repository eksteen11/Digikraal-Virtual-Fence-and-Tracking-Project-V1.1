'use client';

import { motion } from 'framer-motion';
import { Radio, Camera, MapPin, Zap } from 'lucide-react';
import { useState } from 'react';

interface Drone3DProps {
  className?: string;
}

export default function Drone3D({ className }: Drone3DProps) {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  return (
    <div className={className}>
      <div className="relative w-full max-w-md mx-auto">
        {/* Drone Render Container */}
        <div className="relative aspect-square bg-gradient-to-br from-blue-50 to-slate-100 rounded-2xl p-8 shadow-xl">
          {/* Drone Visualization */}
          <div 
            className="relative w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const y = e.clientY - rect.top;
              setRotation({
                x: (y / rect.height - 0.5) * 15,
                y: (x / rect.width - 0.5) * 15,
              });
            }}
            onMouseLeave={() => setRotation({ x: 0, y: 0 })}
          >
            <motion.div
              animate={{ rotateX: rotation.x, rotateY: rotation.y }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="relative w-64 h-64"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Main Body */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-16 bg-gradient-to-br from-slate-700 to-slate-900 rounded-lg shadow-2xl border-2 border-slate-600">
                  {/* Camera Gimbal */}
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-slate-800 rounded-full border-2 border-slate-600">
                    <div className="absolute inset-1 bg-slate-900 rounded-full" />
                  </div>
                  
                  {/* Status LED */}
                  <div className="absolute top-2 right-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-lg shadow-green-500/50" />
                  </div>
                </div>
              </div>

              {/* Propellers */}
              {[
                { x: -20, y: -20, angle: 0 },
                { x: 20, y: -20, angle: 90 },
                { x: -20, y: 20, angle: 180 },
                { x: 20, y: 20, angle: 270 },
              ].map((prop, index) => (
                <motion.div
                  key={index}
                  className="absolute"
                  style={{
                    left: `calc(50% + ${prop.x}px)`,
                    top: `calc(50% + ${prop.y}px)`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 0.5,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                >
                  {/* Propeller Arm */}
                  <div className="absolute -translate-x-1/2 -translate-y-1/2 w-1 h-12 bg-slate-600 rounded-full" />
                  {/* Propeller */}
                  <div className="absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 border-2 border-slate-500 rounded-full" />
                  <div className="absolute -translate-x-1/2 -translate-y-1/2 w-8 h-1 bg-slate-500" />
                  <div className="absolute -translate-x-1/2 -translate-y-1/2 w-1 h-8 bg-slate-500" />
                </motion.div>
              ))}

              {/* Landing Gear */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-8">
                <div className="w-1 h-8 bg-slate-600 rounded-full" />
                <div className="w-1 h-8 bg-slate-600 rounded-full" />
              </div>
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
                <span className="text-xs font-medium text-slate-700">LoRaWAN Relay</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col items-center gap-2"
              >
                <div className="p-3 bg-white/90 rounded-full shadow-lg">
                  <Camera className="w-6 h-6 text-purple-600" />
                </div>
                <span className="text-xs font-medium text-slate-700">Aerial Survey</span>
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
                <span className="text-xs font-medium text-slate-700">10km Range</span>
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
                <span className="text-xs font-medium text-slate-700">45min Flight</span>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Specifications */}
        <div className="mt-6 space-y-2 text-sm text-slate-600">
          <div className="flex justify-between">
            <span className="font-medium">Flight Time:</span>
            <span>45 minutes</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Range:</span>
            <span>10km radius</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Payload:</span>
            <span>5kg</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Integration:</span>
            <span>LoRaWAN + Camera</span>
          </div>
        </div>
      </div>
    </div>
  );
}


