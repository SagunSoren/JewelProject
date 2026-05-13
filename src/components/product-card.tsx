import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardFooter } from "./ui/card";
import { Product } from "@/lib/data";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/product/${product.id}`} className="group cursor-pointer">
      <Card className="overflow-hidden border-transparent bg-transparent shadow-none hover:shadow-xl transition-all duration-300">
        <CardContent className="p-0 relative aspect-square overflow-hidden bg-muted/30">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </CardContent>
        <CardFooter className="flex flex-col items-start p-4 bg-background">
          <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
            {product.category}
          </div>
          <h3 className="font-serif text-lg font-medium group-hover:text-accent transition-colors">
            {product.name}
          </h3>
          <p className="font-medium text-foreground mt-2">
            ${product.price.toFixed(2)}
          </p>
        </CardFooter>
      </Card>
    </Link>
  );
}
