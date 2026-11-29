"use client";

import Link from "next/link";
import { useRef } from "react";

function ActionIcon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

export function HomeActions() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <div className="actions">
        <button className="action" type="button" aria-haspopup="dialog"
          onClick={() => dialogRef.current?.showModal()}>
          <ActionIcon path="M7 13 4 16v4h16v-4l-3-3M4 16h16M8 10l4-6 6 4-4 6z" />
          올해의 밈 투표
          <span aria-hidden="true">→</span>
        </button>
        <Link className="action secondary" href="/quiz">
          <ActionIcon path="M9 5H5v15h14V5h-4M9 3h6v4H9zM8.5 13l2.5 2.5 4.5-5" />
          내가 아는 밈 테스트
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      <dialog ref={dialogRef} aria-labelledby="dialog-title" aria-describedby="dialog-description">
        <h2 id="dialog-title">올해의 밈 투표</h2>
        <p id="dialog-description">가장 인상 깊었거나 자주 썼던 밈에 한 표를 던져요.</p>
        <form method="dialog">
          <button type="submit">홈으로</button>
        </form>
      </dialog>
    </>
  );
}
