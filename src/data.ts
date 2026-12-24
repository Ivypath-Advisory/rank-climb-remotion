/**
 * Leaderboard content. The numbers are demo copy transcribed from the reference
 * clip so that the motion reads the same; they are not real benchmark results.
 */
export type LabRow = {
  lab: string;
  model: string;
  score: number;
  margin: number;
  modelRank: number;
  spread: [number, number];
  /** Plain Unicode glyph used as a neutral row marker (not a brand logo). */
  glyph: string;
  glyphColor: string;
  glyphSize: number;
  glyphFont?: "sans" | "symbol";
};

export const HERO: LabRow = {
  lab: "Alibaba",
  model: "qwen3.8-max",
  score: 1496,
  margin: 10,
  modelRank: 5,
  spread: [1, 17],
  glyph: "✣",
  glyphColor: "#1f45ee",
  glyphSize: 17,
  glyphFont: "symbol",
};

/** Everyone else, top to bottom, before the hero starts climbing. */
export const ROWS: LabRow[] = [
  {lab: "Anthropic", model: "claude-fable-5", score: 1509, margin: 6, modelRank: 1, spread: [1, 4], glyph: "AI", glyphColor: "#141414", glyphSize: 9.6},
  {lab: "Meta", model: "muse-spark-1.1", score: 1490, margin: 6, modelRank: 9, spread: [4, 18], glyph: "∞", glyphColor: "#1f6fe5", glyphSize: 13, glyphFont: "symbol"},
  {lab: "Google", model: "gemini-3-pro", score: 1486, margin: 4, modelRank: 11, spread: [5, 19], glyph: "G", glyphColor: "#2f6fe0", glyphSize: 17},
  {lab: "Moonshot", model: "kimi-k3-max", score: 1485, margin: 10, modelRank: 13, spread: [4, 31], glyph: "K", glyphColor: "#141414", glyphSize: 17},
  {lab: "OpenAI", model: "gpt-5.6-sol-xhigh", score: 1483, margin: 6, modelRank: 15, spread: [5, 29], glyph: "◎", glyphColor: "#141414", glyphSize: 17, glyphFont: "symbol"},
  {lab: "SpaceXAI", model: "grok-4.20-beta1", score: 1474, margin: 5, modelRank: 25, spread: [13, 40], glyph: "⌁", glyphColor: "#141414", glyphSize: 17, glyphFont: "symbol"},
  {lab: "Z.ai", model: "glm-5.2-max", score: 1469, margin: 5, modelRank: 33, spread: [18, 47], glyph: "Z", glyphColor: "#141414", glyphSize: 17},
  {lab: "Baidu", model: "ernie-5.1", score: 1468, margin: 5, modelRank: 38, spread: [19, 48], glyph: "◇", glyphColor: "#3f86e8", glyphSize: 15, glyphFont: "symbol"},
  {lab: "Xiaomi", model: "mimo-v2.5-pro", score: 1466, margin: 4, modelRank: 40, spread: [21, 51], glyph: "mi", glyphColor: "#141414", glyphSize: 9.6},
  {lab: "DeepSeek", model: "deepseek-v4-pro", score: 1458, margin: 4, modelRank: 49, spread: [39, 60], glyph: "◒", glyphColor: "#4a62ea", glyphSize: 18, glyphFont: "symbol"},
];
