import React, { useState } from "react";
import { Platform } from "react-native";
import { useI18n } from "../lib/i18n";
import { Button } from "../ui/components";

type ShareResultButtonProps = {
  /** Name of the game, e.g. "Quiz 2026". */
  game: string;
  /** Players or teams with their points; the picture shows the best six. Leave out for games without points. */
  scores?: { name: string; score: number }[];
  /** Shown instead of "Winner: …" worked out from the scores. */
  headline?: string;
  accent: string;
};

const W = 1080;
const H = 1350;

/** Shortens a text with "…" until it fits the width. */
function fit(ctx: CanvasRenderingContext2D, text: string, width: number) {
  if (ctx.measureText(text).width <= width) return text;
  let cut = text;
  while (cut.length > 1 && ctx.measureText(`${cut}…`).width > width) cut = cut.slice(0, -1);
  return `${cut}…`;
}

function wrap(ctx: CanvasRenderingContext2D, text: string, width: number, maxLines: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    const trial = line ? `${line} ${word}` : word;
    if (ctx.measureText(trial).width <= width || !line) line = trial;
    else {
      lines.push(line);
      line = word;
    }
  }
  lines.push(line);
  const shown = lines.slice(0, maxLines);
  if (lines.length > maxLines) shown[maxLines - 1] = fit(ctx, `${shown[maxLines - 1]}…`, width);
  return shown.map((entry) => fit(ctx, entry, width));
}

function rounded(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** Draws the result card: game, winner, the scoreboard and the address of the site. */
function drawResult(game: string, headline: string, scores: { name: string; score: number }[], accent: string, footer: string) {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const font = (weight: number, size: number) => `${weight} ${size}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;

  ctx.fillStyle = "#070B14";
  ctx.fillRect(0, 0, W, H);
  const glow = ctx.createRadialGradient(W / 2, 260, 0, W / 2, 260, 900);
  glow.addColorStop(0, `${accent}55`);
  glow.addColorStop(1, `${accent}00`);
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  ctx.textAlign = "center";
  ctx.fillStyle = "#94A3B8";
  ctx.font = font(800, 40);
  ctx.fillText("PICKLO", W / 2, 110);
  ctx.fillStyle = "#F8FAFC";
  ctx.font = font(900, 92);
  ctx.fillText(fit(ctx, game, W - 160), W / 2, 220);

  ctx.font = font(400, 150);
  ctx.fillText("🏆", W / 2, 410);
  ctx.fillStyle = accent;
  ctx.font = font(900, 68);
  let y = 520;
  for (const line of wrap(ctx, headline, W - 160, 2)) {
    ctx.fillText(line, W / 2, y);
    y += 84;
  }

  const ranked = scores.slice().sort((a, b) => b.score - a.score).slice(0, 6);
  y += 30;
  ranked.forEach((entry) => {
    const place = ranked.findIndex((other) => other.score === entry.score) + 1;
    const first = place === 1;
    rounded(ctx, 90, y, W - 180, 92, 24);
    ctx.fillStyle = first ? `${accent}2E` : "#0F172A";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = first ? accent : "#1E293B";
    ctx.stroke();
    ctx.textAlign = "left";
    ctx.fillStyle = first ? accent : "#94A3B8";
    ctx.font = font(900, 40);
    ctx.fillText(`#${place}`, 124, y + 60);
    ctx.fillStyle = "#F8FAFC";
    ctx.font = font(800, 42);
    ctx.fillText(fit(ctx, entry.name, W - 180 - 300), 230, y + 61);
    ctx.textAlign = "right";
    ctx.fillStyle = accent;
    ctx.font = font(900, 46);
    ctx.fillText(String(entry.score), W - 124, y + 62);
    y += 108;
  });

  ctx.textAlign = "center";
  ctx.fillStyle = "#CBD5E1";
  ctx.font = font(700, 40);
  ctx.fillText(footer, W / 2, H - 80);
  return canvas;
}

/**
 * "Share the result": makes a picture of the final score and opens the phone's share sheet with
 * it (or downloads it where sharing pictures is not supported). Web only.
 */
export function ShareResultButton({ game, scores = [], headline, accent }: ShareResultButtonProps) {
  const { language } = useI18n();
  const sv = language === "sv";
  const [busy, setBusy] = useState(false);
  if (Platform.OS !== "web") return null;

  const share = async () => {
    setBusy(true);
    try {
      const top = Math.max(...scores.map((entry) => entry.score), 0);
      const winners = scores.filter((entry) => entry.score === top).map((entry) => entry.name);
      const title = headline ?? (winners.length ? `${sv ? "Vinnare" : "Winner"}: ${winners.join(", ")}` : sv ? "Spelet är slut" : "Game over");
      const canvas = drawResult(game, title, scores, accent, sv ? "Spela gratis på picklo.app" : "Play free at picklo.app");
      const blob = canvas ? await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png")) : null;
      if (!blob) return;
      const file = new File([blob], "picklo-resultat.png", { type: "image/png" });
      const text = sv ? `${game} på Picklo. ${title}` : `${game} on Picklo. ${title}`;
      if (typeof navigator !== "undefined" && navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], text });
        return;
      }
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = file.name;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href), 5000);
    } catch {
      // Closing the share sheet is not an error worth showing.
    } finally {
      setBusy(false);
    }
  };

  return <Button label={sv ? "Dela resultatet" : "Share the result"} icon="share-social-outline" variant="secondary" size="md" accent={accent} loading={busy} onPress={share} />;
}
