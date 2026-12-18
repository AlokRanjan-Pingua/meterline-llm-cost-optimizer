import Link from "next/link";
import { decode } from "@/lib/share";
import { report } from "@/lib/engine";
import { Results, money } from "@/app/results";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
type Props = { params: Promise<{ id: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const l = decode(id);
  if (!l) return { title: "Report not found" };
  const title = money(report(l).annual) + " in potential annual LLM savings";
  return {
    title,
    description: "Sanitized Meterline workload report",
    openGraph: {
      title,
      description: "See the model and pricing levers behind this estimate.",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: "See the cost breakdown.",
    },
    robots: { index: false, follow: false },
  };
}
export default async function PublicReport({ params }: Props) {
  const { id } = await params;
  const l = decode(id);
  if (!l) notFound();
  return (
    <>
      <header>
        <Link href="/" className="brand">
          meterline.
        </Link>
        <Link href="/#calculator">Audit your spend</Link>
      </header>
      <main>
        <Results lines={l} />
        <Link href="/" className="primary">
          Build your own report
        </Link>
      </main>
    </>
  );
}
