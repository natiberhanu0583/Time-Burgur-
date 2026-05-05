'use client';

import { useState } from 'react';
import { useCafe } from '@/context/CafeContext';
import MenuGrid from './components/customer/MenuGrid';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import CartDisplay from './components/customer/CartDisplay';
import { ShoppingCart, UtensilsCrossed, Coffee, IceCream } from 'lucide-react';
import OrderCart from './components/customer/OrderCart';
import { Badge } from '@/components/ui/badge';
import LiveClock from '@/components/common/LiveClock';
import AnalogClock from '@/components/common/AnalogClock';

const CATEGORIES = [
  { value: 'Food',    label: 'Food',     icon: UtensilsCrossed },
  { value: 'Drink',   label: 'Drinks',   icon: Coffee },
  { value: 'Dessert', label: 'Desserts', icon: IceCream },
];

export default function CustomerPage() {
  const { menuItems } = useCafe();
  const [activeTab, setActiveTab] = useState('Food');

  const itemsByCategory = {
    Food:    menuItems.filter((i) => i.category === 'Food'),
    Drink:   menuItems.filter((i) => i.category === 'Drink'),
    Dessert: menuItems.filter((i) => i.category === 'Dessert'),
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-8 items-start">

      {/* ── LEFT / MAIN COLUMN ─────────────────────────────────── */}
      <div className="lg:col-span-8 space-y-4 md:space-y-8">

        {/* ── HERO: compact on mobile, full on desktop ── */}
        <div className="relative">
          {/* Desktop hero */}
          <div className="hidden md:block space-y-4 relative">
            <div className="absolute top-1/2 left-3/4 -translate-y-1/2 w-96 h-96 bg-emerald-600/5 rounded-full blur-[100px] -z-10 animate-pulse" />
            
            <Badge className="bg-emerald-600/10 text-emerald-700 border-emerald-600/20 font-headline italic text-xs py-0.5">
              Established 2022 • Timeless Taste
            </Badge>
            
            <div className="flex items-center gap-12">
              <div className="shrink-0">
                <h1 className="font-serif text-7xl md:text-9xl font-black tracking-tighter leading-none">
                  T<span className="text-emerald-600">I</span>ME
                </h1>
                <p className="text-emerald-500 font-mono font-bold uppercase tracking-[0.5em] text-xl">
                  Burgur &amp; Pizza
                </p>
              </div>
              
              <div className="flex flex-col items-center gap-4 animate-in fade-in slide-in-from-right-10 duration-1000">
                <AnalogClock />
                <div className="scale-110">
                  <LiveClock />
                </div>
              </div>
            </div>

            <p className="text-lg text-muted-foreground max-w-xl font-serif leading-relaxed italic border-l-4 border-emerald-600/40 pl-6 py-2 mt-4">
              "Savor the moment with every bite. Where every second counts."
            </p>
          </div>

          {/* Mobile hero — minimal */}
          <div className="flex md:hidden items-center justify-between py-1">
            <div>
              <h1 className="font-serif text-3xl font-black tracking-tight leading-none">
                T<span className="text-emerald-600">I</span>ME
              </h1>
              <p className="text-emerald-500 font-mono font-bold uppercase tracking-widest text-[10px]">
                Burgur &amp; Pizza
              </p>
            </div>
            <div className="flex items-center gap-3 scale-75 origin-right">
              <AnalogClock />
              <LiveClock />
            </div>
          </div>
        </div>

        {/* ── CATEGORY TABS ── */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">

          {/* Mobile: horizontal-scroll pill tabs */}
          <div className="flex md:hidden gap-2 overflow-x-auto pb-1 scrollbar-none -mx-1 px-1">
            {CATEGORIES.map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                onClick={() => setActiveTab(value)}
                className={`flex items-center gap-2 whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-bold border transition-all shrink-0
                  ${activeTab === value
                    ? 'bg-emerald-600 text-white border-emerald-700 shadow-lg shadow-emerald-600/30'
                    : 'bg-card border-border text-muted-foreground hover:border-emerald-400'
                  }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            ))}
          </div>

          {/* Desktop: standard tabs */}
          <div className="hidden md:flex md:items-center justify-between gap-4 mb-6">
            <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
              <span className="h-8 w-1.5 bg-primary rounded-full" />
              Explore Menu
            </h2>
            <TabsList className="bg-muted/50 p-1.5 h-auto rounded-2xl border border-primary/10">
              {CATEGORIES.map(({ value, label }) => (
                <TabsTrigger
                  key={value}
                  value={value}
                  className="rounded-xl px-6 py-2 data-[state=active]:btn-gradient data-[state=active]:text-white transition-all duration-300"
                >
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {/* Menu content */}
          <div className="min-h-[400px]">
            {CATEGORIES.map(({ value }) => (
              <TabsContent key={value} value={value} className="mt-0 outline-none animate-in fade-in zoom-in-95 duration-300">
                <MenuGrid items={itemsByCategory[value as keyof typeof itemsByCategory]} />
              </TabsContent>
            ))}
          </div>
        </Tabs>
      </div>

      {/* ── RIGHT COLUMN: CART (tablet+) ──────────────────────── */}
      <div className="hidden md:block md:col-span-5 lg:col-span-4 sticky top-24 h-[calc(100vh-8rem)]">
        <div className="h-full rounded-3xl overflow-hidden shadow-2xl shadow-primary/5 border border-primary/10">
          <CartDisplay />
        </div>
      </div>

      {/* ── MOBILE FLOATING CART BAR ──────────────────────────── */}
      <MobileCartBar />
    </div>
  );
}

/* ── Mobile sticky cart bar ─────────────────────────────────── */
function MobileCartBar() {
  const { cartItemCount, getCartTotal } = useCafe();
  if (cartItemCount === 0) return null;

  return (
    <div className="md:hidden fixed bottom-4 left-3 right-3 z-50 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="bg-emerald-600 text-white shadow-2xl rounded-2xl px-4 py-3 flex items-center justify-between border border-emerald-500/50">
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-1.5 rounded-xl">
            <ShoppingCart className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[10px] font-bold opacity-80 uppercase tracking-wider">Your Order</p>
            <p className="font-black text-base leading-none">{getCartTotal().toFixed(0)} ETB</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="bg-white/20 text-white text-xs font-bold px-2 py-1 rounded-full">
            {cartItemCount} item{cartItemCount > 1 ? 's' : ''}
          </span>
          <OrderCart />
        </div>
      </div>
    </div>
  );
}
