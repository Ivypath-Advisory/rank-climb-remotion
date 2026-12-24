import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";
import {HeroCard, PageChrome, RowContent, TableHeader} from "./components";
import {ROWS} from "./data";
import {loadFonts} from "./fonts";
import {CARD, PANEL, slotY, TABLE} from "./layout";
import {lerp} from "./lib/ease";
import {
  boardBlur,
  camera,
  chromeOpacity,
  EYE_DISTANCE,
  HEIGHT,
  heroDrift,
  heroLift,
  heroSlot,
  LANDING,
  pullBack,
  rowFocus,
  rowSlot,
  scoreBar,
  WIDTH,
} from "./timeline";

loadFonts();

export type RankClimbProps = {
  /** Let the highlighted card dip through the board as it lands, like the reference. */
  landingDip: boolean;
};

const Backdrop: React.FC = () => (
  <AbsoluteFill
    style={{
      background:
        "radial-gradient(circle at 50% 46%, #fdfbf8 0px, #f9f8f3 230px, #f5f4ee 400px, #f3f1ea 520px, #f0ede7 720px, #eae6e1 930px, #e2dcd8 1160px)",
    }}
  />
);

/** Screen-space vignette. It lights the backdrop and the board as one scene. */
const Vignette: React.FC<{strength: number}> = ({strength}) => (
  <AbsoluteFill
    style={{background: `radial-gradient(circle farthest-corner at 50% 48%, rgba(34, 28, 20, 0) 30%, rgba(34, 28, 20, ${strength}) 100%)`}}
  />
);

export const RankClimb: React.FC<RankClimbProps> = ({landingDip}) => {
  const frame = useCurrentFrame();
  const cam = camera(frame, TABLE.rowHeight);
  const pull = pullBack(frame);
  const blur = boardBlur(frame);
  const slot = heroSlot(frame);
  const lift = heroLift(frame, landingDip);
  const raised = Math.min(1, Math.max(0, lift / LANDING.lift));

  // perspective(d * z) + scale3d(z) equals a flat zoom of a fixed-distance camera.
  const boardTransform = [
    `perspective(${EYE_DISTANCE * cam.zoom}px)`,
    `scale3d(${cam.zoom}, ${cam.zoom}, ${cam.zoom})`,
    `translate3d(${cam.x}px, ${cam.y}px, 0px)`,
    `rotateX(${cam.rotateX}deg)`,
    `rotateY(${cam.rotateY}deg)`,
    `rotateZ(${cam.rotateZ}deg)`,
  ].join(" ");

  return (
    <AbsoluteFill style={{overflow: "hidden", backgroundColor: "#e9e3df"}}>
      <Backdrop />

      <AbsoluteFill style={{filter: blur > 0.05 ? `blur(${blur}px)` : undefined}}>
        <div
          style={{
            position: "absolute",
            left: (WIDTH - PANEL.width) / 2,
            top: (HEIGHT - PANEL.height) / 2,
            width: PANEL.width,
            height: PANEL.height,
            transformStyle: "preserve-3d",
            transform: boardTransform,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: CARD.x,
              top: CARD.y,
              width: CARD.width,
              height: CARD.height,
              transform: `translateZ(${CARD.z}px)`,
              background: "#fffdfc",
              boxShadow: "0 46px 76px -20px rgba(62, 52, 40, 0.27)",
            }}
          />

          <div style={{position: "absolute", inset: 0, opacity: chromeOpacity(frame)}}>
            <PageChrome />
          </div>
          <div style={{position: "absolute", inset: 0}}>
            <TableHeader />
          </div>

          {ROWS.map((row, index) => {
            const at = rowSlot(index, frame);
            const focus = rowFocus(at, frame);
            return (
              <div
                key={row.lab}
                style={{
                  position: "absolute",
                  left: TABLE.x,
                  top: 0,
                  width: TABLE.width,
                  height: TABLE.rowHeight + 1,
                  boxSizing: "border-box",
                  transform: `translate3d(0px, ${slotY(at)}px, 0px)`,
                  background: "#fffdfc",
                  border: "1px solid #e8e6e2",
                  filter: focus.blur > 0.05 ? `blur(${focus.blur}px)` : undefined,
                  opacity: focus.opacity,
                }}
              >
                <RowContent row={row} rank={Math.round(at) + 1} />
              </div>
            );
          })}

          <div
            style={{
              position: "absolute",
              left: TABLE.x + 1.4,
              top: 0,
              width: TABLE.width,
              height: TABLE.rowHeight + 1,
              boxSizing: "border-box",
              transform: `translate3d(0px, ${slotY(slot) + heroDrift(frame)}px, ${lift}px)`,
              borderRadius: 7,
              background: "linear-gradient(90deg, #f0fbf4 0%, #f3fcf7 14%, #f6fefa 36%, #f7fefa 100%)",
              boxShadow: [
                `0 ${lerp(21, 29, raised)}px 25px rgba(24, 38, 30, ${lerp(0.13, 0.175, raised)})`,
                `0 0 ${lerp(54, 27, raised)}px rgba(22, 163, 74, 0.28)`,
              ].join(", "),
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                boxSizing: "border-box",
                borderRadius: 7,
                border: "1px solid rgba(38, 70, 52, 0.13)",
                borderLeft: "1.5px solid #27a567",
                borderRight: "1.5px solid #27a567",
              }}
            />
            <div style={{position: "absolute", inset: 0, top: 1}}>
              <HeroCard rank={Math.round(slot) + 1} bar={scoreBar(frame)} />
            </div>
          </div>
        </div>
      </AbsoluteFill>

      <Vignette strength={lerp(0.42, 0.115, pull)} />
    </AbsoluteFill>
  );
};
