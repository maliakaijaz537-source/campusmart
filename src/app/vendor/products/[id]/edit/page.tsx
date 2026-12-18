
import { Suspense } from "react";
import Link from "next/link";

import { requireOwnedProduct } from "@/lib/authorization";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

async function EditProductContent({
  params,
}: Props) {
  const { id } = await params;

  const product = await requireOwnedProduct(id);

  return (
    <div className="space-y-6">
      <Link
        href="/vendor/products"
        className="text-sm font-medium text-blue-600 hover:underline"
      >
        Back to My Products
      </Link>

      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          Edit Product
        </h1>

        <p className="mt-2 text-slate-600">
          Manage your marketplace product.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-xl font-semibold text-slate-900">
          {product.title}
        </h2>

        <p className="mt-2 text-slate-600">
          {product.description}
        </p>

        <p className="mt-4 text-sm font-medium text-green-700">
          Product ownership verified.
        </p>

        <p className="mt-2 text-sm text-slate-500">
          The product editing form will be
          implemented in the next phase.
        </p>
      </div>
    </div>
  );
}

export default function EditProductPage({
  params,
}: Props) {
  return (
    <Suspense fallback={<div role="status">Loading product...</div>}>
      <EditProductContent params={params} />
    </Suspense>
  );
}
