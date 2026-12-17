import Link from "next/link";
import { notFound } from "next/navigation";
import {
  products,
  vendors,
  formatPrice,
} from "@/lib/mock-data";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function ProductDetailsPage({
  params,
}: Props) {
  const { id } = await params;

  const product = products.find(
    (item) => item.id === id
  );

  if (!product) {
    notFound();
  }

  const vendor = vendors.find(
    (item) => item.id === product.vendorId
  );

  return (
    <section>
      <Link
        href="/products"
        className="text-sm font-medium text-blue-600"
      >
        ← Back to Products
      </Link>

      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <div className="flex min-h-80 items-center justify-center rounded-2xl bg-blue-50">
          <span className="text-9xl" aria-hidden="true">
            {product.icon}
          </span>
        </div>

        <div>
          <span className="text-sm font-medium uppercase text-blue-600">
            {product.category}
          </span>

          <h1 className="mt-3 text-4xl font-bold">
            {product.title}
          </h1>

          {vendor && (
            <Link
              href={`/vendors/${vendor.slug}`}
              className="mt-3 block text-slate-500 hover:text-blue-600"
            >
              Sold by {vendor.name}
            </Link>
          )}

          <p className="mt-6 text-3xl font-bold text-blue-600">
            {formatPrice(product.priceCents)}
          </p>

          <p className="mt-6 leading-relaxed text-slate-600">
            {product.description}
          </p>

          <p className="mt-6 font-medium text-green-700">
            {product.stock} units available
          </p>

          {product.stock > 0 ? (
            <Link
              href={`/login?next=/products/${product.id}`}
              className="mt-8 inline-block rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Reserve Now
            </Link>
          ) : (
            <button
              disabled
              className="mt-8 rounded-lg bg-slate-300 px-8 py-3"
            >
              Sold Out
            </button>
          )}
        </div>
      </div>
    </section>
  );
}