import { useState } from 'react';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { OnePlusOneDealPage } from './OnePlusOneDealPage';

interface OnePlusOneDealFlowProps {
  onClose: () => void;
  onAddToCart?: () => void;
}

type Step = 'menu' | 'pasta' | 'drink' | 'dessert';

export function OnePlusOneDealFlow({ onClose, onAddToCart }: OnePlusOneDealFlowProps) {
  const [currentStep, setCurrentStep] = useState<Step>('menu');

  if (currentStep === 'pasta') {
    return (
      <OnePlusOneDealPage
        onClose={() => setCurrentStep('menu')}
        onAddToCart={onAddToCart}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={onClose}
              className="hover:bg-gray-100 p-2 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Maak je keuze</h1>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-6 max-w-2xl">
        <div className="space-y-4">
          {/* First Pasta Selection Card */}
          <button
            onClick={() => setCurrentStep('pasta')}
            className="w-full bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all flex items-center justify-between group"
          >
            <div className="text-left">
              <h2 className="text-xl font-bold text-gray-900 mb-1">Kies je pasta</h2>
              <p className="text-gray-500">Selecteer een pasta naar keuze</p>
            </div>
            <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-gray-600 transition-colors" />
          </button>

          {/* Second Pasta Selection Card */}
          <button
            onClick={() => setCurrentStep('pasta')}
            className="w-full bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all flex items-center justify-between group"
          >
            <div className="text-left">
              <h2 className="text-xl font-bold text-gray-900 mb-1">Kies je pasta</h2>
              <p className="text-gray-500">Selecteer een pasta naar keuze</p>
            </div>
            <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-gray-600 transition-colors" />
          </button>
        </div>
      </div>
    </div>
  );
}