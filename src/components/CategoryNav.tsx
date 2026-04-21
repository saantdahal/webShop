import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef } from 'react';

interface CategoryNavProps {
  onCategoryClick?: () => void;
}

const categories = [
  { id: 1, name: "Pasta's met kip", emoji: "🍗" },
  { id: 2, name: "Pasta's met vis", emoji: "🐟" },
  { id: 3, name: 'Pasta meatlovers', emoji: "🥩" },
  { id: 4, name: "Yamie's favorites", emoji: "⭐" },
  { id: 5, name: 'Side dishes', emoji: "🍟" },
  { id: 6, name: 'Desserts', emoji: "🍰" },
  { id: 7, name: 'Drinks', emoji: "🥤" },
];

export function CategoryNav({ onCategoryClick }: CategoryNavProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 200;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="bg-white py-3 md:py-4 relative">
      <div className="container mx-auto px-2 md:px-4">
        <div className="flex items-center gap-1 md:gap-2">
          {/* Desktop scroll buttons */}
          <button 
            onClick={() => scroll('left')}
            className="hidden md:block bg-white rounded-full p-2 shadow-md hover:bg-gray-50 flex-shrink-0 z-10 border border-gray-200"
          >
            <ChevronLeft className="w-5 h-5 text-gray-700" />
          </button>
          
          {/* Scrollable categories */}
          <div 
            ref={scrollRef}
            className="flex gap-3 md:gap-4 overflow-x-auto scrollbar-hide scroll-smooth px-2 -mx-2"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {categories.map((category) => {
              return (
                <button
                  key={category.id}
                  onClick={onCategoryClick}
                  className="flex flex-col items-center gap-1 md:gap-2 min-w-fit group"
                >
                  <div className="bg-black rounded-full w-14 h-14 md:w-16 md:h-16 flex items-center justify-center group-hover:bg-gray-800 transition-colors shadow-md">
                    <span className="text-2xl md:text-3xl">{category.emoji}</span>
                  </div>
                  <span className="text-xs md:text-sm whitespace-nowrap text-gray-900">{category.name}</span>
                </button>
              );
            })}
          </div>
          
          {/* Desktop scroll buttons */}
          <button 
            onClick={() => scroll('right')}
            className="hidden md:block bg-white rounded-full p-2 shadow-md hover:bg-gray-50 flex-shrink-0 z-10 border border-gray-200"
          >
            <ChevronRight className="w-5 h-5 text-gray-700" />
          </button>
        </div>
      </div>
    </div>
  );
}