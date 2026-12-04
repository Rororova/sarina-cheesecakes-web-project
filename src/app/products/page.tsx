import { getMenuItemsWithDetails } from '@/lib/api';

import ProductsContent from '@/components/ProductsContent';

export default async function ProductsPage() {
    const menuItems = await getMenuItemsWithDetails();

    return <ProductsContent items={menuItems} />;
}
