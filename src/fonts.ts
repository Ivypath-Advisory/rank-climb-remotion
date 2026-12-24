import {continueRender, delayRender, staticFile} from "remotion";

export const SANS = "ClimbSans, Arial, Helvetica, sans-serif";
export const MONO = "ClimbMono, Menlo, monospace";
export const SERIF = "ClimbSerif, Georgia, serif";
export const SYMBOL = "ClimbSymbol, 'DejaVu Sans', sans-serif";

const FACES: [string, string, string][] = [
  ["ClimbSans", "LiberationSans-Regular.ttf", "400"],
  ["ClimbSans", "LiberationSans-Bold.ttf", "700"],
  ["ClimbMono", "DejaVuSansMono.ttf", "400"],
  ["ClimbSerif", "Gelasio.ttf", "400 700"],
  ["ClimbSymbol", "DejaVuSans.ttf", "400"],
];

let started = false;

export const loadFonts = () => {
  if (started || typeof document === "undefined") {
    return;
  }
  started = true;
  const handle = delayRender("Loading bundled fonts");
  Promise.all(
    FACES.map(async ([family, file, weight]) => {
      const face = new FontFace(family, `url(${staticFile(`fonts/${file}`)})`, {weight});
      (document.fonts as unknown as Set<FontFace>).add(await face.load());
    }),
  ).then(() => continueRender(handle));
};
