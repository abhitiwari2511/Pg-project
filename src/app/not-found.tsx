import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-[82vh] flex-col items-center justify-center bg-sky-wash px-4 text-center pt-20">
      <span className="rounded-full border border-[#D9E8F5] bg-white px-4 py-1 font-mono text-xs font-semibold text-[#EE5428] shadow-xs">
        404 · Page Not Found
      </span>
      <h1 className="mt-5 text-4xl font-bold tracking-tight text-[#0E1418] sm:text-6xl">
        Looks like this room{" "}
        <span className="font-display italic font-normal text-[1.12em] text-[#1F6FD6]">
          moved out.
        </span>
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#526373]">
        The page you are looking for does not exist. Head back home or jump
        straight to Girls PG (Rohini) or Boys PG (Rani Bagh).
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Button asChild variant="coral">
          <Link href="/">
            <ArrowLeft className="size-4" />
            Go Home
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/girls-pg">Girls PG</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/boys-pg">Boys PG</Link>
        </Button>
      </div>
    </main>
  );
}
