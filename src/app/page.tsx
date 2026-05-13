"use client";

import Image from "next/image";
import { useState } from "react";
import { CATEGORIES, getProductsByCategory } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = getProductsByCategory(activeCategory);

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative w-full h-[70vh] min-h-[500px] flex items-center overflow-hidden">
        <Image
          src="/images/hero_banner2.png"
          alt="Trinetra Jewels Hero Banner"
          fill
          priority
          className="object-cover"
        />
        {/* Overlays: full dark on mobile, left-to-right gradient on desktop */}
        <div className="absolute inset-0 bg-black/60 md:bg-transparent md:bg-gradient-to-r md:from-black/90 md:via-black/50 md:to-transparent z-[5]" />

        <div className="container mx-auto px-4 md:px-6 relative z-10 text-left text-white">
          <div className="max-w-2xl">
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight drop-shadow-sm">
              Elegance in Every Detail
            </h1>
            <p className="text-lg md:text-xl mb-8 font-light text-white/90 drop-shadow-sm">
              Discover our curated collection of fine jewelry, crafted to
              perfection for your most cherished moments.
            </p>
            <Button
              size="lg"
              className="bg-white text-primary hover:bg-white/90 font-medium px-8 text-lg rounded-none"
            >
              Explore Collection
            </Button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4 md:px-6 py-20">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            Featured Pieces
          </h2>
          <div className="w-16 h-1 bg-accent mb-8"></div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-4">
            {CATEGORIES.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-6 transition-all ${
                  activeCategory === category
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "hover:border-accent hover:text-accent"
                }`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            No products found in this category.
          </div>
        )}
      </section>

      {/* Brand Story Section */}
      <section className="bg-secondary/50 py-24">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <h2 className="font-serif text-3xl font-bold mb-6">
            The Trinetra Heritage
          </h2>
          <p className="text-lg text-foreground/80 leading-relaxed mb-8">
            Since our founding, Trinetra Jewels has been dedicated to sourcing
            the finest gemstones and precious metals to create pieces of
            enduring beauty. Every design is a testament to our commitment to
            craftsmanship, elegance, and the timeless art of jewelry making.
          </p>
          <Button
            variant="outline"
            className="rounded-none border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          >
            Read Our Story
          </Button>
        </div>
      </section>
    </div>
  );
}
