
import React, { useState, useMemo } from 'react';
import { PLANT_DICTIONARY_DATA, UI_TEXTS } from '../constants';
import type { Language } from '../types';
import DictionaryCard from './DictionaryCard';

interface PlantDictionaryProps {
  language: Language;
}

const PlantDictionary: React.FC<PlantDictionaryProps> = ({ language }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPlants = useMemo(() => {
    if (!searchTerm) {
      return PLANT_DICTIONARY_DATA;
    }
    return PLANT_DICTIONARY_DATA.filter(plant =>
      plant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      plant.scientificName.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <div className="container mx-auto max-w-6xl">
      <div className="mb-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-2">{UI_TEXTS.dictionary[language.code]}</h2>
        <p className="text-gray-600">Explore and learn about various houseplants.</p>
      </div>

      <div className="mb-8 max-w-lg mx-auto">
        <input
          type="text"
          placeholder={UI_TEXTS.searchPlaceholder[language.code]}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition-shadow"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPlants.map(plant => (
          <DictionaryCard key={plant.id} plant={plant} />
        ))}
      </div>
       {filteredPlants.length === 0 && (
          <p className="text-center text-gray-500 col-span-full">No plants found matching your search.</p>
        )}
    </div>
  );
};

export default PlantDictionary;
