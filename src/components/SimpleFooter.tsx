import { Facebook, Instagram, Twitter } from 'lucide-react';

export function SimpleFooter() {
  return (
    <footer className="bg-gray-900 text-white py-8 md:py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-6 md:mb-8">
          <div>
            <h4 className="mb-3 md:mb-4 text-sm md:text-base">Werken bij</h4>
            <p className="text-gray-400 text-xs md:text-sm">
              Word onderdeel van ons team
            </p>
          </div>
          
          <div>
            <h4 className="mb-3 md:mb-4 text-sm md:text-base">Over ons</h4>
            <p className="text-gray-400 text-xs md:text-sm">
              Onze verhaal en missie
            </p>
          </div>
          
          <div>
            <h4 className="mb-3 md:mb-4 text-sm md:text-base">Catering</h4>
            <p className="text-gray-400 text-xs md:text-sm">
              Voor al uw evenementen
            </p>
          </div>
          
          <div>
            <h4 className="mb-3 md:mb-4 text-sm md:text-base">Franchise</h4>
            <p className="text-gray-400 text-xs md:text-sm">
              Start uw eigen restaurant
            </p>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-4 md:pt-6 text-center text-xs md:text-sm text-gray-400">
          <p>© 2026 Spare Rib Express. Alle rechten voorbehouden.</p>
        </div>
      </div>
    </footer>
  );
}