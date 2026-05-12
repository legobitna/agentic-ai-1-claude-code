import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ProductDetail from "@/components/product/ProductDetail";
import { featuredProducts } from "@/lib/mock-data";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const product = featuredProducts.find((p) => p.id === id);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params;
  const product = featuredProducts.find((p) => p.id === id);

  if (!product) notFound();

  return (
    <main>
      <ProductDetail product={product} />
    </main>
  );
}
