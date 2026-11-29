import type { Metadata } from "next";
import { MemeQuiz } from "./meme-quiz";

export const metadata: Metadata = { title: "내가 아는 밈 테스트 | 2026 밈 월드컵" };

export default function QuizPage() {
  return <MemeQuiz />;
}
