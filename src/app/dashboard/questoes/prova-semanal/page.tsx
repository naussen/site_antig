import type { Metadata } from "next";
import { requireContentAccess } from "@/lib/content-access";
import { getWeeklyExams } from "@/lib/weekly-exams.mjs";
import { WeeklyExamClient } from "./weekly-exam-client";

export const metadata: Metadata = {
  title: "Prova semanal | PRO Questões",
  description: "Resolva uma prova, identifique os assuntos que precisam de revisão e organize seu estudo.",
};

export default async function WeeklyExamPage() {
  const { user } = await requireContentAccess();
  return <WeeklyExamClient key={user.id} userId={user.id} exams={getWeeklyExams()} />;
}
