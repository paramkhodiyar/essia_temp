import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { formatPrice } from "@/lib/utils";

type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  inStock: boolean;
};

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-64 object-cover"
      />
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h4 className="text-lg font-semibold line-clamp-1">{product.name}</h4>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {product.description}
            </p>
          </div>
          <div className="text-right whitespace-nowrap font-medium">
            {formatPrice(product.price)}
          </div>
        </div>
        <div className="mt-4 flex justify-end">
          <Button disabled={!product.inStock}>
            {product.inStock ? "Add to cart" : "Out of stock"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}





