function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export async function downloadChandniKeepsake() {
  if (typeof document === "undefined") return false;
  try {
    await document.fonts?.ready;
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext("2d");
    if (!ctx) return false;

    const background = ctx.createLinearGradient(0, 0, 1080, 1350);
    background.addColorStop(0, "#171327");
    background.addColorStop(0.55, "#242036");
    background.addColorStop(1, "#101525");
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, 1080, 1350);

    const glow = ctx.createRadialGradient(540, 330, 20, 540, 330, 360);
    glow.addColorStop(0, "rgba(241,218,160,.24)");
    glow.addColorStop(1, "rgba(241,218,160,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(150, 0, 780, 760);

    for (let i = 0; i < 90; i += 1) {
      const x = (i * 137.3 + 43) % 1020 + 30;
      const y = (i * 83.7 + 21) % 1110 + 30;
      const radius = i % 11 === 0 ? 2.3 : 1.1;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(244,224,176,${0.18 + (i % 5) * 0.1})`;
      ctx.fill();
    }

    const moon = ctx.createRadialGradient(485, 250, 20, 540, 325, 150);
    moon.addColorStop(0, "#fff4d2");
    moon.addColorStop(0.65, "#e2cfa2");
    moon.addColorStop(1, "#a18e70");
    ctx.beginPath();
    ctx.arc(540, 325, 140, 0, Math.PI * 2);
    ctx.fillStyle = moon;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(495, 290, 24, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(126,107,83,.13)";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(585, 375, 34, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "rgba(215,183,117,.45)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(42, 42, 996, 1266);
    ctx.strokeStyle = "rgba(215,183,117,.14)";
    ctx.strokeRect(56, 56, 968, 1238);

    ctx.textAlign = "center";
    ctx.fillStyle = "#d7b775";
    ctx.font = "600 20px Manrope, sans-serif";
    ctx.fillText("A  LITTLE  KEEPSAKE  FOR", 540, 110);

    ctx.fillStyle = "#f7f0e5";
    ctx.font = "500 96px 'Cormorant Garamond', Georgia, serif";
    ctx.fillText("Chandni Maurya", 540, 595);
    ctx.fillStyle = "#c8b7ca";
    ctx.font = "italic 38px 'Cormorant Garamond', Georgia, serif";
    ctx.fillText("my best friend, my favourite person", 540, 652);

    ctx.strokeStyle = "rgba(215,183,117,.5)";
    ctx.beginPath();
    ctx.moveTo(390, 705);
    ctx.lineTo(690, 705);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(540, 705, 5, 0, Math.PI * 2);
    ctx.fillStyle = "#c88996";
    ctx.fill();

    ctx.fillStyle = "#f1e7dc";
    ctx.font = "italic 48px 'Cormorant Garamond', Georgia, serif";
    const quote = "Some people feel like home. You feel like home with a whole sky full of stars.";
    const lines = wrapText(ctx, `“${quote}”`, 790);
    lines.forEach((line, index) => ctx.fillText(line, 540, 800 + index * 62));

    let wishes: string[] = [];
    try {
      const saved = JSON.parse(window.localStorage.getItem("chandni-moonlight-wishes-v1") || "[]");
      if (Array.isArray(saved)) wishes = saved.filter((wish) => typeof wish?.text === "string").map((wish) => wish.text);
    } catch {
      wishes = [];
    }

    if (wishes[0]) {
      ctx.fillStyle = "#d7b775";
      ctx.font = "600 17px Manrope, sans-serif";
      ctx.fillText("A WISH YOU SENT TO THE MOON", 540, 1000);
      ctx.fillStyle = "#cfc2d1";
      ctx.font = "italic 34px 'Cormorant Garamond', Georgia, serif";
      const wishLines = wrapText(ctx, `“${wishes[0]}”`, 760).slice(0, 2);
      wishLines.forEach((line, index) => ctx.fillText(line, 540, 1055 + index * 44));
    } else {
      ctx.fillStyle = "#cfc2d1";
      ctx.font = "italic 35px 'Cormorant Garamond', Georgia, serif";
      ctx.fillText("Always loved. Always celebrated. Always you.", 540, 1040);
    }

    ctx.fillStyle = "#d7b775";
    ctx.font = "500 22px Manrope, sans-serif";
    ctx.fillText("YOUR BEST FRIEND · TODAY, TOMORROW, ALWAYS", 540, 1215);
    ctx.fillStyle = "rgba(247,240,229,.4)";
    ctx.font = "400 17px Manrope, sans-serif";
    ctx.fillText("Made under the same moon, just for you.", 540, 1255);

    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png", 0.95));
    if (!blob) return false;
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "for-chandni-a-little-moonlight.png";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    return true;
  } catch {
    return false;
  }
}
