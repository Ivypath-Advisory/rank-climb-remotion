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

/**
 * One sheet of the board, projected on its own. Sheets are stacked in DOM order
 * instead of a shared `preserve-3d` context, because the browser's depth sorting
 * is unreliable for nearly coplanar sheets and can drop one for a single frame.
 */
const Layer: React.FC<{
  camera: string;
  y?: number;
  z?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({camera: view, y = 0, z = 0, style, children}) => (
  <div
    style={{
      position: "absolute",
      left: (WIDTH - PANEL.width) / 2,
      top: (HEIGHT - PANEL.height) / 2,
      width: PANEL.width,
      height: PANEL.height,
      transform: `${view} translate3d(0px, ${y}px, ${z}px)`,
      ...style,
    }}
  >
    {children}
  </div>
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

  const hero = (
    <Layer camera={boardTransform} y={slotY(slot) + heroDrift(frame)} z={lift}>
      <div
        style={{
          position: "absolute",
          left: TABLE.x + 1.4,
          top: 0,
          width: TABLE.width,
          height: TABLE.rowHeight + 1,
          boxSizing: "border-box",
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
    </Layer>
  );

  return (
    <AbsoluteFill style={{overflow: "hidden", backgroundColor: "#e9e3df"}}>
      <Backdrop />

      <AbsoluteFill style={{filter: blur > 0.05 ? `blur(${blur}px)` : undefined}}>
        <Layer camera={boardTransform} z={CARD.z}>
          <div
            style={{
              position: "absolute",
              left: CARD.x,
              top: CARD.y,
              width: CARD.width,
              height: CARD.height,
              background: "#fffdfc",
              boxShadow: "0 46px 76px -20px rgba(62, 52, 40, 0.27)",
            }}
          />
        </Layer>

        <Layer camera={boardTransform} style={{opacity: chromeOpacity(frame)}}>
          <PageChrome />
        </Layer>
        <Layer camera={boardTransform}>
          <TableHeader />
        </Layer>

        {lift > CARD.z && lift <= 0 ? hero : null}

        {ROWS.map((row, index) => {
          const at = rowSlot(index, frame);
          const focus = rowFocus(at, frame);
          return (
            <Layer
              key={row.lab}
              camera={boardTransform}
              y={slotY(at)}
              style={{
                filter: focus.blur > 0.05 ? `blur(${focus.blur}px)` : undefined,
                opacity: focus.opacity,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: TABLE.x,
                  top: 0,
                  width: TABLE.width,
                  height: TABLE.rowHeight + 1,
                  boxSizing: "border-box",
                  background: "#fffdfc",
                  border: "1px solid #e8e6e2",
                }}
              >
                <RowContent row={row} rank={Math.round(at) + 1} />
              </div>
            </Layer>
          );
        })}

        {lift > 0 ? hero : null}
      </AbsoluteFill>

      <Vignette strength={lerp(0.42, 0.115, pull)} />
    </AbsoluteFill>
  );
};
