import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-6 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
            Your University Marketplace
          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 md:text-6xl">
            Buy, Sell and Discover
            <span className="block text-blue-600">
              On Your Campus
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
            Find affordable textbooks, electronics,
            stationery and more from trusted student
            vendors in your university community.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/products"
              className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Browse Products
            </Link>

            <Link
              href="/vendors"
              className="rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 hover:bg-slate-100"
            >
              Explore Vendors
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="text-center text-3xl font-bold">
          Browse Categories
        </h2>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { name: "Books", icon: "📚", slug: "books" },
            { name: "Electronics", icon: "💻", slug: "electronics" },
            { name: "Stationery", icon: "✏️", slug: "stationery" },
            { name: "Clothing", icon: "👕", slug: "clothing" },
          ].map((category) => (
            <Link
              key={category.slug}
              href={`/categories/${category.slug}`}
              className="rounded-xl border border-slate-200 bg-white p-8 text-center transition hover:-translate-y-1 hover:shadow-md"
            >
              <span className="text-4xl" aria-hidden="true">
                {category.icon}
              </span>

              <h3 className="mt-4 font-semibold">
                {category.name}
              </h3>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}