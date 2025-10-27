
import React, { useState, useCallback } from 'react';
import { analyzePlantImage } from '../services/geminiService';
import type { Language, AnalysisResult } from '../types';
import { UI_TEXTS } from '../constants';
import ResultCard from './ResultCard';
import Loader from './Loader';

interface PlantAnalyzerProps {
  language: Language;
}

const fileToBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = (error) => reject(error);
  });

const PlantAnalyzer: React.FC<PlantAnalyzerProps> = ({ language }) => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  
  const langCode = language.code;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      setAnalysisResult(null);
      setError(null);
    }
  };

  const handleAnalyzeClick = useCallback(async () => {
    if (!imageFile) {
      setError('Please upload an image first.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const base64Data = await fileToBase64(imageFile);
      const result = await analyzePlantImage(base64Data, imageFile.type, language);
      setAnalysisResult(result);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Analysis failed: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  }, [imageFile, language]);

  return (
    <div className="container mx-auto max-w-4xl">
      <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-green-800 mb-4">{UI_TEXTS.uploadPrompt[langCode]}</h2>
            <label
              htmlFor="plant-upload"
              className="mt-2 flex justify-center w-full h-64 px-6 pt-5 pb-6 border-2 border-green-300 border-dashed rounded-md cursor-pointer hover:border-green-500 transition-colors"
            >
              {imagePreview ? (
                <img src={imagePreview} alt="Plant preview" className="object-contain h-full w-full" />
              ) : (
                <div className="space-y-1 text-center">
                  <svg
                    className="mx-auto h-12 w-12 text-gray-400"
                    stroke="currentColor"
                    fill="none"
                    viewBox="0 0 48 48"
                    aria-hidden="true"
                  >
                    <path
                      d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <div className="flex text-sm text-gray-600">
                    <p className="pl-1">{UI_TEXTS.uploadInstruction[langCode]}</p>
                  </div>
                  <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                </div>
              )}
              <input id="plant-upload" name="plant-upload" type="file" className="sr-only" accept="image/*" onChange={handleFileChange} />
            </label>
            {imageFile && (
                <button
                    onClick={handleAnalyzeClick}
                    disabled={isLoading}
                    className="mt-4 w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-700 disabled:bg-green-300 transition-all duration-300 transform hover:scale-105 shadow-md"
                >
                    {isLoading ? UI_TEXTS.analyzing[langCode] : UI_TEXTS.analyzeButton[langCode]}
                </button>
            )}
          </div>

          <div className="flex-1">
            {isLoading && <Loader message={UI_TEXTS.analyzing[langCode]} />}
            {error && <div className="text-red-600 bg-red-100 p-4 rounded-lg">{error}</div>}
            {analysisResult && (
              <div className="animate-fade-in">
                <h3 className="text-3xl font-bold text-center text-green-800 mb-4">{analysisResult.plantName}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <ResultCard title={UI_TEXTS.healthStatus[langCode]} percentage={analysisResult.healthStatus} />
                  <ResultCard title={UI_TEXTS.wateringNeeds[langCode]} percentage={analysisResult.wateringNeeds} />
                  <ResultCard title={UI_TEXTS.sunlightNeeds[langCode]} percentage={analysisResult.sunlightNeeds} />
                </div>
                 <div className="mt-6 space-y-4">
                  <div>
                    <h4 className="font-bold text-lg text-green-700">{UI_TEXTS.careInstructions[langCode]}</h4>
                    <p className="text-gray-600 text-sm mt-1">{analysisResult.careInstructions}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-green-700">{UI_TEXTS.fertilizer[langCode]}</h4>
                    <p className="text-gray-600 text-sm mt-1">{analysisResult.fertilizerRecommendation}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlantAnalyzer;
