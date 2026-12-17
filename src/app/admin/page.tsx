import type { Metadata } from "next";
import Link from "next/link";
import StatCard from "@/components/StatCard";

export const metadata: Metadata = {
  title: "Admin Dashboard",
};

export default function AdminPage() {
  return (
    <section>
      <h1 className="text-3xl font-bold">
        Admin Dashboard
      </h1>

      <p className="mt-2 text-slate-600">
        Monitor and manage the CampusMart platform.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Users"
          value={0}
          description="Registered platform users"
        />

        <StatCard
          title="Total Vendors"
          value={0}
          description="Registered campus stores"
        />

        <StatCard
          title="Pending Approvals"
          value={0}
          description="Vendors awaiting approval"
        />

        <StatCard
          title="Total Orders"
          value={0}
          description="Platform-wide orders"
        />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-bold">
            Vendor Approvals
          </h2>

          <p className="mt-4 text-slate-500">
            No pending vendor applications.
          </p>

          <Link
            href="/admin/vendors"
            className="mt-5 inline-block text-sm font-medium text-blue-600"
          >
            Manage Vendors →
          </Link>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-bold">
            Platform Reports
          </h2>

          <p className="mt-4 text-slate-500">
            View marketplace statistics and activity.
          </p>

          <Link
            href="/admin/reports"
            className="mt-5 inline-block text-sm font-medium text-blue-600"
          >
            View Reports →
          </Link>
        </div>
      </div>
    </section>
  );
}