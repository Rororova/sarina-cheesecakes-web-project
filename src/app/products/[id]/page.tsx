import { getMenuItem } from '@/lib/api';
import { notFound } from 'next/navigation';
import ProductDetailContent from './ProductDetailContent';

interface PageProps {
    params: Promise<{ id: string }>;
}


export default async function ProductDetailPage({ params }: PageProps) {
    const { id } = await params;
    const product = await getMenuItem(id);

    if (!product) {
        notFound();
    }

    return <ProductDetailContent product={product} />;
}
