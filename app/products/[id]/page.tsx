import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import {
  PRODUCTS,
  REVIEWS,
  FAQS,
  getProductById,
  getBundleById,
} from '@/lib/catalog';
import ProductPurchase from '@/components/product/ProductPurchase';
import ProductHighlights from '@/components/product/ProductHighlights';
import ProductLoadTestSection from '@/components/product/ProductLoadTest';
import ProductTechSpecs from '@/components/product/ProductTechSpecs';
import ProductInstallation from '@/components/product/ProductInstallation';
import ProductExercises from '@/components/product/ProductExercises';
import ProductPairWith from '@/components/product/ProductPairWith';
import ProductReviews from '@/components/product/ProductReviews';
import ProductDeliveryFaq from '@/components/product/ProductDeliveryFaq';

type PageProps = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) return { title: 'Product not found | Forge Nation' };
  return {
    title: `${product.name} | Forge Nation Bangladesh`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) notFound();

  const kit = product.kitBundleId ? getBundleById(product.kitBundleId) : undefined;
  const pairProducts = (product.pairWith ?? [])
    .map((pid) => getProductById(pid))
    .filter((p): p is NonNullable<typeof p> => !!p);

  // Reviews for this product, or for the kit it is sold in
  const reviewTargets = [product.name, kit?.name].filter(Boolean);
  const reviews = REVIEWS.filter((r) =>
    reviewTargets.some((t) => r.verifiedItem.startsWith(t as string)),
  );

  // Product FAQs, falling back to the general store FAQs
  const faqs = product.faqs?.length ? product.faqs : FAQS;

  return (
    <main className="flex-1 w-full pt-14 pb-28 lg:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 space-y-4">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-[#c8c6c5] overflow-x-auto no-scrollbar whitespace-nowrap"
        >
          <Link href="/" className="hover:text-[#ff5628] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <Link
            href="/#products-grid"
            className="hover:text-[#ff5628] transition-colors"
          >
            {product.category}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <span className="text-[#e5e2e1]">{product.name}</span>
        </nav>

        <ProductPurchase product={product} kit={kit} />
      </div>

      <ProductHighlights highlights={product.highlights} />
      <ProductLoadTestSection
        loadTest={product.loadTest}
        lockSystem={product.lockSystem}
      />
      <ProductTechSpecs specs={product.techSpecs} />
      <ProductInstallation installation={product.installation} />
      <ProductExercises exercises={product.exercises} />
      <ProductPairWith products={pairProducts} />
      <ProductReviews
        rating={product.rating}
        reviewCount={product.reviewCount}
        reviews={reviews}
      />
      <ProductDeliveryFaq faqs={faqs} />
    </main>
  );
}
