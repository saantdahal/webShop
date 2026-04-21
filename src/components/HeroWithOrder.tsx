import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Navigation } from 'lucide-react';
import heroImage from 'figma:asset/f7bd907f9def79c3e7c80e84309392aeec6f1667.png';

interface HeroWithOrderProps {
  onPostcodeChange?: (postcode: string, type: 'bezorgen' | 'afhalen') => void;
}

export function HeroWithOrder({ onPostcodeChange }: HeroWithOrderProps = {}) {
  const [activeTab, setActiveTab] = useState('bezorgen');
  const [deliveryPostcode, setDeliveryPostcode] = useState('');
  const [pickupPostcode, setPickupPostcode] = useState('');
  const [videoError, setVideoError] = useState(false);

  const handlePostcodeInput = (value: string, setter: (val: string) => void, type: 'bezorgen' | 'afhalen') => {
    // Only allow numbers and limit to 4 digits
    const numericValue = value.replace(/\D/g, '').slice(0, 4);
    setter(numericValue);
    
    // Notify parent when postcode is complete (4 digits)
    if (numericValue.length === 4 && onPostcodeChange) {
      onPostcodeChange(numericValue, type);
    }
  };

  return (
    <section className="relative h-[500px] md:h-[500px] overflow-hidden">
      {/* Background Image with Ken Burns Effect */}
      <div className="absolute inset-0">
        <div 
          className="w-[110%] h-[110%] -left-[5%] -top-[5%] absolute bg-cover bg-center"
          style={{ 
            backgroundImage: `url(${heroImage})`,
            animation: 'kenBurns 15s ease-in-out infinite alternate'
          }}
        />
        <div className="absolute inset-0 bg-black/40 z-10"></div>
      </div>
      
      {/* Add keyframes for Ken Burns pan and zoom effect */}
      <style>{`
        @keyframes kenBurns {
          0% {
            transform: scale(1) translate(0, 0);
          }
          50% {
            transform: scale(1.15) translate(-3%, -2%);
          }
          100% {
            transform: scale(1.08) translate(2%, 1%);
          }
        }
      `}</style>
      
      {/* Order Card */}
      <div className="relative z-10 container mx-auto px-4 h-full flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-2xl w-full max-w-md p-4 md:p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-4 md:mb-6">
              <TabsTrigger value="bezorgen" className="flex items-center gap-1 md:gap-2 text-sm md:text-base">
                <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                </svg>
                Bezorgen
              </TabsTrigger>
              <TabsTrigger value="afhalen" className="flex items-center gap-1 md:gap-2 text-sm md:text-base">
                <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Afhalen
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="bezorgen" className="space-y-3 md:space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Postcode (4 cijfers)</label>
                <Input 
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  placeholder="bijv. 1234"
                  value={deliveryPostcode}
                  onChange={(e) => handlePostcodeInput(e.target.value, setDeliveryPostcode, 'bezorgen')}
                  maxLength={4}
                  className="py-5 md:py-6 text-sm md:text-base text-center text-lg tracking-widest"
                />
              </div>
              
              <button className="flex items-center gap-2 text-xs md:text-sm hover:text-red-600 transition-colors">
                <Navigation className="w-3 h-3 md:w-4 md:h-4" />
                Mijn locatie
              </button>
              
              <p className="text-xs md:text-sm text-gray-500 text-center pt-2">
                Inloggen om opgeslagen adres te tonen
              </p>
            </TabsContent>
            
            <TabsContent value="afhalen" className="space-y-3 md:space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Postcode (4 cijfers)</label>
                <Input 
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  placeholder="bijv. 1234"
                  value={pickupPostcode}
                  onChange={(e) => handlePostcodeInput(e.target.value, setPickupPostcode, 'afhalen')}
                  maxLength={4}
                  className="py-5 md:py-6 text-sm md:text-base text-center text-lg tracking-widest"
                />
              </div>
              
              <button className="flex items-center gap-2 text-xs md:text-sm hover:text-red-600 transition-colors">
                <Navigation className="w-3 h-3 md:w-4 md:h-4" />
                Restaurants bij mij in de buurt
              </button>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
}