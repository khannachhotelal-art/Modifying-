import React, { useState } from 'react';
import { Search, Download, Clock, Filter, Menu, User, Sparkles, Package, Zap, Brush, Globe, Settings, ChevronDown, Layers, ShieldAlert, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';

// ==========================================
// TYPES & MOCK DATA
// ==========================================

type Loader = 'Fabric' | 'Forge' | 'Quilt' | 'NeoForge';
type Category = 'Optimization' | 'Graphics' | 'Library' | 'Utility' | 'World Gen' | 'Technology';

interface Mod {
  id: string;
  name: string;
  author: string;
  summary: string;
  downloads: string;
  updatedAt: string;
  loaders: Loader[];
  categories: Category[];
  iconUrl: string;
  color: string;
  iconType: 'zap' | 'brush' | 'package' | 'globe' | 'settings' | 'layers';
}

const INITIAL_MODS: Mod[] = [
  {
    id: 'sodium',
    name: 'Sodium',
    author: 'jellysquid3',
    summary: 'A modern rendering engine for Minecraft which greatly improves frame rates and reduces micro-stutter, while fixing graphical issues.',
    downloads: '45.2M',
    updatedAt: '2 days ago',
    loaders: ['Fabric', 'Quilt'],
    categories: ['Optimization'],
    iconUrl: 'https://picsum.photos/seed/sodium/100',
    color: 'from-[#2ed573] to-[#1bd96a]',
    iconType: 'zap'
  },
  {
    id: 'iris',
    name: 'Iris Shaders',
    author: 'coderbot',
    summary: 'A modern shaders mod for Minecraft intended to be compatible with existing OptiFine shader packs.',
    downloads: '38.9M',
    updatedAt: '1 week ago',
    loaders: ['Fabric', 'Quilt'],
    categories: ['Graphics', 'Optimization'],
    iconUrl: 'https://picsum.photos/seed/iris/100',
    color: 'from-[#6c5ce7] to-[#a29bfe]',
    iconType: 'brush'
  },
  {
    id: 'fabric-api',
    name: 'Fabric API',
    author: 'modmuss50',
    summary: 'Core API library for the Fabric toolchain, providing essential hooks for other mods.',
    downloads: '120.4M',
    updatedAt: '3 hours ago',
    loaders: ['Fabric'],
    categories: ['Library'],
    iconUrl: 'https://picsum.photos/seed/fabric/100',
    color: 'from-[#ff7675] to-[#d63031]',
    iconType: 'layers'
  },
  {
    id: 'terralith',
    name: 'Terralith',
    author: 'Starmute',
    summary: 'A data pack & mod that fundamentally overhauls the Overworld with new biomes and terrain shapes without adding any new blocks.',
    downloads: '15.1M',
    updatedAt: '1 month ago',
    loaders: ['Fabric', 'Forge', 'NeoForge'],
    categories: ['World Gen'],
    iconUrl: 'https://picsum.photos/seed/terralith/100',
    color: 'from-[#fab1a0] to-[#e17055]',
    iconType: 'globe'
  },
  {
    id: 'modmenu',
    name: 'Mod Menu',
    author: 'Prospector',
    summary: 'Adds a screen for viewing a list of installed mods and adjusting their configurations directly in-game.',
    downloads: '56.7M',
    updatedAt: '5 days ago',
    loaders: ['Fabric', 'Quilt'],
    categories: ['Utility'],
    iconUrl: 'https://picsum.photos/seed/modmenu/100',
    color: 'from-[#0984e3] to-[#74b9ff]',
    iconType: 'settings'
  }
];

// ==========================================
// ICONS COMPONENT REUSABLY
// ==========================================

const IconPicker = ({ type, className }: { type: string, className?: string }) => {
  switch (type) {
    case 'zap': return <Zap className={className} />;
    case 'brush': return <Brush className={className} />;
    case 'globe': return <Globe className={className} />;
    case 'settings': return <Settings className={className} />;
    case 'layers': return <Layers className={className} />;
    default: return <Package className={className} />;
  }
};

// ==========================================
// MAIN APP ENTRY
// ==========================================

export default function App() {
  const [mods, setMods] = useState<Mod[]>(INITIAL_MODS);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [selectedLoaders, setSelectedLoaders] = useState<Set<Loader>>(new Set());
  const [selectedCategories, setSelectedCategories] = useState<Set<Category>>(new Set());

  const toggleLoader = (loader: Loader) => {
    const newSet = new Set(selectedLoaders);
    if (newSet.has(loader)) newSet.delete(loader);
    else newSet.add(loader);
    setSelectedLoaders(newSet);
  };

  const toggleCategory = (cat: Category) => {
    const newSet = new Set(selectedCategories);
    if (newSet.has(cat)) newSet.delete(cat);
    else newSet.add(cat);
    setSelectedCategories(newSet);
  };

  const filteredMods = mods.filter(mod => {
    if (searchQuery && !mod.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (selectedLoaders.size > 0 && !mod.loaders.some(l => selectedLoaders.has(l))) {
      return false;
    }
    if (selectedCategories.size > 0 && !mod.categories.some(c => selectedCategories.has(c))) {
      return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-[#0c0c0c] text-slate-100 font-sans selection:bg-[#1bd96a] selection:bg-opacity-30 flex flex-col overflow-x-hidden">
      
      {/* -------------------- NAVBAR -------------------- */}
      <header className="sticky top-0 z-50 w-full h-14 bg-[#111111] border-b border-white/5 px-6 flex items-center justify-between shrink-0">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <div className="flex items-center gap-10">
            <a href="#" className="flex items-center gap-2.5 text-white hover:text-[#1bd96a] transition-colors group">
              <div className="w-8 h-8 bg-[#1bd96a] rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(27,217,106,0.3)]">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-black fill-current"><path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"/></svg>
              </div>
              <span className="font-black text-xl tracking-tighter">
                modrinth
              </span>
            </a>
            
            <nav className="hidden md:flex gap-6 text-sm font-semibold text-slate-400">
              <a href="#" className="text-white hover:text-[#1bd96a] transition-colors">Browse</a>
              <a href="#" className="hover:text-white transition-colors">Search</a>
              <a href="#" className="hover:text-white transition-colors">Creators</a>
              <a href="#" className="hover:text-white transition-colors">Wiki</a>
            </nav>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="hidden sm:flex bg-white/5 hover:bg-white/10 text-white font-bold px-5 py-2 rounded-full text-xs border border-white/10 transition-colors">
              Log In
            </button>
            <button className="bg-[#1bd96a] hover:bg-[#1bd96a]/90 text-black text-xs font-black px-5 py-2 rounded-full transition-all uppercase tracking-wider">
              Sign Up
            </button>
          </div>
        </div>
      </header>

      {/* -------------------- HEADER / SEARCH -------------------- */}
      <div className="border-b border-white/5 bg-[#0c0c0c] relative">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col items-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4 text-center tracking-tight">
            Find your next favorite <span className="text-[#1bd96a]">mod</span>.
          </h1>
          <p className="text-slate-400 text-sm mb-8 text-center max-w-2xl leading-relaxed">
            A fast, modern marketplace for Minecraft plugins, mods, and resource packs. Built for creators and players alike.
          </p>
          
          <div className="w-full max-w-2xl relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-500 group-focus-within:text-[#1bd96a] transition-colors">
              <Search size={22} className="w-5 h-5" />
            </div>
            <input
              type="text"
              placeholder="Search mods, shaders..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#1a1a1a] border border-white/10 rounded-full py-3.5 pl-12 pr-4 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#1bd96a] transition-all text-sm shadow-xl"
            />
          </div>
        </div>
      </div>

      {/* -------------------- MAIN CONTENT -------------------- */}
      <main className="max-w-7xl mx-auto w-full flex-1 px-6 py-8 flex flex-col lg:flex-row gap-8 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,#1bd96a08_0%,transparent_50%)] pointer-events-none"></div>
        
        {/* SIDEBAR FILTERS */}
        <aside className="w-full lg:w-64 bg-[#111111] border border-white/5 p-6 flex flex-col gap-8 shrink-0 rounded-2xl relative z-10">
          
          {/* Loaders */}
          <section>
            <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4">Loaders</h3>
            <div className="space-y-2.5">
              {(['Fabric', 'Forge', 'Quilt', 'NeoForge'] as Loader[]).map((loader) => {
                const isActive = selectedLoaders.has(loader);
                return (
                  <label key={loader} className={`flex items-center gap-3 text-sm cursor-pointer group ${!isActive && selectedLoaders.size > 0 ? 'opacity-40 hover:opacity-100' : ''}`}>
                    <div className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors ${
                      isActive 
                        ? 'bg-[#1bd96a]' 
                        : 'border border-white/20 group-hover:border-white/40'
                    }`}>
                      {isActive && (
                        <motion.div initial={{scale:0}} animate={{scale:1}}>
                          <CheckIcon />
                        </motion.div>
                      )}
                    </div>
                    <input type="checkbox" className="hidden" checked={isActive} onChange={() => toggleLoader(loader)} />
                    <span className={`font-medium transition-colors ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'}`}>{loader}</span>
                  </label>
                );
              })}
            </div>
          </section>

          {/* Categories */}
          <section>
            <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4">Categories</h3>
            <div className="space-y-3">
              {(['Optimization', 'Utility', 'Library', 'World Gen', 'Graphics', 'Technology'] as Category[]).map((cat) => {
                const isActive = selectedCategories.has(cat);
                const count = mods.filter(m => m.categories.includes(cat)).length;
                return (
                  <label key={cat} className={`flex items-center justify-between text-sm cursor-pointer group ${!isActive && selectedCategories.size > 0 ? 'opacity-40 hover:opacity-100' : ''}`}>
                    <div className="flex items-center gap-3">
                      <div className={`w-4 h-4 rounded flex items-center justify-center transition-colors ${
                        isActive 
                          ? 'bg-[#1bd96a]' 
                          : 'border border-white/20 group-hover:border-white/40'
                      }`}>
                        {isActive && (
                          <motion.div initial={{scale:0}} animate={{scale:1}}>
                            <CheckIcon />
                          </motion.div>
                        )}
                      </div>
                      <input type="checkbox" className="hidden" checked={isActive} onChange={() => toggleCategory(cat)} />
                      <span className={`font-medium transition-colors ${isActive ? 'text-[#1bd96a]' : 'text-slate-400 group-hover:text-white'}`}>{cat}</span>
                    </div>
                    <span className={`text-[10px] px-2 py-0.5 rounded transition-colors ${isActive ? 'bg-[#1bd96a]/20 text-[#1bd96a]' : 'bg-white/5 text-slate-500 group-hover:text-white'}`}>
                      {count}
                    </span>
                  </label>
                );
              })}
            </div>
          </section>

          {/* Admin Panel */}
          <section className="mt-auto p-4 bg-[#1a0f0f] border border-red-500/20 rounded-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(239,68,68,0.1)_0%,transparent_70%)] pointer-events-none transition-opacity opacity-50 group-hover:opacity-100"></div>
            <h3 className="text-[10px] font-black text-red-500 uppercase tracking-[0.2em] mb-3 flex items-center gap-1.5 relative z-10">
              <ShieldAlert size={12} />
              Admin Actions
            </h3>
            <button 
              onClick={() => setMods([])}
              className="w-full bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/30 text-[10px] font-black py-2.5 rounded-lg uppercase tracking-wider transition-colors relative z-10 flex items-center justify-center gap-2"
            >
              Delete All Mods
            </button>
            {mods.length === 0 && (
               <button 
                 onClick={() => setMods(INITIAL_MODS)}
                 className="w-full mt-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 text-[10px] font-black py-2.5 rounded-lg uppercase tracking-wider transition-colors relative z-10 flex items-center justify-center gap-2"
               >
                 <RotateCcw size={12} /> Restore DB
               </button>
            )}
          </section>
        </aside>

        {/* MOD RESULTS LIST */}
        <div className="flex-1 relative z-10 space-y-4">
          <div className="flex justify-between items-end mb-8">
            <div className="space-y-1">
              <h1 className="text-3xl font-black tracking-tight text-white">Browse Projects</h1>
              <p className="text-slate-500 text-sm">Showing {filteredMods.length} results</p>
            </div>
            
            <div className="flex gap-2">
              <div className="flex bg-[#1a1a1a] p-1 rounded-lg border border-white/10">
                <button className="px-3 py-1.5 rounded-md text-xs font-bold bg-white/10 text-white">Popular</button>
                <button className="px-3 py-1.5 rounded-md text-xs font-bold text-slate-500 hover:text-white transition-colors">Newest</button>
              </div>
            </div>
          </div>

          {filteredMods.length === 0 ? (
            <div className="text-center py-16 bg-[#161616] border border-white/5 rounded-2xl shadow-xl flex flex-col items-center">
              <Sparkles className="mx-auto h-12 w-12 text-slate-600 mb-4" />
              <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">No results found</h3>
              <p className="text-slate-500 mt-2 text-xs">Try adjusting your filters, or restore database from admin panel.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
              {filteredMods.map((mod, index) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  key={mod.id} 
                  className="bg-[#161616] rounded-2xl border border-white/5 p-5 flex gap-5 hover:border-[#1bd96a]/40 transition-all cursor-pointer group shadow-xl"
                >
                  
                  {/* Mod Icon / Logo */}
                  <div className={`w-20 h-20 bg-gradient-to-br ${mod.color} rounded-xl flex items-center justify-center text-3xl font-black text-black shrink-0`}>
                    <IconPicker type={mod.iconType} className="w-10 h-10 opacity-90 text-black" />
                  </div>
                  
                  {/* Mod Info Core */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-bold text-lg group-hover:text-[#1bd96a] transition-colors truncate pr-2">
                          {mod.name}
                        </h4>
                        <span className="text-[9px] bg-white/10 text-[#1bd96a] px-1.5 py-0.5 rounded uppercase font-black shrink-0">
                          {mod.categories[0]}
                        </span>
                      </div>
                      
                      <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                        {mod.summary}
                      </p>
                    </div>

                    <div className="flex justify-between items-end mt-4">
                      <div className="flex flex-wrap gap-2 items-center">
                        {mod.loaders.map(l => (
                          <span key={l} className="text-[9px] bg-white/5 text-slate-400 px-1.5 py-0.5 rounded uppercase font-bold tracking-tight">
                            {l}
                          </span>
                        ))}
                      </div>
                      
                      {/* Meta Tags */}
                      <div className="flex gap-4 text-[10px] text-slate-500 font-bold uppercase tracking-tight shrink-0">
                        <span className="flex items-center gap-1.5 group-hover:text-slate-400 transition-colors">
                          <svg className="w-3 h-3 text-[#1bd96a]" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z"/></svg>
                          {mod.downloads}
                        </span>
                        <span className="text-slate-300">
                          {mod.author}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>
      
      {/* -------------------- FOOTER -------------------- */}
      <footer className="border-t border-white/5 bg-[#111111] mt-auto">
         <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
           <div className="flex items-center gap-2 opacity-60">
             <svg viewBox="0 0 24 24" className="w-5 h-5 text-slate-500 fill-current"><path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"/></svg>
             <span className="font-black tracking-wider text-xs uppercase text-slate-500">modrinth</span>
           </div>
           <div className="flex gap-6 text-xs font-semibold text-slate-500">
             <a href="#" className="hover:text-white transition-colors">Terms</a>
             <a href="#" className="hover:text-white transition-colors">Privacy</a>
             <a href="#" className="hover:text-white transition-colors">API</a>
             <a href="#" className="hover:text-white transition-colors">Contact</a>
           </div>
         </div>
      </footer>
    </div>
  );
}

// Helper generic check icon
const CheckIcon = () => (
  <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-black p-0.5">
    <path d="M5 13l4 4L19 7" />
  </svg>
);
