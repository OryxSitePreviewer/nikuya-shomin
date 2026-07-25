import { useState, useMemo } from 'react';
import { MENU_ITEMS } from '../data/restaurantData';
import { CategoryType, MenuItem } from '../types';
import { Search, Flame, Sparkles, Filter, Info, X, ChefHat, Heart } from 'lucide-react';

export function DigitalMenu() {
  const [activeCategory, setActiveCategory] = useState<CategoryType | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const categories = [
    { id: 'all', label: 'Full Menu', icon: '🍲' },
    { id: 'broths', label: 'Signature Broths', icon: '🫕' },
    { id: 'grill-meats', label: 'Grill Meats', icon: '🥩' },
    { id: 'seafood-veg', label: 'Seafood & Veggies', icon: '🦐' },
    { id: 'appetizers', label: 'Appetizers', icon: '🧆' },
    { id: 'drinks-desserts', label: 'Drinks & Desserts', icon: '🍵' },
  ];

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.japaneseName.includes(searchQuery) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="menu" className="py-16 lg:py-24 bg-transparent relative border-t border-zinc-900/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-700 text-white border border-red-500 font-extrabold text-xs uppercase tracking-wider">
            <ChefHat className="w-3.5 h-3.5 text-white" />
            <span>Interactive Digital Menu</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-jp-serif tracking-tight">
            Explore Our Selection
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed font-medium">
            All ingredients are freshly prepared daily with authentic Japanese recipes. Click any item for pairing tips and detail profile.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8 bg-zinc-900/90 p-4 rounded-2xl border border-zinc-800 shadow-xl">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold whitespace-nowrap transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-red-600 text-white shadow-lg border border-red-500'
                    : 'bg-zinc-950 text-zinc-300 hover:bg-zinc-800 hover:text-white border border-zinc-800'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Search Input Bar */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search Wagyu, Sukiyaki..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-700 text-white text-xs sm:text-sm rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all placeholder:text-zinc-500 font-medium"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Menu Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-zinc-900 rounded-3xl border border-zinc-800 p-8 space-y-3">
            <Filter className="w-10 h-10 text-zinc-500 mx-auto" />
            <h3 className="font-bold text-white text-lg">No dishes found matching your search</h3>
            <p className="text-xs text-zinc-400">Try searching for different keywords or reset category filter.</p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="mt-2 bg-red-600 text-white font-extrabold text-xs px-4 py-2 rounded-xl hover:bg-red-700 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className="group bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 hover:border-red-600 shadow-xl hover:shadow-2xl hover:shadow-red-900/20 hover:scale-[1.03] hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                {/* Image Section */}
                <div className="relative h-48 overflow-hidden bg-zinc-950">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80" />

                  {/* Badges Overlay */}
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    {item.isPopular && (
                      <span className="bg-red-600 text-white font-extrabold text-[10px] px-2.5 py-0.5 rounded-md shadow-md flex items-center gap-1 border border-red-500">
                        <Sparkles className="w-3 h-3" />
                        Popular
                      </span>
                    )}
                    {item.isPremium && (
                      <span className="bg-zinc-800 text-zinc-200 border border-zinc-700 font-extrabold text-[10px] px-2.5 py-0.5 rounded-md shadow-md">
                        Premium
                      </span>
                    )}
                    {item.isSpicy && (
                      <span className="bg-red-900 text-white font-extrabold text-[10px] px-2.5 py-0.5 rounded-md shadow-md flex items-center gap-0.5 border border-red-700">
                        <Flame className="w-3 h-3 text-white" />
                        Spicy
                      </span>
                    )}
                  </div>

                  {/* Price Tag */}
                  <div className="absolute bottom-3 right-3 bg-zinc-950/90 text-white font-black text-xs px-3 py-1 rounded-lg backdrop-blur-md border border-red-600/60 shadow-md">
                    RM {item.price.toFixed(2)}
                  </div>
                </div>

                {/* Info Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex justify-between items-baseline">
                      <span className="text-[11px] font-jp-serif font-bold text-red-500">
                        {item.japaneseName}
                      </span>
                      {item.dietaryInfo && (
                        <span className="text-[10px] text-zinc-300 bg-zinc-950 px-2 py-0.5 rounded font-medium border border-zinc-800">
                          {item.dietaryInfo}
                        </span>
                      )}
                    </div>
                    <h3 className="font-extrabold text-white text-base font-jp-serif group-hover:text-red-500 transition-colors mt-0.5">
                      {item.name}
                    </h3>
                    <p className="text-xs text-zinc-300 line-clamp-2 mt-1 leading-relaxed font-medium">
                      {item.description}
                    </p>
                  </div>

                  {/* Tags & Action */}
                  <div className="pt-3 border-t border-zinc-800/80 flex items-center justify-between">
                    <div className="flex items-center gap-1 overflow-hidden">
                      {item.tags?.slice(0, 2).map((tag, idx) => (
                        <span key={idx} className="text-[10px] text-zinc-400 bg-zinc-950 px-2 py-0.5 rounded font-medium truncate border border-zinc-800">
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <span className="text-xs font-bold text-red-500 group-hover:translate-x-0.5 transition-transform flex items-center gap-1 shrink-0">
                      <span>View</span>
                      <Info className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>

      {/* Item Detail Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-zinc-900 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-zinc-800 relative animate-scaleUp text-white">
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 z-10 bg-black/70 hover:bg-black text-white p-2 rounded-full backdrop-blur-md transition-colors cursor-pointer border border-zinc-700"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-64 bg-zinc-950">
              <img
                src={selectedItem.imageUrl}
                alt={selectedItem.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-xs font-jp-serif text-red-500 font-bold">
                  {selectedItem.japaneseName}
                </span>
                <h3 className="text-2xl font-bold font-jp-serif">{selectedItem.name}</h3>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                <span className="text-zinc-400 text-xs font-bold uppercase tracking-wider">
                  Menu Price
                </span>
                <span className="text-2xl font-black text-red-500">
                  RM {selectedItem.price.toFixed(2)}
                </span>
              </div>

              <div className="space-y-1">
                <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                  Description & Flavor Notes
                </h4>
                <p className="text-sm text-zinc-200 leading-relaxed font-medium">
                  {selectedItem.description}
                </p>
              </div>

              {selectedItem.dietaryInfo && (
                <div className="bg-red-950/40 p-3 rounded-xl border border-red-800/60 text-xs text-zinc-200 font-medium">
                  <strong>Preparation Note:</strong> {selectedItem.dietaryInfo}. Sourced strictly from Halal-certified suppliers.
                </div>
              )}

              <div className="pt-2">
                <button
                  onClick={() => setSelectedItem(null)}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-extrabold text-sm py-3.5 rounded-xl transition-colors cursor-pointer shadow-lg border border-red-500"
                >
                  Close Dish Overview
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
