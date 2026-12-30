import { ShopPage } from '@ohhwells/bridge';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Shop',
  description: 'Browse everything in the shop.',
  path: '/shop',
});

// OHH-1165: the shared Shop page from the bridge. It reads this template's brand variables, so
// it needs nothing from the template beyond this route.
export default function ShopRoute() {
  return <ShopPage title="Shop" intro="Thoughtfully made pieces, ready to take home." />;
}
