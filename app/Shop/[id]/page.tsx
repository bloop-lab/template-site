import { HBox, VBox } from "@/app/components/Box";
import { products } from "@/app/ExampleValues";
import { notFound } from "next/navigation";
import { Suspense } from "react";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

async function ProductContent({ params }: ProductPageProps) {
  const { id } = await params;
  const product = products.find(p=>p.id === (Number(id)));

  if (!product) {
    notFound();
  }

  return (
    <HBox spacing={2}>
      <div className="product-image product-details-image" style={{backgroundImage:`"${product.imgPath}"`}} />
      <VBox>
        <h1>{product.name}</h1>
        <p className="subtext">{product.shortDescription}</p>
      </VBox>
    </HBox>
  );
}

export default function ProductDetails({ params }: ProductPageProps) {
  return (
    <Suspense fallback={<p>Loading product...</p>}>
      <ProductContent params={params} />
    </Suspense>
  );
}
