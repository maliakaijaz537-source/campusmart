import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SearchBox from "@/components/SearchBox";

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
        <Suspense
          fallback={
            <div className="mx-auto h-12 w-full max-w-2xl animate-pulse rounded-xl bg-slate-200" />
          }
        >
          <SearchBoxWithKey />
        </Suspense>
      </div>

      <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-8">
        {children}
      </main>

      <Footer />
    </div>
  );
}

function SearchBoxWithKey() {
  return <SearchBox />;
}