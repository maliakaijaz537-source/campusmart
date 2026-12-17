import Link from "next/link";
import { notFound } from "next/navigation";
import { vendors, products } from "@/lib/mock-data";
import ProductCard from "../../_components/ProductCard";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return vendors.map((vendor) => ({
    slug: vendor.slug,
  }));
}

export default async function VendorStorePage({
  params,
}: Props) {
  const { slug } = await params;

  const vendor = vendors.find(
    (item) => item.slug === slug
  );

  if (!vendor) {
    notFound();
  }

  const vendorProducts = products.filter(
    (product) => product.vendorId === vendor.id
  );

  return (
    <section>
      <Link
        href="/vendors"
        className="text-sm font-medium text-blue-600"
      >
        ← Back to Vendors
      </Link>

      <div className="mt-6 rounded-2xl bg-blue-600 p-8 text-white">
        <span className="text-5xl" aria-hidden="true">
          🏪
        </span>

        <h1 className="mt-4 text-4xl font-bold">
          {vendor.name}
        </h1>

        <p className="mt-3 text-blue-100">
          {vendor.description}
        </p>

        <p className="mt-4 text-sm font-medium">
          {vendorProducts.length} Products Available
        </p>
      </div>

      <h2 className="mb-6 mt-10 text-2xl font-bold">
        Store Products
      </h2>

      {vendorProducts.length === 0 ? (
        <p className="text-slate-600">
          This vendor has no products yet.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {vendorProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      )}
    </section>
  );
}