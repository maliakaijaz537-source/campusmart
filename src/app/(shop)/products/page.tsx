import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { products } from "@/lib/mock-data";
import ProductCard from "../_components/ProductCard";
import ProductFilters from "../_components/ProductFilters";
import Pagination from "../_components/Pagination";
import PageSkeleton from "@/components/PageSkeleton";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse textbooks, electronics and other campus essentials.",
};

type SearchParams = Record<
  string,
  string | string[] | undefined
>;

type Props = {
  searchParams: Promise<SearchParams>;
};

const PAGE_SIZE = 3;

function getString(
  value: string | string[] | undefined
) {
  return typeof value === "string" ? value : "";
}

function getPrice(value: string) {
  if (!value.trim()) {
    return undefined;
  }

  const number = Number(value);

  return Number.isFinite(number) && number >= 0
    ? Math.round(number * 100)
    : undefined;
}

export default function ProductsPage({
  searchParams,
}: Props) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ProductResults searchParams={searchParams} />
    </Suspense>
  );
}

async function ProductResults({
  searchParams,
}: Props) {
  const params = await searchParams;

  const query = getString(params.q)
    .trim()
    .toLowerCase();

  const category = getString(params.category);
  const minPrice = getPrice(getString(params.min));
  const maxPrice = getPrice(getString(params.max));
  const sort = getString(params.sort);

  const requestedPage = Number(
    getString(params.page) || "1"
  );

  const page =
    Number.isSafeInteger(requestedPage) &&
    requestedPage > 0
      ? requestedPage
      : 1;

  let filteredProducts = [...products];

  if (query) {
    filteredProducts = filteredProducts.filter(
      (product) =>
        product.title.toLowerCase().includes(query) ||
        product.description
          .toLowerCase()
          .includes(query)
    );
  }

  if (category) {
    filteredProducts = filteredProducts.filter(
      (product) => product.category === category
    );
  }

  if (minPrice !== undefined) {
    filteredProducts = filteredProducts.filter(
      (product) => product.priceCents >= minPrice
    );
  }

  if (maxPrice !== undefined) {
    filteredProducts = filteredProducts.filter(
      (product) => product.priceCents <= maxPrice
    );
  }

  switch (sort) {
    case "price-asc":
      filteredProducts.sort(
        (a, b) => a.priceCents - b.priceCents
      );
      break;

    case "price-desc":
      filteredProducts.sort(
        (a, b) => b.priceCents - a.priceCents
      );
      break;

    case "name-asc":
      filteredProducts.sort((a, b) =>
        a.title.localeCompare(b.title)
      );
      break;

    case "name-desc":
      filteredProducts.sort((a, b) =>
        b.title.localeCompare(a.title)
      );
      break;
  }

  const totalProducts = filteredProducts.length;

  const totalPages = Math.max(
    1,
    Math.ceil(totalProducts / PAGE_SIZE)
  );

  const currentPage = Math.min(page, totalPages);

  const startIndex = (currentPage - 1) * PAGE_SIZE;

  const visibleProducts = filteredProducts.slice(
    startIndex,
    startIndex + PAGE_SIZE
  );

  return (
    <section>
      <h1 className="text-3xl font-bold">
        Product Catalogue
      </h1>

      <p className="mt-2 text-slate-600">
        Discover affordable products from campus vendors.
      </p>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[240px_minmax(0,1fr)]">
        <ProductFilters />

        <div>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-600">
              {totalProducts}{" "}
              {totalProducts === 1
                ? "product"
                : "products"}{" "}
              found
            </p>

            {query && (
              <p className="text-sm text-slate-600">
                Search results for{" "}
                <span className="font-semibold">
                  &quot;{query}&quot;
                </span>
              </p>
            )}
          </div>

          {visibleProducts.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-12 text-center">
              <h2 className="text-xl font-bold">
                No Products Found
              </h2>

              <p className="mt-3 text-slate-500">
                Try changing your search or filters.
              </p>

              <Link
                href="/products"
                className="mt-6 inline-block rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white"
              >
                Clear Filters
              </Link>
            </div>
          ) : (
            <>
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {visibleProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                  />
                ))}
              </div>

              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                searchParams={params}
              />
            </>
          )}
        </div>
      </div>
    </section>
  );
}