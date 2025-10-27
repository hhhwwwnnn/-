
import React from 'react';
import type { Plant } from '../types';

interface DictionaryCardProps {
  plant: Plant;
}

const DictionaryCard: React.FC<DictionaryCardProps> = ({ plant }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 ease-in-out">
      <img src={plant.imageUrl} alt={plant.name} className="w-full h-48 object-cover" />
      <div className="p-6">
        <h3 className="text-2xl font-bold text-green-800">{plant.name}</h3>
        <p className="text-sm italic text-gray-500 mb-2">{plant.scientificName}</p>
        <p className="text-gray-600 mb-4">{plant.description}</p>
        <div className="space-y-3 text-sm">
          <div className="flex items-start">
            <span className="font-bold text-green-700 w-20 flex-shrink-0">💧 Watering:</span>
            <span className="text-gray-700">{plant.care.watering}</span>
          </div>
          <div className="flex items-start">
            <span className="font-bold text-green-700 w-20 flex-shrink-0">☀️ Sunlight:</span>
            <span className="text-gray-700">{plant.care.sunlight}</span>
          </div>
          <div className="flex items-start">
            <span className="font-bold text-green-700 w-20 flex-shrink-0">🌱 Soil:</span>
            <span className="text-gray-700">{plant.care.soil}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DictionaryCard;
