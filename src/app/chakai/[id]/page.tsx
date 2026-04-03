import chakaiData from "@/data/chakai.json";
import ChakaiDetail from "./ChakaiDetail";
import ChakaiUserDetail from "./ChakaiUserDetail";

export function generateStaticParams() {
  return chakaiData.map((event) => ({ id: String(event.id) }));
}

export default async function ChakaiDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const event = chakaiData.find((e) => e.id === Number(id));

  // If found in JSON data, render server-side
  if (event) {
    return <ChakaiDetail event={event} />;
  }

  // Otherwise, render client component that looks up localStorage
  return <ChakaiUserDetail id={Number(id)} />;
}
