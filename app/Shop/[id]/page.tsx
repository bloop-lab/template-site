
import { HBox, VBox } from "@/app/components/Box";
import Button from "@/app/components/Button";
import Card from "@/app/components/Card";
import { products } from "@/app/ExampleValues";
import { notFound } from "next/navigation";
import { Suspense } from "react";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

async function ProductContent({ params }: ProductPageProps) {
  const { id } = await params;
  const product = products.find(p => p.id === (Number(id)));
  const productCorrelation = products
    .filter(p => p !== product)
    .map(p => {
      return {
        ...p,
        correlation: p.tags.filter(t => product?.tags.includes(t)).length
      }
    })
    .filter(p => p.correlation > 0)
    .sort((a, b) => b.correlation - a.correlation)
    .slice(0, 10)

  if (!product) {
    notFound();
  }

  return (
    <VBox align="flex-start" spacing={3}>
      <HBox spacing={2} align="flex-start" >
        <div className="product-image product-details-image" style={{backgroundImage:`URL(/${product.imgPath}), URL("${product.imgPath}")`}} />
        <VBox style={{width:"50%"}} align="flex-start">
          <h2 style={{ width: "100%" }}>{product.name} ({ product.price}$ CAD)</h2>
          <p className="subtext">{product.shortDescription}</p>
          <p>{product.description}</p>
          {product.specs.map((s, i) => <p key={i}><span className="bolder">{s.name}</span> - <span>{s.description}</span></p>)}
          <HBox spacing={1}>
            {product.tags.map((t, i) => <p className="tag" key={i}>{t}</p>)}
          </HBox>
          <Button label="Purchase" fat mode="Blue" />
        </VBox>
      </HBox>
      <h2>Similar products</h2>
      <HBox className="similar-product-list" spacing={2}>
        {productCorrelation.map(p => <Card key={p.id} href={`/Shop/${p.id}`} image={p.imgPath} name={p.name} description={p.shortDescription} price={p.price} tags={p.tags}></Card>) }
      </HBox>
    </VBox>
  );
}

export default function ProductDetails({ params }: ProductPageProps) {
  return (
    <Suspense fallback={<p>Loading product...</p>}>
      <ProductContent params={params} />
    </Suspense>
  );
}
