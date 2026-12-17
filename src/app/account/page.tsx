import type { Metadata } from "next";
import Link from "next/link";
import StatCard from "@/components/StatCard";

export const metadata: Metadata = {
  title: "My Account",
};

export default function AccountPage() {
  return (
    <section>
      <h1 className="text-3xl font-bold">
        My Account
      </h1>

      <p className="mt-2 text-slate-600">
        Welcome to your CampusMart dashboard.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          title="Total Orders"
          value={0}
          description="All your reservations"
        />

        <StatCard
          title="Active Reservations"
          value={0}
          description="Currently pending orders"
        />

        <StatCard
          title="Wishlist Items"
          value={0}
          description="Your saved products"
        />
      </div>

      <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-xl font-bold">
          Recent Orders
        </h2>

        <p className="mt-4 text-slate-500">
          You have not placed any orders yet.
        </p>

        <Link
          href="/products"
          className="mt-5 inline-block rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700"
        >
          Browse Products
        </Link>
      </div>
    </section>
  );
}