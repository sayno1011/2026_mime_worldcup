import { useEffect, useRef, useState } from "react";
import { makeStoryCard, storyHeight, storyWidth } from "./quiz-story-card";
import styles from "./quiz.module.css";

function getGrade(score: number) {
  if (score === 20) return { label: "커뮤니티 망령", illustration: "community-ghost" };
  if (score >= 15) return { label: "2026년 알고리즘 마스터", illustration: "algorithm-master" };
  if (score >= 10) return { label: "밈 좀 아는 사람", illustration: "meme-literate" };
  if (score >= 5) return { label: "당신 혹시 늙크크?", illustration: "old-school" };
  return { label: "늙크크를 넘어선 올크크", illustration: "retro-veteran" };
}

export function QuizResults({ displayName, score, total, onRetry }: {
  displayName: string;
  score: number;
  total: number;
  onRetry: () => void;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [story, setStory] = useState<{ file: File; url: string }>();
  const [exportFailed, setExportFailed] = useState(false);
  const [shareStatus, setShareStatus] = useState("");
  const title = displayName ? `${displayName}님의 밈 테스트` : "내가 아는 밈 테스트";
  const { label: grade, illustration } = getGrade(score);
  const illustrationSrc = `/quiz-results/${illustration}.webp`;

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let disposed = false;
    let url: string | undefined;
    makeStoryCard(canvas, { title, score, total, grade, illustrationSrc })
      .then((blob) => {
        if (disposed) return;

        const file = new File([blob], "2026-meme-test-result.png", { type: "image/png" });
        url = URL.createObjectURL(file);
        setStory({ file, url });
      })
      .catch(() => {
        if (!disposed) setExportFailed(true);
      });

    return () => {
      disposed = true;
      if (url) URL.revokeObjectURL(url);
    };
  }, [title, score, total, grade, illustrationSrc]);

  function downloadImage() {
    if (!story) return;

    const link = document.createElement("a");
    link.href = story.url;
    link.download = story.file.name;
    link.click();
  }

  async function shareImage() {
    if (!story) return;

    setShareStatus("");
    const data = { files: [story.file] };
    try {
      if (navigator.share && navigator.canShare?.(data)) {
        await navigator.share(data);
        return;
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setShareStatus("공유 메뉴를 열 수 없어요. 이미지 저장 버튼을 이용해 주세요.");
      return;
    }

    downloadImage();
    setShareStatus("이 기기에서는 저장한 이미지를 인스타그램 스토리에 올릴 수 있어요.");
  }

  return (
    <section className={styles.results} aria-labelledby="result-title">
      <h1 className={styles.title} id="result-title" ref={headingRef} tabIndex={-1}>밈 테스트 결과</h1>
      {exportFailed ? (
        <div className={styles.resultFallback}>
          <p>{score} / {total} 정답</p>
          <p>{grade}</p>
        </div>
      ) : (
        <canvas ref={canvasRef} className={styles.storyPreview} width={storyWidth} height={storyHeight}
          role="img" aria-label={`${title}. ${total}문제 중 ${score}개 정답. ${grade}.`}>
          {score} / {total} 정답, {grade}
        </canvas>
      )}

      <div className={styles.resultActions}>
        <button className={`${styles.resultButton} ${styles.primaryResultButton}`} type="button"
          onClick={shareImage} disabled={!story}>SNS 공유하기</button>
        <button className={styles.resultButton} type="button" onClick={downloadImage} disabled={!story}>이미지 저장</button>
        <button className={styles.resultButton} type="button" onClick={onRetry}>다시 풀기</button>
      </div>
      {story && <p className={styles.shareHint}>공유 메뉴에 스토리가 없으면 이미지를 저장해 인스타그램 스토리에 올려 주세요.</p>}
      <p className={styles.shareStatus} role="status">
        {exportFailed ? "공유 이미지를 만들 수 없어요." : story ? shareStatus : "공유 이미지를 준비 중이에요."}
      </p>
    </section>
  );
}
