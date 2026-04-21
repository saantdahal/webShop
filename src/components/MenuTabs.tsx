import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

const menuItems = {
  'spare-ribs': [
    { id: 1, name: 'Half Rack', price: '€18,95', image: 'https://images.unsplash.com/photo-1761314014872-41e958dab41e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3JrJTIwcmlicyUyMGJicSUyMHNhdWNlfGVufDF8fHx8MTc2OTk1OTE4Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
    { id: 2, name: 'Full Rack', price: '€32,95', image: 'https://images.unsplash.com/photo-1761314014872-41e958dab41e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3JrJTIwcmlicyUyMGJicSUyMHNhdWNlfGVufDF8fHx8MTc2OTk1OTE4Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
    { id: 3, name: 'Spare Ribs Platter', price: '€45,95', image: 'https://images.unsplash.com/photo-1761314014872-41e958dab41e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3JrJTIwcmlicyUyMGJicSUyMHNhdWNlfGVufDF8fHx8MTc2OTk1OTE4Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
  ],
  chicken: [
    { id: 4, name: 'BBQ Chicken Wings', price: '€12,95', image: 'https://images.unsplash.com/photo-1517984055083-fd6e1e788e54?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwY2hpY2tlbiUyMHdpbmdzfGVufDF8fHx8MTc2OTk1OTE4M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
    { id: 5, name: 'Hot Wings', price: '€13,95', image: 'https://images.unsplash.com/photo-1517984055083-fd6e1e788e54?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwY2hpY2tlbiUyMHdpbmdzfGVufDF8fHx8MTc2OTk1OTE4M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
  ],
  burgers: [
    { id: 6, name: 'Classic Burger', price: '€11,95', image: 'https://images.unsplash.com/photo-1651843465180-5965076f7368?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXJnZXIlMjBmcmllcyUyMG1lYWx8ZW58MXx8fHwxNzY5OTUyMTk5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
    { id: 7, name: 'BBQ Bacon Burger', price: '€13,95', image: 'https://images.unsplash.com/photo-1651843465180-5965076f7368?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXJnZXIlMjBmcmllcyUyMG1lYWx8ZW58MXx8fHwxNzY5OTUyMTk5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
  ],
  sides: [
    { id: 8, name: 'Caesar Salad', price: '€7,95', image: 'https://images.unsplash.com/photo-1654458804670-2f4f26ab3154?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWxhZCUyMGZyZXNoJTIwaGVhbHRoeXxlbnwxfHx8fDE3Njk5Mjc0Njl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
  ],
};

export function MenuTabs() {
  return (
    <section className="py-8 md:py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-6 md:mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl mb-2 text-red-600">Ons Menu</h2>
          <p className="text-base md:text-lg text-gray-600">Ontdek onze heerlijke gerechten</p>
        </div>
        
        <Tabs defaultValue="spare-ribs" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-6 md:mb-12 bg-gray-100 text-xs md:text-sm">
            <TabsTrigger value="spare-ribs" className="px-2 md:px-4">Spare Ribs</TabsTrigger>
            <TabsTrigger value="chicken" className="px-2 md:px-4">Chicken</TabsTrigger>
            <TabsTrigger value="burgers" className="px-2 md:px-4">Burgers</TabsTrigger>
            <TabsTrigger value="sides" className="px-2 md:px-4">Sides</TabsTrigger>
          </TabsList>
          
          {Object.entries(menuItems).map(([category, items]) => (
            <TabsContent key={category} value={category}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {items.map((item) => (
                  <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <ImageWithFallback 
                      src={item.image}
                      alt={item.name}
                      className="w-full h-40 md:h-48 object-cover"
                    />
                    <CardContent className="p-3 md:p-4">
                      <div className="flex justify-between items-center">
                        <h3 className="text-base md:text-lg">{item.name}</h3>
                        <span className="text-base md:text-lg text-red-600">{item.price}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}