"use client";

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, ShoppingBag, ShieldCheck, Truck } from "lucide-react";
import { getProductById } from "@/lib/data";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { use } from "react";

interface ProductPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function ProductPage({ params }: ProductPageProps) {
  // In Next.js 15+ App Router, params is a Promise that must be unwrapped
  const resolvedParams = use(params);
  const product = getProductById(resolvedParams.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-8 md:py-12">
      <Link 
        href="/" 
        className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground mb-8 transition-colors"
      >
        <ChevronLeft className="mr-1 h-4 w-4" />
        Back to Collection
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
        {/* Product Images Carousel */}
        <div className="w-full max-w-xl mx-auto md:max-w-none">
          <Carousel className="w-full">
            <CarouselContent>
              {product.images.map((image, index) => (
                <CarouselItem key={index}>
                  <div className="relative aspect-square overflow-hidden bg-muted/20 rounded-lg">
                    <Image
                      src={image}
                      alt={`${product.name} - Image ${index + 1}`}
                      fill
                      priority={index === 0}
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            {product.images.length > 1 && (
              <>
                <CarouselPrevious className="left-4" />
                <CarouselNext className="right-4" />
              </>
            )}
          </Carousel>
          
          {/* Thumbnail preview */}
          {product.images.length > 1 && (
            <div className="flex gap-4 mt-4 overflow-x-auto pb-2 scrollbar-hide">
              {product.images.map((image, index) => (
                <div 
                  key={index} 
                  className="relative w-20 h-20 flex-shrink-0 cursor-pointer rounded-md overflow-hidden border-2 border-transparent hover:border-accent transition-all"
                >
                  <Image
                    src={image}
                    alt={`${product.name} thumbnail`}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Product Details */}
        <div className="flex flex-col justify-center">
          <div className="text-sm text-accent font-medium uppercase tracking-widest mb-2">
            {product.category}
          </div>
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            {product.name}
          </h1>
          <p className="text-2xl font-medium text-foreground/90 mb-6">
            ${product.price.toFixed(2)}
          </p>
          
          <div className="w-full h-px bg-border my-6"></div>
          
          <div className="prose prose-sm md:prose-base text-foreground/80 mb-8">
            <p className="leading-relaxed">{product.description}</p>
          </div>
          
          <div className="space-y-4 mb-8">
            <Button size="lg" className="w-full h-14 text-lg bg-primary hover:bg-primary/90 text-primary-foreground rounded-none">
              <ShoppingBag className="mr-2 h-5 w-5" />
              Add to Cart
            </Button>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-border">
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <Truck className="h-5 w-5 text-accent" />
              <span>Free Insured Shipping</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <ShieldCheck className="h-5 w-5 text-accent" />
              <span>Lifetime Warranty</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
