export const storyWidth = 1080;
export const storyHeight = 1920;

const brand = "2026 밈 월드컵";
const invitation = "너는 몇 개 맞힐 수 있어?";
const bodyFont = '"Noto Sans KR Variable", "Apple SD Gothic Neo", sans-serif';
const scoreFont = '400 240px "Archivo Black", Arial, sans-serif';

export async function makeStoryCard(canvas: HTMLCanvasElement, { title, score, total, grade }: {
  title: string;
  score: number;
  total: number;
  grade: string;
}): Promise<Blob> {
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Story card canvas is unavailable");

  const numerator = String(score);
  const denominator = `/ ${total}`;
  await Promise.allSettled([
    document.fonts.load(`800 62px ${bodyFont}`, `${brand}${title}${invitation}${denominator}`),
    document.fonts.load(`900 82px ${bodyFont}`, grade),
    document.fonts.load(scoreFont, numerator),
  ]);

  const centerX = storyWidth / 2;
  const ink = "#211a13";
  context.fillStyle = "#e1d5ff";
  context.fillRect(0, 0, storyWidth, storyHeight);
  drawSpark(context, 850, 406, 78, "#f7d353");
  drawSpark(context, 211, 1470, 52, "#7552c2");

  context.fillStyle = ink;
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.font = `800 58px ${bodyFont}`;
  context.fillText(brand, centerX, 562);
  context.font = `800 62px ${bodyFont}`;
  context.fillText(title, centerX, 684, 850);

  const denominatorFont = `800 102px ${bodyFont}`;
  context.textAlign = "left";
  context.textBaseline = "alphabetic";
  context.font = scoreFont;
  const numeratorWidth = context.measureText(numerator).width;
  context.font = denominatorFont;
  const denominatorWidth = context.measureText(denominator).width;
  const scoreGap = 28;
  const scoreLeft = (storyWidth - numeratorWidth - scoreGap - denominatorWidth) / 2;
  context.font = scoreFont;
  context.fillText(numerator, scoreLeft, 1000);
  context.font = denominatorFont;
  context.fillText(denominator, scoreLeft + numeratorWidth + scoreGap, 1000);

  context.textAlign = "center";
  context.textBaseline = "middle";
  context.font = `900 82px ${bodyFont}`;
  context.fillText(grade, centerX, 1135, 850);

  context.beginPath();
  context.roundRect(240, 1257, 600, 106, 53);
  context.fillStyle = "#fff8e8";
  context.fill();
  context.lineWidth = 4;
  context.strokeStyle = ink;
  context.stroke();
  context.fillStyle = ink;
  context.font = `800 46px ${bodyFont}`;
  context.fillText(invitation, centerX, 1311, 520);

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("Story card could not be exported"));
    }, "image/png");
  });
}

function drawSpark(context: CanvasRenderingContext2D, x: number, y: number, radius: number, color: string) {
  const inner = radius / 4;
  context.beginPath();
  context.moveTo(x, y - radius);
  context.lineTo(x + inner, y - inner);
  context.lineTo(x + radius, y);
  context.lineTo(x + inner, y + inner);
  context.lineTo(x, y + radius);
  context.lineTo(x - inner, y + inner);
  context.lineTo(x - radius, y);
  context.lineTo(x - inner, y - inner);
  context.closePath();
  context.fillStyle = color;
  context.fill();
}
