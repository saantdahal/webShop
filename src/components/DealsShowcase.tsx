import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function DealsShowcase() {
  return (
    <section className="py-8 md:py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="mb-6 md:mb-8">
          <h2 className="text-3xl md:text-4xl lg:text-5xl mb-2">Specials</h2>
        </div>
        
        <Card className="overflow-hidden hover:shadow-lg transition-shadow">
          <div className="relative">
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1619264437738-0c22e4d22f27?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmllbnRhbCUyMHJpYnMlMjBhc2lhbiUyMHdvbWFuJTIwZWF0aW5nJTIwY2hvcHN0aWNrc3xlbnwxfHx8fDE3Njk5NzU2NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="The Oriental Ribs"
              className="w-full h-64 md:h-80 lg:h-96 object-cover"
            />
          </div>
          <CardContent className="p-4 md:p-6 lg:p-8">
            <h3 className="text-2xl md:text-3xl mb-3 md:mb-4">The Oriental Ribs</h3>
            <p className="text-gray-600 text-sm md:text-base mb-4 md:mb-6">
              Sappig, vol van smaak en licht zoet met een Oosterse twist. Of het nu Valentijnsdag, Chinees Nieuwjaar of een gezellig diner thuis is, deze smaak maakt elk moment bijzonder!
            </p>
            <Button className="w-full bg-yellow-400 hover:bg-yellow-500 text-black text-base md:text-lg py-5 md:py-6">
              Bestel nu!
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}