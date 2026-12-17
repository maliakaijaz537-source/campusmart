import type { Metadata } from "next";
import Link from "next/link";
import StatCard from "@/components/StatCard";

export const metadata: Metadata = {
  title: "Vendor Dashboard",
};

export default function VendorDashboardPage() {
  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">
            Vendor Dashboard
          </h1>

          <p className="mt-2 text-slate-600">
            Manage your store, products and orders.
          </p>
        </div>

        <Link
          href="/vendor/products/new"
          className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700"
        >
          + Add Product
        </Link>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Products"
          value={0}
          description="Products in your store"
        />

        <StatCard
          title="Published Products"
          value={0}
          description="Visible to buyers"
        />

        <StatCard
          title="Pending Orders"
          value={0}
          description="Orders awaiting action"
        />

        <StatCard
          title="Total Revenue"
          value="PKR 0"
          description="Completed order revenue"
        />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-bold">
            Recent Orders
          </h2>

          <p className="mt-4 text-slate-500">
            No incoming orders yet.
          </p>

          <Link
            href="/vendor/orders"
            className="mt-5 inline-block text-sm font-medium text-blue-600"
          >
            View All Orders →
          </Link>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-bold">
            Product Management
          </h2>

          <p className="mt-4 text-slate-500">
            Create and manage your product listings.
          </p>

          <Link
            href="/vendor/products"
            className="mt-5 inline-block text-sm font-medium text-blue-600"
          >
            Manage Products →
          </Link>
        </div>
      </div>
    </section>
  );
}