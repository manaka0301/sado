import { notFound } from "next/navigation";
import quizData from "@/data/quiz.json";
import QuizGame from "./QuizGame";

type Question = {
  id: number;
  question: string;
  answer: boolean;
  explanation: string;
  difficulty: string;
};

const difficultyMeta: Record<string, { label: string }> = {
  beginner: { label: "初級" },
  intermediate: { label: "中級" },
};

export async function generateStaticParams() {
  return [{ difficulty: "beginner" }, { difficulty: "intermediate" }];
}

export default async function QuizPage({
  params,
}: {
  params: Promise<{ difficulty: string }>;
}) {
  const { difficulty } = await params;
  const meta = difficultyMeta[difficulty];

  if (!meta) {
    notFound();
  }

  const questions = (quizData as Question[]).filter(
    (q) => q.difficulty === difficulty
  );

  return <QuizGame label={meta.label} questions={questions} />;
}
