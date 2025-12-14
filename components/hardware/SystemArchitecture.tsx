'use client';

import { motion } from 'framer-motion';
import { Radio, Wifi, Cloud, Smartphone, Database, Shield } from 'lucide-react';

interface SystemArchitectureProps {
  className?: string;
}

export default function SystemArchitecture({ className }: SystemArchitectureProps) {
  const components = [
    {
      icon: Radio,
      title: 'Smart Collars',
      description: 'GPS tracking, health monitoring, virtual fence compliance',
      color: 'blue',
      position: 'top-left',
    },
    {
      icon: Wifi,
      title: 'Field Gateway',
      description: 'LoRaWAN base station, 15km range, solar powered',
      color: 'green',
      position: 'top-center',
    },
    {
      icon: Cloud,
      title: 'Cloud Platform',
      description: 'Real-time data processing, analytics, alerts',
      color: 'purple',
      position: 'top-right',
    },
    {
      icon: Smartphone,
      title: 'Mobile App',
      description: 'Live monitoring, alerts, virtual fence management',
      color: 'orange',
      position: 'bottom-left',
    },
    {
      icon: Database,
      title: 'Data Analytics',
      description: 'Historical trends, pasture utilization, health insights',
      color: 'indigo',
      position: 'bottom-center',
    },
    {
      icon: Shield,
      title: 'Security',
      description: 'Encrypted communications, secure data storage',
      color: 'red',
      position: 'bottom-right',
    },
  ];

  const colorClasses = {
    blue: 'bg-blue-100 text-blue-600 border-blue-200',
    green: 'bg-green-100 text-green-600 border-green-200',
    purple: 'bg-purple-100 text-purple-600 border-purple-200',
    orange: 'bg-orange-100 text-orange-600 border-orange-200',
    indigo: 'bg-indigo-100 text-indigo-600 border-indigo-200',
    red: 'bg-red-100 text-red-600 border-red-200',
  };

  return (
    <div className={className}>
      <div className="max-w-5xl mx-auto">
        <div className="mb-8 text-center">
          <h3 className="text-2xl font-bold text-slate-900 mb-2">System Architecture</h3>
          <p className="text-slate-600">End-to-end infrastructure for livestock intelligence</p>
        </div>

        {/* Architecture Diagram */}
        <div className="relative bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-8 shadow-xl border border-slate-200">
          {/* Top Row */}
          <div className="grid grid-cols-3 gap-4 mb-4">
            {components.slice(0, 3).map((component, index) => {
              const Icon = component.icon;
              return (
                <motion.div
                  key={component.title}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-6 rounded-lg border-2 ${colorClasses[component.color as keyof typeof colorClasses]} hover:shadow-lg transition-shadow`}
                >
                  <Icon className="w-8 h-8 mb-3" />
                  <h4 className="font-semibold mb-2">{component.title}</h4>
                  <p className="text-xs opacity-80">{component.description}</p>
                </motion.div>
              );
            })}
          </div>

          {/* Connection Lines */}
          <div className="relative h-12 mb-4">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <motion.path
                d="M 10 50 Q 50 30, 90 50"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                className="text-slate-300"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
              />
              <motion.path
                d="M 10 50 Q 50 70, 90 50"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                className="text-slate-300"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 0.7 }}
              />
            </svg>
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-3 gap-4">
            {components.slice(3).map((component, index) => {
              const Icon = component.icon;
              return (
                <motion.div
                  key={component.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: (index + 3) * 0.1 }}
                  className={`p-6 rounded-lg border-2 ${colorClasses[component.color as keyof typeof colorClasses]} hover:shadow-lg transition-shadow`}
                >
                  <Icon className="w-8 h-8 mb-3" />
                  <h4 className="font-semibold mb-2">{component.title}</h4>
                  <p className="text-xs opacity-80">{component.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Data Flow Description */}
        <div className="mt-8 p-6 bg-white rounded-lg shadow-sm border border-slate-200">
          <h4 className="font-semibold text-slate-900 mb-3">Data Flow</h4>
          <div className="space-y-2 text-sm text-slate-600">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full" />
              <span>Collars transmit GPS, health, and activity data via LoRaWAN</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              <span>Field Gateway aggregates and forwards data to cloud platform</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full" />
              <span>Cloud processes data, generates alerts, and updates analytics</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-orange-500 rounded-full" />
              <span>Mobile app receives real-time updates and notifications</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}



