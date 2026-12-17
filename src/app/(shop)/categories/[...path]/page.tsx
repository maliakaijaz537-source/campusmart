import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/lib/mock-data";
import ProductCard from "../../_components/ProductCard";

type Props = {
  params: Promise<{ path: string[] }>;
};

const categories = [
  "books",
  "electronics",
  "stationery",
  "clothing",
];

const categoryPaths = [
  ["books"],
  ["books", "engineering"],
  ["books", "engineering", "mechanics"],
  ["electronics"],
  ["stationery"],
  ["clothing"],
];

export function generateStaticParams() {
  return categories.map((category) => ({
    path: [category],
  }));
}

export default async function CategoryPage({
  params,
}: Props) {
  const { path } = await params;

  const validPath = categoryPaths.some(
    (item) => item.join("/") === path.join("/")
  );

  if (!validPath) {
    notFound();
  }

  const category = path[0];

  const categoryProducts = products.filter(
    (product) => product.category === category
  );

  const categoryName = path[path.length - 1]
    .replaceAll("-", " ");

  return (
    <section>
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-sm text-slate-500"
      >
        <Link href="/" className="hover:text-blue-600">
          Home
        </Link>

        {path.map((segment, index) => (
          <span
            key={index}
            className="flex items-center gap-2"
          >
            <span>/</span>

            <Link
              href={`/categories/${path
                .slice(0, index + 1)
                .join("/")}`}
              className="capitalize hover:text-blue-600"
            >
              {segment.replaceAll("-", " ")}
            </Link>
          </span>
        ))}
      </nav>

      <h1 className="mt-6 text-3xl font-bold capitalize">
        {categoryName}
      </h1>

      <p className="mb-8 mt-2 text-slate-600">
        Explore products in this category.
      </p>

      {categoryProducts.length === 0 ? (
        <p className="text-slate-600">
          No products found in this category.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categoryProducts.map((product) => (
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