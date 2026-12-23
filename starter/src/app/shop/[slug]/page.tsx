import { ProductPage } from '@ohhwells/bridge';
import { buildMetadata } from '@/lib/seo';

interface ProductRouteProps {
  params: { slug: string };
}

export function generateMetadata({ params }: ProductRouteProps) {
  // The product name loads in the browser; the slug is the closest server-side title.
  const name = decodeURIComponent(params.slug).replace(/-/g, ' ');
  return buildMetadata({
    title: name.charAt(0).toUpperCase() + name.slice(1),
    description: 'From the shop.',
    path: `/shop/${params.slug}`,
  });
}

// OHH-1165: the shared product page from the bridge.
export default function ProductRoute({ params }: ProductRouteProps) {
  return <ProductPage slug={params.slug} />;
}
