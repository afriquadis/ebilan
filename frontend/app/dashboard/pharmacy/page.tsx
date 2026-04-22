'use client';

import React from 'react';
import { motion } from 'framer-motion';
import DashboardLayout from '@/components/dashboard/DashboardLayout';

const products = [
  {
    id: 1,
    name: 'Vitamine C 1000mg',
    price: 15.99,
    category: 'Vitamines',
    image: '💊',
    benefits: ['Immunité', 'Antioxydant', 'Énergie'],
    rating: 4.5,
    reviews: 238,
  },
  {
    id: 2,
    name: 'Oméga-3 Omega-Plus',
    price: 24.99,
    category: 'Suppléments',
    image: '🐟',
    benefits: ['Cœur', 'Cerveau', 'Articulations'],
    rating: 4.7,
    reviews: 156,
  },
  {
    id: 3,
    name: 'Magnésium 200mg',
    price: 12.99,
    category: 'Minéraux',
    image: '✨',
    benefits: ['Sommeil', 'Détente', 'Muscles'],
    rating: 4.4,
    reviews: 312,
  },
  {
    id: 4,
    name: 'Complément Multivitamines',
    price: 19.99,
    category: 'Vitamines',
    image: '🌈',
    benefits: ['Santé globale', 'Énergie', 'Nutrition'],
    rating: 4.6,
    reviews: 425,
  },
];

export default function PharmacyPage() {
  const [filteredProducts, setFilteredProducts] = React.useState(products);
  const [selectedCategory, setSelectedCategory] = React.useState('All');
  const [cart, setCart] = React.useState<number[]>([]);

  const categories = ['All', ...new Set(products.map((p) => p.category))];

  const handleFilter = (category: string) => {
    setSelectedCategory(category);
    if (category === 'All') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter((p) => p.category === category));
    }
  };

  const addToCart = (productId: number) => {
    setCart([...cart, productId]);
  };

  return (
    <DashboardLayout>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-8"
      >
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold text-accent-500 mb-2">🛒 Pharmacie AFRIQUADIS</h1>
          <p className="text-gray-600">
            Découvrez notre sélection de produits de santé et de bien-être de qualité
          </p>
        </motion.div>

        {/* Category Filter */}
        <div className="flex gap-3 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleFilter(category)}
              className={`px-6 py-2 rounded-full font-medium transition whitespace-nowrap ${
                selectedCategory === category
                  ? 'bg-primary-500 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:border-primary-500'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              {/* Image */}
              <div className="bg-gradient-to-br from-primary-100 to-orange-100 h-32 flex items-center justify-center text-6xl">
                {product.image}
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="font-bold text-gray-800 mb-2">{product.name}</h3>
                <p className="text-xs text-gray-500 mb-3">{product.category}</p>

                {/* Benefits */}
                <div className="flex flex-wrap gap-1 mb-3">
                  {product.benefits.map((benefit) => (
                    <span
                      key={benefit}
                      className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full"
                    >
                      {benefit}
                    </span>
                  ))}
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4 text-sm">
                  <span className="text-yellow-400">★</span>
                  <span className="font-semibold">{product.rating}</span>
                  <span className="text-gray-500">({product.reviews})</span>
                </div>

                {/* Price and Button */}
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary-500">
                    {product.price}€
                  </span>
                  <button
                    onClick={() => addToCart(product.id)}
                    className="bg-primary-500 hover:bg-primary-600 text-white p-2 rounded-lg transition"
                  >
                    🛒
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Cart Info */}
        {cart.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed bottom-6 right-6 bg-primary-500 text-white rounded-full w-16 h-16 flex items-center justify-center shadow-lg text-2xl cursor-pointer hover:bg-primary-600 transition"
          >
            🛒 {cart.length}
          </motion.div>
        )}
      </motion.div>
    </DashboardLayout>
  );
}
