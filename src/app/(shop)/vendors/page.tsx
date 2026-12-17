import type { Metadata } from "next";
import Link from "next/link";
import { vendors, products } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Vendors",
  description: "Explore trusted vendors on CampusMart.",
};

export default function VendorsPage() {
  return (
    <section>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          Explore Vendors
        </h1>

        <p className="mt-2 text-slate-600">
          Discover and support student-run businesses
          on your campus.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {vendors.map((vendor) => {
          const productCount = products.filter(
            (product) => product.vendorId === vendor.id
          ).length;

          return (
            <article
              key={vendor.id}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:shadow-lg"
            >
              <div className="flex h-40 items-center justify-center bg-blue-50">
                <span className="text-6xl" aria-hidden="true">
                  🏪
                </span>
              </div>

              <div className="p-6">
                <h2 className="text-xl font-bold">
                  {vendor.name}
                </h2>

                <p className="mt-3 text-sm text-slate-600">
                  {vendor.description}
                </p>

                <p className="mt-4 text-sm font-medium text-blue-600">
                  {productCount} Products
                </p>

                <Link
                  href={`/vendors/${vendor.slug}`}
                  className="mt-5 block rounded-lg bg-blue-600 px-4 py-3 text-center font-medium text-white hover:bg-blue-700"
                >
                  Visit Store
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}