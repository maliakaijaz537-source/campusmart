
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {
  PackageCheck,
  PackageX,
  RefreshCw,
  ShoppingBag,
} from "lucide-react";

type Props = {
  productId: string;
  initialStock: number;
};

type StockResponse = {
  productId: string;
  stock: number;
  available: boolean;
  checkedAt: string;
};

export default function LiveStock({
  productId,
  initialStock,
}: Props) {
  const [stock, setStock] = useState(initialStock);
  const [checking, setChecking] = useState(true);
  const [error, setError] = useState(false);
  const [lastChecked, setLastChecked] =
    useState<string | null>(null);

  useEffect(() => {
    let active = true;

    let timer: ReturnType<typeof setTimeout>;
    let controller: AbortController | undefined;

    async function fetchStock() {
      controller = new AbortController();

      try {
        const response = await fetch(
          `/api/products/${encodeURIComponent(productId)}/stock`,
          {
            cache: "no-store",
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error("Stock request failed");
        }

        const data: StockResponse =
          await response.json();

        if (active) {
          setStock(data.stock);
          setLastChecked(data.checkedAt);
          setError(false);
        }
      } catch {
        if (active) {
          setError(true);
        }
      } finally {
        if (active) {
          setChecking(false);

          timer = setTimeout(
            fetchStock,
            10000
          );
        }
      }
    }

    void fetchStock();

    return () => {
      active = false;
      clearTimeout(timer);
      controller?.abort();
    };
  }, [productId]);

  const available = stock > 0;

  return (
    <div className="space-y-4">
      <div
        role="status"
        aria-live="polite"
        className={`rounded-xl border p-4 ${
          error
            ? "border-amber-200 bg-amber-50"
            : available
              ? "border-green-200 bg-green-50"
              : "border-red-200 bg-red-50"
        }`}
      >
        <div className="flex items-center gap-3">
          {available ? (
            <PackageCheck
              size={24}
              className="text-green-600"
            />
          ) : (
            <PackageX
              size={24}
              className="text-red-600"
            />
          )}

          <div>
            <p className="font-semibold text-slate-900">
              {available
                ? `${stock} units in stock`
                : "Out of stock"}
            </p>

            <p className="text-sm text-slate-600">
              {error
                ? "Live stock unavailable. Showing last known stock."
                : checking
                  ? "Checking current availability..."
                  : "Stock updates automatically"}
            </p>
          </div>
        </div>

        {lastChecked && (
          <p className="mt-3 flex items-center gap-2 text-xs text-slate-500">
            <RefreshCw size={13} />

            Last checked:{" "}
            {new Date(lastChecked).toLocaleTimeString()}
          </p>
        )}
      </div>

      {available && !error && !checking ? (
        <Link
          href={`/login?next=${encodeURIComponent(
            `/products/${productId}`
          )}`}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white hover:bg-blue-700"
        >
          <ShoppingBag size={20} />
          Reserve Now
        </Link>
      ) : (
        <button
          disabled
          className="w-full cursor-not-allowed rounded-xl bg-slate-200 px-6 py-4 font-semibold text-slate-500"
        >
          {checking
            ? "Checking Availability"
            : error
              ? "Availability Unconfirmed"
              : "Currently Unavailable"}
        </button>
      )}
    </div>
  );
}
