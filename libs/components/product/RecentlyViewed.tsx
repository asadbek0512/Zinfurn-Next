import React from 'react';
import { useTranslation } from 'next-i18next';
import useRecentlyViewed from '../../hooks/useRecentlyViewed';
import ProductBigCard from '../common/ProductBigCard';
import { Product } from '../../types/product/product';

interface RecentlyViewedProps {
	/** Joriy mahsulot — ro'yxatdan chiqarib tashlanadi (o'zini ko'rsatmasin). */
	currentId?: string;
	likeProductHandler?: React.ComponentProps<typeof ProductBigCard>['likeProductHandler'];
}

/**
 * "Oxirgi ko'rilgan mahsulotlar" — localStorage'dan o'qiydi, gorizontal strip.
 * ProductBigCard ishlatiladi: stili global (PC `.product-card`, mobil `#mobile-wrap .mob-big-card`).
 * `ProductCard` stili (`.card-config` / `.mob-product-card`) faqat /products ro'yxati ichida scope qilingan.
 */
const RecentlyViewed = ({ currentId, likeProductHandler }: RecentlyViewedProps) => {
	const { t } = useTranslation('common');
	const { items } = useRecentlyViewed();

	const list = items.filter((p) => p._id !== currentId);
	if (!list.length) return null;

	return (
		<div style={{ width: '100%', marginTop: 32 }}>
			<h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 16 }}>{t('Recently viewed')}</h3>
			<div
				style={{
					display: 'flex',
					gap: 16,
					overflowX: 'auto',
					paddingBottom: 8,
					scrollSnapType: 'x mandatory',
				}}
			>
				{list.map((product: Product) => (
					<div key={product._id} style={{ flex: '0 0 auto', scrollSnapAlign: 'start' }}>
						<ProductBigCard product={product} likeProductHandler={likeProductHandler} />
					</div>
				))}
			</div>
		</div>
	);
};

export default RecentlyViewed;
