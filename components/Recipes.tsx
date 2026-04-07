
import React, { useState } from 'react';

interface Recipe {
  id: string;
  title: string;
  description: string;
  ingredients: string[];
  method: string[];
  image: string;
  prepTime: string;
  calories: string;
}

const RECIPES: Recipe[] = [
  {
    id: 'r1',
    title: 'Chicken Satay Salad',
    description: 'A vibrant, protein-packed salad with a creamy peanut dressing and fresh pomegranate seeds.',
    prepTime: '20 mins + marinating',
    calories: '380 kcal',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800',
    ingredients: [
      '1 tbsp tamari',
      '1 tsp medium curry powder',
      '¼ tsp ground cumin',
      '1 garlic clove, finely grated',
      '1 tsp clear honey',
      '2 skinless chicken breast fillets (or use turkey breast)',
      '1 tbsp crunchy peanut butter (sugar-free, no palm oil)',
      '1 tbsp sweet chilli sauce',
      '1 tbsp lime juice',
      'sunflower oil for wiping the pan',
      '2 Little Gem lettuce hearts, cut into wedges',
      '¼ cucumber, halved and sliced',
      '1 banana shallot, halved and thinly sliced',
      'coriander, chopped',
      'seeds from ½ pomegranate'
    ],
    method: [
      'Pour the tamari into a large dish and stir in the curry powder, cumin, garlic and honey. Mix well. Slice the chicken breasts in half horizontally to make 4 fillets in total, then add to the marinade and mix well to coat. Set aside in the fridge for at least 1 hr, or overnight.',
      'Meanwhile, mix the peanut butter with the chilli sauce, lime juice, and 1 tbsp water to make a spoonable sauce. When ready to cook the chicken, wipe a large non-stick frying pan with a little oil. Add the chicken and cook, covered with a lid, for 5-6 mins on a medium heat, turning the fillets over for the last min, until cooked but still moist. Set aside, covered, to rest for a few mins.',
      'While the chicken rests, toss the lettuce wedges with the cucumber, shallot, coriander and pomegranate, and pile onto plates. Spoon over a little sauce. Slice the chicken, pile on top of the salad and spoon over the remaining sauce. Eat while the chicken is still warm.'
    ]
  },
  {
    id: 'r2',
    title: 'Green Goddess Quinoa Bowl',
    description: 'A nutrient-dense bowl featuring kale, avocado, and a zesty lemon-tahini dressing.',
    prepTime: '15 mins',
    calories: '420 kcal',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800',
    ingredients: [
      '1 cup cooked quinoa',
      '1 cup chopped kale',
      '½ avocado, sliced',
      '¼ cup chickpeas',
      '2 tbsp tahini',
      '1 tbsp lemon juice',
      '1 tsp maple syrup',
      'Salt and pepper to taste'
    ],
    method: [
      'In a small bowl, whisk together tahini, lemon juice, maple syrup, and a splash of water until smooth.',
      'Massage the kale with a tiny bit of olive oil and salt until it softens.',
      'Assemble the bowl by placing quinoa at the bottom, then topping with kale, avocado, and chickpeas.',
      'Drizzle with the tahini dressing and serve immediately.'
    ]
  },
  {
    id: 'r3',
    title: 'Lentil & Spinach Dahl',
    description: 'A warming, eco-friendly comfort dish that is rich in fiber and plant-based protein.',
    prepTime: '30 mins',
    calories: '310 kcal',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=800',
    ingredients: [
      '1 cup red lentils',
      '1 onion, finely chopped',
      '2 cloves garlic, minced',
      '1 tsp turmeric',
      '1 tsp cumin seeds',
      '2 cups fresh spinach',
      '1 can coconut milk',
      'Fresh cilantro for garnish'
    ],
    method: [
      'Sauté the onion and garlic in a large pot until soft.',
      'Add the cumin seeds and turmeric, stirring for 1 minute until fragrant.',
      'Add lentils and coconut milk. Simmer for 20 minutes until lentils are tender.',
      'Stir in the spinach until wilted. Garnish with cilantro and serve with brown rice.'
    ]
  }
];

const Recipes: React.FC = () => {
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  return (
    <div className="space-y-10 animate-fadeIn">
      <div className="mb-8">
        <h2 className="text-3xl font-black text-slate-800 mb-2">Sustainable Recipes</h2>
        <p className="text-slate-500 font-medium">Delicious, eco-friendly meals to fuel your green journey.</p>
      </div>

      {selectedRecipe ? (
        <div className="bg-white rounded-[3rem] overflow-hidden shadow-xl border border-slate-100 animate-scaleIn">
          <div className="relative h-80">
            <img src={selectedRecipe.image} alt={selectedRecipe.title} className="w-full h-full object-cover" />
            <button 
              onClick={() => setSelectedRecipe(null)}
              className="absolute top-6 left-6 bg-white/90 backdrop-blur w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-lg hover:bg-white transition-all"
            >
              ←
            </button>
            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/60 to-transparent text-white">
              <h3 className="text-4xl font-black mb-2">{selectedRecipe.title}</h3>
              <div className="flex gap-4 text-xs font-bold uppercase tracking-widest opacity-90">
                <span>⏱️ {selectedRecipe.prepTime}</span>
                <span>🔥 {selectedRecipe.calories}</span>
              </div>
            </div>
          </div>

          <div className="p-10 grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <h4 className="text-xs font-black text-emerald-600 uppercase tracking-[0.2em] mb-6">Ingredients</h4>
              <ul className="space-y-4">
                {selectedRecipe.ingredients.map((ing, i) => (
                  <li key={i} className="flex gap-3 text-sm text-slate-600 font-medium leading-tight">
                    <span className="text-emerald-500">•</span>
                    {ing}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-xs font-black text-emerald-600 uppercase tracking-[0.2em] mb-6">Method</h4>
              <div className="space-y-8">
                {selectedRecipe.method.map((step, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="w-10 h-10 rounded-2xl bg-emerald-50 flex-shrink-0 flex items-center justify-center text-emerald-600 font-black text-sm">
                      {i + 1}
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed font-medium pt-2">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {RECIPES.map(recipe => (
            <div 
              key={recipe.id} 
              onClick={() => setSelectedRecipe(recipe)}
              className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-slate-100 hover:shadow-2xl hover:-translate-y-2 transition-all group cursor-pointer"
            >
              <div className="h-56 overflow-hidden relative">
                <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-black text-emerald-600 uppercase tracking-widest">
                  {recipe.calories}
                </div>
              </div>
              <div className="p-8">
                <h3 className="font-black text-slate-800 text-lg mb-2 group-hover:text-emerald-600 transition-colors">{recipe.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed line-clamp-2 mb-6 font-medium">
                  {recipe.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">⏱️ {recipe.prepTime}</span>
                  <span className="text-emerald-600 font-black text-xs group-hover:translate-x-1 transition-transform">View Recipe →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      
      <div className="bg-emerald-600 rounded-[2.5rem] p-10 text-white shadow-2xl shadow-emerald-200 flex flex-col md:flex-row items-center gap-8">
        <div className="text-5xl">🥗</div>
        <div>
          <h4 className="text-xl font-black mb-2">Have a Green Recipe to share?</h4>
          <p className="text-emerald-50 text-sm opacity-90 font-medium">
            Join our community and share your favorite sustainable meals with thousands of eco-conscious foodies!
          </p>
        </div>
        <button className="px-8 py-4 bg-white text-emerald-600 rounded-2xl font-black text-sm whitespace-nowrap hover:scale-105 transition-all shadow-lg">
          Submit Recipe
        </button>
      </div>
    </div>
  );
};

export default Recipes;
