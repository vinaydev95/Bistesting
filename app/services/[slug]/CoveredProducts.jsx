'use client';

import { useEffect, useState } from 'react';

const PRODUCT_DATA_URL =
  'https://raw.githubusercontent.com/vinaydev95/Bistesting/main/content/covered-products.json';

function isValidProduct(product, service) {
  return product &&
    product.service === service &&
    product.published !== false &&
    typeof product.name === 'string' &&
    product.name.trim() !== '' &&
    typeof product.source_url === 'string' &&
    product.source_url.startsWith('https://');
}

export default function CoveredProducts({ service }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    fetch(PRODUCT_DATA_URL, { signal: controller.signal, cache: 'no-store' })
      .then((response) => {
        if (!response.ok) throw new Error('Product list unavailable');
        return response.json();
      })
      .then((items) => {
        if (Array.isArray(items)) {
          setProducts(items.filter((item) => isValidProduct(item, service)));
        }
      })
      .catch(() => {
        // Keep the existing service content visible if GitHub is unavailable.
      });

    return () => controller.abort();
  }, [service]);

  if (products.length === 0) return null;

  return (
    <section className="mt-12 rounded-2xl border border-cyan-100 bg-white p-6 shadow-sm md:p-8" aria-labelledby="additional-products-title">
      <h2 id="additional-products-title" className="mb-2 text-2xl font-bold text-gray-900">
        Additional products covered
      </h2>
      <p className="mb-6 text-gray-600">Recently added products for this certification service.</p>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 text-left">
          <thead className="bg-gray-50 text-sm font-semibold text-gray-700">
            <tr>
              <th scope="col" className="px-4 py-3">Product</th>
              <th scope="col" className="px-4 py-3">Standard / reference</th>
              <th scope="col" className="px-4 py-3">Effective date</th>
              <th scope="col" className="px-4 py-3">Source</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
            {products.map((product, index) => (
              <tr key={`${product.service}-${product.name}-${index}`}>
                <td className="px-4 py-4 font-medium text-gray-900">
                  {product.name}
                  {product.note && <p className="mt-1 font-normal text-gray-600">{product.note}</p>}
                </td>
                <td className="px-4 py-4">{product.standard || '—'}</td>
                <td className="px-4 py-4">{product.effective_date || '—'}</td>
                <td className="px-4 py-4">
                  <a href={product.source_url} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#0E7490] underline-offset-2 hover:underline">
                    Official source
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
