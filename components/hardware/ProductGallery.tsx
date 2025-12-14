'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import Collar3D from './Collar3D';
import GatewayDiagram from './GatewayDiagram';
import FenceNode3D from './FenceNode3D';
import Drone3D from './Drone3D';

interface ProductGalleryProps {
  className?: string;
}

const products = [
  {
    id: 'collar',
    name: 'Smart Collar',
    description: 'GPS tracking and health monitoring collar',
    component: Collar3D,
    color: 'blue',
  },
  {
    id: 'gateway',
    name: 'Field Gateway',
    description: 'LoRaWAN base station with 15km range',
    component: GatewayDiagram,
    color: 'green',
  },
  {
    id: 'fence-node',
    name: 'Virtual Fence Node',
    description: 'RF boundary marker for virtual fencing',
    component: FenceNode3D,
    color: 'purple',
  },
  {
    id: 'drone',
    name: 'Agricultural Drone',
    description: 'Aerial survey and LoRaWAN relay',
    component: Drone3D,
    color: 'orange',
  },
];

export default function ProductGallery({ className }: ProductGalleryProps) {
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const selectedIndex = selectedProduct 
    ? products.findIndex(p => p.id === selectedProduct)
    : currentIndex;

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % products.length);
  };

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  const openModal = (productId: string) => {
    setSelectedProduct(productId);
  };

  const closeModal = () => {
    setSelectedProduct(null);
  };

  const currentProduct = products[selectedIndex];
  const CurrentComponent = currentProduct?.component;

  return (
    <div className={className}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 text-center">
          <h3 className="text-3xl font-bold text-slate-900 mb-2">Hardware Product Gallery</h3>
          <p className="text-slate-600">Explore our complete range of livestock intelligence hardware</p>
        </div>

        {/* Product Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {products.map((product, index) => {
            const ProductComponent = product.component;
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
                onClick={() => openModal(product.id)}
              >
                <div className="aspect-square bg-gradient-to-br from-slate-50 to-slate-100 p-6">
                  <ProductComponent className="h-full" />
                </div>
                <div className="p-6">
                  <h4 className="font-semibold text-slate-900 mb-1">{product.name}</h4>
                  <p className="text-sm text-slate-600">{product.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Main Carousel */}
        <div className="relative bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          <div className="relative aspect-video bg-gradient-to-br from-slate-50 to-slate-100">
            {CurrentComponent && (
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="absolute inset-0 flex items-center justify-center p-8"
              >
                <CurrentComponent className="w-full h-full max-w-2xl" />
              </motion.div>
            )}
          </div>

          {/* Navigation */}
          <div className="absolute inset-y-0 left-0 flex items-center">
            <button
              onClick={handlePrevious}
              className="ml-4 p-2 bg-white/90 rounded-full shadow-lg hover:bg-white transition-colors"
              aria-label="Previous product"
            >
              <ChevronLeft className="w-6 h-6 text-slate-700" />
            </button>
          </div>
          <div className="absolute inset-y-0 right-0 flex items-center">
            <button
              onClick={handleNext}
              className="mr-4 p-2 bg-white/90 rounded-full shadow-lg hover:bg-white transition-colors"
              aria-label="Next product"
            >
              <ChevronRight className="w-6 h-6 text-slate-700" />
            </button>
          </div>

          {/* Product Info */}
          <div className="p-6 bg-white">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-2xl font-bold text-slate-900 mb-1">
                  {currentProduct?.name}
                </h4>
                <p className="text-slate-600">{currentProduct?.description}</p>
              </div>
              <div className="flex gap-2">
                {products.map((product, index) => (
                  <button
                    key={product.id}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      index === currentIndex
                        ? 'bg-slate-900'
                        : 'bg-slate-300 hover:bg-slate-400'
                    }`}
                    aria-label={`View ${product.name}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Modal for Full View */}
        {selectedProduct && (
          <div
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-white border-b border-slate-200 p-4 flex items-center justify-between z-10">
                <h3 className="text-2xl font-bold text-slate-900">
                  {products.find(p => p.id === selectedProduct)?.name}
                </h3>
                <button
                  onClick={closeModal}
                  className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                  aria-label="Close"
                >
                  <X className="w-6 h-6 text-slate-700" />
                </button>
              </div>
              <div className="p-8">
                {(() => {
                  const ProductComponent = products.find(p => p.id === selectedProduct)?.component;
                  return ProductComponent ? (
                    <ProductComponent className="w-full" />
                  ) : null;
                })()}
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}


