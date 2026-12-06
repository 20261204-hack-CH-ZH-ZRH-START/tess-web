import { PitchDeckViewer } from "@/components/features/deck/PitchDeckViewer";

export function generateStaticParams() {
  return [{ slug: "202612060700" }, { slug: "202612051000" }];
}

export default async function DeckSlugPage({
  params,
}: {
  readonly params: Promise<{ readonly slug: string }>;
}) {
  const { slug } = await params;
  return <PitchDeckViewer slug={slug} />;
}
