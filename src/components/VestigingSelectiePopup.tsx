import { X, MapPin, Store, Clock, Navigation } from 'lucide-react';
import { useState } from 'react';
import { Input } from './ui/input';

interface VestigingSelectiePopupProps {
  onClose: () => void;
  onSelectVestiging: (vestiging: string) => void;
}

const vestigingen = [
  { id: 1, name: 'Amsterdam Centrum', address: 'Damstraat 12, 1012 JM Amsterdam', distance: '2.3 km', openTijd: '11:00 - 22:00' },
  { id: 2, name: 'Amsterdam West', address: 'Jan Evertsenstraat 45, 1056 AB Amsterdam', distance: '3.7 km', openTijd: '11:00 - 22:00' },
  { id: 3, name: 'Amsterdam Zuid', address: 'Beethovenstraat 78, 1077 JN Amsterdam', distance: '4.2 km', openTijd: '11:00 - 22:00' },
  { id: 4, name: 'Amsterdam Oost', address: 'Javastraat 23, 1094 HA Amsterdam', distance: '5.1 km', openTijd: '11:00 - 22:00' },
  { id: 5, name: 'Amsterdam Noord', address: 'IJdoornlaan 891, 1024 PN Amsterdam', distance: '6.8 km', openTijd: '11:00 - 22:00' },
];

export function VestigingSelectiePopup({ onClose, onSelectVestiging }: VestigingSelectiePopupProps) {
  const [postcode, setPostcode] = useState('');

  const handlePostcodeInput = (value: string) => {
    const numericValue = value.replace(/\D/g, '').slice(0, 4);
    setPostcode(numericValue);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />
      
      {/* Popup */}
      <div className="relative bg-white rounded-t-2xl md:rounded-2xl w-full md:max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-xl font-bold">Kies een vestiging</h2>
          <button
            onClick={onClose}
            className="hover:bg-gray-100 rounded-full p-2 transition-colors"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Postcode Input */}
        <div className="p-4 border-b border-gray-200 bg-gray-50">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Voer je postcode in (4 cijfers)
          </label>
          <div className="relative">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              placeholder="bijv. 1234"
              value={postcode}
              onChange={(e) => handlePostcodeInput(e.target.value)}
              maxLength={4}
              className="pl-12 pr-4 py-3 text-center text-lg tracking-widest"
            />
          </div>
        </div>

        {/* Vestigingen List */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-4 space-y-3">
            {vestigingen.map((vestiging) => (
              <button
                key={vestiging.id}
                onClick={() => {
                  onSelectVestiging(vestiging.name);
                  onClose();
                }}
                className="w-full bg-white border-2 border-gray-200 hover:border-yellow-600 rounded-xl p-4 transition-all text-left"
              >
                <div className="flex items-start gap-3">
                  <div className="bg-yellow-100 rounded-full p-2 flex-shrink-0">
                    <Store className="w-5 h-5 text-yellow-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-base mb-1">{vestiging.name}</h3>
                    <div className="flex items-start gap-2 text-sm text-gray-600 mb-1">
                      <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                      <span>{vestiging.address}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1 text-gray-600">
                        <Navigation className="w-4 h-4" />
                        <span>{vestiging.distance}</span>
                      </div>
                      <div className="flex items-center gap-1 text-gray-600">
                        <Clock className="w-4 h-4" />
                        <span>{vestiging.openTijd}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}