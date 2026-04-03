import { notFound } from "next/navigation";
import usuchaSteps from "@/data/usucha.json";
import koichaSteps from "@/data/koicha.json";
import StepGuide from "./StepGuide";

type Step = {
  id: number;
  title: string;
  description: string;
  point: string;
};

const data: Record<string, { title: string; steps: Step[] }> = {
  usucha: { title: "薄茶", steps: usuchaSteps },
  koicha: { title: "濃茶", steps: koichaSteps },
};

export async function generateStaticParams() {
  return [{ type: "usucha" }, { type: "koicha" }];
}

export default async function OtemaePage({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const { type } = await params;
  const otemae = data[type];

  if (!otemae) {
    notFound();
  }

  return <StepGuide title={otemae.title} steps={otemae.steps} />;
}
