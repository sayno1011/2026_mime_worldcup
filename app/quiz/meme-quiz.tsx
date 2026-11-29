"use client";

import Image from "next/image";
import Link from "next/link";
import { type FormEvent, useEffect, useLayoutEffect, useRef, useState } from "react";
import { QuizResults } from "./quiz-results";
import styles from "./quiz.module.css";

const unknownAnswer = "모르겠어요";
const questions = [
  {
    kind: "image",
    src: "/memes/quiz-01.png",
    width: 399,
    height: 501,
    alt: "차 안에서 분홍색 모자를 쓴 사람이 양손을 펼쳐 인사하는 모습",
    choices: ["간바레 챌린지", "모시모시, 키코에테루?", "거제 야호"],
    correctIndex: 2,
  },
  {
    kind: "video",
    src: "/memes/quiz-02.mp4",
    poster: "/memes/quiz-02-poster.webp",
    width: 720,
    height: 1280,
    choices: ["윤정아 챌린지", "카와이 다케쟈 다메데스카", "간바레 챌린지"],
    correctIndex: 0,
  },
  {
    kind: "text",
    clue: "제출 1분 전, 저장 안 한 과제 파일이 날아갔다.",
    dialogue: "나: “아, ___…”",
    prompt: "빈칸에 들어갈 밈은?",
    choices: ["야르", "쌰갈", "밤티"],
    correctIndex: 1,
    explanation: "일이 꼬였을 때 ‘젠장’처럼 쓰는 말이에요.",
  },
  {
    kind: "text",
    clue: [
      "야르한 아침이다",
      "야르렁 ___",
      "야를르 야를레이리",
      "야르한 기분과",
      "야르한 표정으로 눈을떠라 야를레이루",
    ].join("\n"),
    prompt: "빈칸에 들어갈 가사는?",
    choices: ["눈을 떠라", "일어나라", "기상하라"],
    correctIndex: 1,
    explanation: "두 번째 줄은 ‘야르렁 일어나라’예요.",
  },
  {
    kind: "video",
    src: "/memes/quiz-05.mp4",
    poster: "/memes/quiz-05-poster.webp",
    width: 720,
    height: 1280,
    prompt: "이 노래의 주인은?",
    choices: ["IVE", "하츠투하츠", "A2O Lite"],
    correctIndex: 2,
  },
  {
    kind: "image",
    src: "/memes/quiz-06.png",
    width: 387,
    height: 516,
    alt: "분홍색 무대 의상을 입은 지수가 조명 아래 서 있는 모습",
    prompt: "지수가 무대에서 팬들에게 외친 말은?",
    choices: ["블링크", "라우럴", "소리 질러"],
    correctIndex: 1,
  },
  {
    kind: "text",
    clue: "‘영크크’는 코르티스의 노래 제목 ‘YOUNGCREATORCREW’를 줄인 말이에요. 요즘 유행이나 밈에 밝고 감각 있는 사람을 가리켜요.",
    prompt: "영크크와 반대 뜻으로 쓰이는 말은?",
    choices: ["영포티", "밈잘알", "늙크크"],
    correctIndex: 2,
    explanation: "요즘 유행이나 밈에 익숙하지 않은 사람을 장난스럽게 부르는 말이에요.",
  },
  {
    kind: "video",
    src: "/memes/quiz-08.mp4",
    poster: "/memes/quiz-08-poster.webp",
    width: 960,
    height: 720,
    prompt: "이 무대에서 선보인 곡의 제목은 ‘귀엽기만 하면 안 되나요?’라는 뜻이에요. 어떤 챌린지일까요?",
    choices: ["간바레 챌린지", "카와이 다케쟈 다메데스카", "모시모시, 키코에테루?"],
    correctIndex: 1,
  },
  {
    kind: "video",
    src: "/memes/quiz-09.mp4",
    poster: "/memes/quiz-09-poster.webp",
    width: 720,
    height: 1280,
    prompt: "영상처럼 친구들과 각자의 일상을 시간대별로 짧게 찍어 한 편의 브이로그로 만드는 앱은?",
    choices: ["비리얼", "1 Second Everyday", "셋로그"],
    correctIndex: 2,
  },
  {
    kind: "text",
    clue: "친구가 새로 맞춘 옷 사진을 보내며 말했다.",
    dialogue: "“아, 이 코디 좀 밤티 나지 않냐?”",
    prompt: "친구는 무슨 뜻으로 말했을까요?",
    choices: ["요즘 유행하는 코디 같다는 뜻", "옷 조합이 촌스럽고 좀 별로라는 뜻", "밤에 입고 나가기 딱 좋다는 뜻"],
    correctIndex: 1,
    explanation: "‘밤티 난다’는 옷차림이나 디자인이 촌스럽고 어색해 보일 때 쓰는 표현이에요.",
  },
  {
    kind: "video",
    src: "/memes/quiz-11.mp4",
    poster: "/memes/quiz-11-poster.webp",
    width: 720,
    height: 1280,
    prompt: "이 아저씨가 스카프를 파는 곳은?",
    choices: ["동대문시장", "광장시장", "남대문시장"],
    correctIndex: 2,
  },
  {
    kind: "video",
    src: "/memes/quiz-12.mp4",
    poster: "/memes/quiz-12-poster.webp",
    width: 720,
    height: 1280,
    prompt: "챌린지 이름은?",
    choices: ["간바레 챌린지", "카와이 다케쟈 다메데스카", "윤정아 챌린지"],
    correctIndex: 0,
  },
  {
    kind: "text",
    clue: "엄마와 찍은 사진을 보니, 지금 모습 그대로 오래오래 함께하고 싶어요.",
    dialogue: "“엄마 ___하고 싶다…”",
    prompt: "빈칸에 들어갈 밈은?",
    choices: ["냉장 보관", "동결건조", "진공 포장"],
    correctIndex: 1,
    explanation: "소중한 사람을 지금 모습 그대로 오래 간직하고 싶다는 마음을 비유한 말이에요.",
  },
  {
    kind: "image",
    src: "/memes/quiz-14.png",
    width: 299,
    height: 668,
    visibleHeight: 418,
    alt: "아이찡이 웃으며 한 손을 얼굴 옆으로 들어 올린 모습",
    prompt: "여기서 아이찡이 한 말은?",
    choices: ["이거 제 이모지야", "이거 제 시그니처 포즈예요", "이게 제일 좋아하는 이모지예요"],
    correctIndex: 0,
  },
  {
    kind: "image",
    src: "/memes/quiz-15.png",
    width: 700,
    height: 849,
    alt: "맥도날드 매장에서 두 사람이 번갈아 랩으로 주문하는 장면",
    prompt: "최근 존박의 맥도날드 주문 랩이 화제가 됐어요. 원본 영상에서 존박보다 먼저 랩으로 주문한 사람은?",
    choices: ["로꼬", "곽진언", "김필"],
    correctIndex: 1,
  },
  {
    kind: "video",
    src: "/memes/quiz-16.mp4",
    poster: "/memes/quiz-16-poster.webp",
    width: 720,
    height: 1280,
    prompt: "챌린지 이름은?",
    choices: ["카와이 다케쟈 다메데스카", "간바레 챌린지", "모시모시, 키코에테루?"],
    correctIndex: 2,
  },
  {
    kind: "text",
    clue: [
      "하앗하 푸루푸루 야하",
      "이이이 야하 푸루–",
      "이야– 야하야하",
      "우나– 핫핫핫야 우라⤵️",
    ].join("\n"),
    prompt: "이 랩을 한 캐릭터의 이름은?",
    choices: ["하치와레", "우사기", "치이카와"],
    correctIndex: 1,
    explanation: "이 가사는 ‘우사기 랩’으로 유행했어요.",
  },
  {
    kind: "image",
    src: "/memes/quiz-18.png",
    width: 800,
    height: 976,
    alt: "분홍색 모자를 쓴 사람이 물가에서 모자 챙을 잡고 포즈를 취하는 모습",
    prompt: "모르겠고, 난 ___나 추고 있어야겠다.",
    choices: ["말랑이", "삼바", "파라파라"],
    correctIndex: 2,
  },
  {
    kind: "image",
    src: "/memes/quiz-19.png",
    width: 375,
    height: 375,
    alt: "두 손으로 파스텔색 공을 누르자 겉면이 갈라지는 모습",
    prompt: "이것의 이름은?",
    hint: "와자작 부서지는 소리가 난다.",
    choices: ["스노우볼", "왁뿌볼", "탱탱볼"],
    correctIndex: 1,
  },
  {
    kind: "image",
    src: "/memes/quiz-20.png",
    width: 498,
    height: 514,
    alt: "넙죽과 납작이라고 적힌 그림 카드 여덟 장이 두 줄로 놓인 모습",
    prompt: "이 게임의 이름은?",
    choices: ["그림 기억 게임", "스피드 낱말 퀴즈", "단어 리듬 게임"],
    correctIndex: 2,
  },
] as const;

type Question = (typeof questions)[number];

export function MemeQuiz() {
  const [displayName, setDisplayName] = useState<string | null>(null);
  const [gradedAnswers, setGradedAnswers] = useState<boolean[]>([]);
  const questionIndex = gradedAnswers.length;
  const started = displayName !== null;
  const question: Question | undefined = questions[questionIndex];

  function recordAnswer(isCorrect: boolean) {
    setGradedAnswers((current) => current.length === questionIndex ? [...current, isCorrect] : current);
  }

  function start(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = new FormData(event.currentTarget).get("displayName");
    setDisplayName(typeof name === "string" ? name.trim() : "");
  }

  return (
    <main className={started && question ? styles.quiz : `${styles.quiz} ${styles.compactScreen}`}>
      <header className={styles.header}>
        <Link href="/">← 홈으로</Link>
        <span>2026 밈 월드컵</span>
      </header>

      <div className={styles.body}>
        {question && (
          <h1 className={styles.title}>{displayName ? `${displayName}님의 밈 테스트` : "내가 아는 밈 테스트"}</h1>
        )}

        {started ? (
          question ? (
            <QuizQuestion key={questionIndex} question={question} number={questionIndex + 1}
              onContinue={recordAnswer} />
          ) : (
            <QuizResults displayName={displayName} score={gradedAnswers.filter(Boolean).length}
              total={questions.length} onRetry={() => setGradedAnswers([])} />
          )
        ) : (
          <form className={styles.startForm} onSubmit={start}>
            <label htmlFor="quiz-display-name">닉네임 또는 이름 <span>(선택)</span></label>
            <input id="quiz-display-name" name="displayName" type="text" autoComplete="nickname"
              maxLength={20} aria-describedby="quiz-name-hint" />
            <p id="quiz-name-hint">결과를 SNS에 공유할 때 이미지에 표시할 이름이에요.</p>
            <button className={styles.startButton} type="submit">테스트 시작</button>
            <p className={styles.sourceNote}>퀴즈 난이도를 높이기 위해 문제 영상은 기본 무음으로 재생돼요.</p>
            <p className={styles.sourceNote}>다운로드한 영상은 인스타그램 공개 계정에서 게시자가 다운로드를 허용한 영상입니다.</p>
          </form>
        )}
      </div>
    </main>
  );
}

function QuizQuestion({ question, number, onContinue }: {
  question: Question;
  number: number;
  onContinue: (isCorrect: boolean) => void;
}) {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const questionHeading = useRef<HTMLHeadingElement>(null);
  const questionSection = useRef<HTMLElement>(null);
  const answerFeedback = useRef<HTMLDivElement>(null);
  const correctAnswer = question.choices[question.correctIndex];
  const hint = "hint" in question ? question.hint : undefined;
  const answered = selectedAnswer !== null;
  const isCorrect = selectedAnswer === correctAnswer;
  const skipped = selectedAnswer === unknownAnswer;

  useEffect(() => {
    questionHeading.current?.focus({ preventScroll: true });
    questionSection.current?.scrollIntoView({ block: "start" });
  }, []);

  useLayoutEffect(() => {
    const feedback = answerFeedback.current;
    if (!answered || !feedback) return;

    const viewport = window.visualViewport;
    const viewportBottom = viewport ? viewport.offsetTop + viewport.height : window.innerHeight;
    const hiddenHeight = feedback.getBoundingClientRect().bottom - viewportBottom;
    if (hiddenHeight > 0) {
      window.scrollBy({ top: Math.ceil(hiddenHeight) + 12, behavior: "instant" });
    }
  }, [answered]);

  return (
    <section className={styles.question} aria-labelledby="question-title" ref={questionSection}>
      {question.kind === "image" ? (
        <div className={`${styles.media} ${styles.mediaFrame}`}>
          <Image src={question.src} width={question.width} height={question.height} alt={question.alt} unoptimized
            style={"visibleHeight" in question ? {
              aspectRatio: `${question.width} / ${question.visibleHeight}`,
              objectFit: "cover",
            } : undefined} />
        </div>
      ) : question.kind === "video" ? (
        <QuizVideo question={question} />
      ) : (
        <div className={styles.textClue}>
          <p>{question.clue}</p>
          {"dialogue" in question && <p className={styles.dialogue}>{question.dialogue}</p>}
        </div>
      )}

      <div>
        <p className={styles.progress} aria-label={`${questions.length}문제 중 ${number}번째 문제`}>
          {number} / {questions.length}
        </p>
        <h2 className={styles.prompt} id="question-title" ref={questionHeading} tabIndex={-1}
          aria-describedby={hint ? "question-hint" : undefined}>
          {"prompt" in question ? question.prompt : "이 밈의 제목은?"}
        </h2>
        {hint && <p className={styles.hint} id="question-hint"><strong>힌트</strong> {hint}</p>}
        <ul className={styles.answers}>
          {[...question.choices, unknownAnswer].map((answer) => (
            <li key={answer}>
              <button className={styles.answer} type="button" aria-disabled={answered}
                data-state={answered && answer === correctAnswer ? "correct" :
                  !skipped && selectedAnswer === answer ? "incorrect" : undefined}
                onClick={() => setSelectedAnswer((current) => current ?? answer)}>
                {answer}
              </button>
            </li>
          ))}
        </ul>

        <div ref={answerFeedback}>
          <div className={styles.feedback} role="status">
            {answered && (
              <p>
                {!skipped && (isCorrect ? "맞았어요! " : "오답! ")}정답은 <strong>{correctAnswer}</strong>!
                {question.kind === "text" && <span className={styles.explanation}>{question.explanation}</span>}
              </p>
            )}
          </div>
          {answered && (
            <button className={styles.continueButton} type="button" onClick={() => onContinue(isCorrect)}>
              {number === questions.length ? "결과 보기" : "다음 문제"}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

function QuizVideo({ question }: { question: Extract<Question, { kind: "video" }> }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const playButtonRef = useRef<HTMLButtonElement>(null);
  const [showControls, setShowControls] = useState(false);

  function revealControls() {
    if (document.activeElement === playButtonRef.current) {
      videoRef.current?.focus({ preventScroll: true });
    }
    setShowControls(true);
  }

  return (
    <div className={`${styles.media} ${styles.mediaFrame} ${styles.videoFrame}`}>
      <video ref={videoRef} src={question.src} poster={question.poster} width={question.width} height={question.height}
        controls={showControls} muted playsInline preload="metadata" tabIndex={showControls ? undefined : -1}
        onPlaying={revealControls} aria-label="밈 퀴즈 문제 영상">
        이 브라우저에서는 영상을 재생할 수 없어요.
      </video>
      {!showControls && (
        <button className={styles.videoPlay} ref={playButtonRef} type="button"
          onClick={() => videoRef.current?.play().catch(revealControls)}>
          <span>영상 재생</span>
        </button>
      )}
    </div>
  );
}
