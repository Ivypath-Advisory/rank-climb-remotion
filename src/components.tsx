import React from "react";
import {HERO, type LabRow} from "./data";
import {MONO, SANS, SERIF, SYMBOL} from "./fonts";
import {COL, HEADER, PANEL, TABLE} from "./layout";

const INK = "#1d1c1a";
const LINE = "#e8e6e2";

/** Single line of text, positioned by its vertical centre. */
export const T: React.FC<{
  x: number;
  y: number;
  size: number;
  align?: "left" | "center" | "right";
  font?: string;
  weight?: number;
  color?: string;
  wordSpacing?: number;
  children: React.ReactNode;
}> = ({x, y, size, align = "left", font = SANS, weight = 400, color = INK, wordSpacing, children}) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      fontFamily: font,
      fontSize: size,
      fontWeight: weight,
      lineHeight: 1,
      color,
      wordSpacing,
      whiteSpace: "pre",
      transform: `translate(${align === "center" ? "-50%" : align === "right" ? "-100%" : "0"}, -50%)`,
    }}
  >
    {children}
  </div>
);

const Box: React.FC<{x: number; y: number; w: number; h: number; style?: React.CSSProperties}> = ({x, y, w, h, style}) => (
  <div style={{position: "absolute", left: x, top: y, width: w, height: h, boxSizing: "border-box", ...style}} />
);

const InfoIcon: React.FC<{x: number; y: number; r: number; color?: string}> = ({x, y, r, color = INK}) => (
  <svg style={{position: "absolute", left: x - r - 1, top: y - r - 1, overflow: "visible"}} width={2 * r + 2} height={2 * r + 2} viewBox={`${-r - 1} ${-r - 1} ${2 * r + 2} ${2 * r + 2}`}>
    <circle r={r} fill="none" stroke={color} strokeWidth={r * 0.13} />
    <circle cy={-r * 0.5} r={r * 0.12} fill={color} />
    <path d={`M${-r * 0.2} ${-r * 0.16}H${r * 0.03}V${r * 0.52}M${-r * 0.22} ${r * 0.52}H${r * 0.26}`} fill="none" stroke={color} strokeWidth={r * 0.14} />
  </svg>
);

/** Thin sort arrow: double-headed by default, or pointing down only. */
const SortIcon: React.FC<{x: number; y: number; down?: boolean}> = ({x, y, down = false}) => (
  <svg style={{position: "absolute", left: x - 5, top: y - 8}} width={10} height={16} viewBox="-5 -8 10 16">
    <path
      d={`M0 -6.6V6.6M-2.7 3.9L0 6.8L2.7 3.9${down ? "" : "M-2.7 -3.9L0 -6.8L2.7 -3.9"}`}
      fill="none"
      stroke={INK}
      strokeWidth={1.15}
    />
  </svg>
);

const SpreadArrow: React.FC = () => (
  <svg style={{display: "inline-block", verticalAlign: "-1px", margin: "0 5px"}} width={14} height={10} viewBox="-7 -5 14 10">
    <path d="M-6 0H6M-3.4 -2.7L-6.2 0L-3.4 2.7M3.4 -2.7L6.2 0L3.4 2.7" fill="none" stroke="#33322f" strokeWidth={1.15} />
  </svg>
);

const Chevron: React.FC = () => (
  <svg style={{display: "inline-block", verticalAlign: "-3px"}} width={8} height={8} viewBox="-4 -4 8 8">
    <path d="M-2.9 -1.6L0 1.7L2.9 -1.6" fill="none" stroke={INK} strokeWidth={1.2} />
  </svg>
);

const SearchIcon: React.FC<{x: number; y: number}> = ({x, y}) => (
  <svg style={{position: "absolute", left: x - 4, top: y - 4}} width={8} height={8} viewBox="-4 -4 8 8">
    <circle cx={0.8} cy={-0.8} r={2.2} fill="none" stroke={INK} strokeWidth={0.9} />
    <path d="M-0.8 0.8L-3 3" stroke={INK} strokeWidth={1.1} />
  </svg>
);

const TrophyIcon: React.FC<{x: number; y: number}> = ({x, y}) => (
  <svg style={{position: "absolute", left: x - 8, top: y - 8}} width={16} height={16} viewBox="0 0 16 16">
    <path d="M3.6 2.6H1.3c0 3 1.2 4.7 3.5 5M12.4 2.6h2.3c0 3-1.2 4.7-3.5 5" fill="none" stroke="#c98a1b" strokeWidth={1.2} />
    <path d="M3.5 1h9v4.2c0 3-1.8 5-4.5 5s-4.5-2-4.5-5z" fill="#eab02e" />
    <path d="M7.1 10h1.8v2.4H7.1z" fill="#c98a1b" />
    <path d="M4.6 12.2h6.8V15H4.6z" fill="#7a4a1d" />
  </svg>
);

/** Navigation bar, title block and filter bar. */
export const PageChrome: React.FC = () => {
  const pill = "#ebe6e1";
  const meta = {size: 12.1, color: "#55534f"};
  return (
    <>
      <T x={6} y={18.8} size={18} font={SYMBOL}>⌘</T>
      <T x={36.4} y={17.7} size={13.45}>Overview</T>
      <Box x={408} y={1} w={79} h={37.5} style={{background: pill, borderRadius: 5}} />
      {([[333.5, "Agent"], [428.7, "Chat"], [512.7, "Code"], [589.8, "Image"], [671.1, "Video"]] as const).map(([x, label]) => (
        <T key={label} x={x} y={label === "Agent" ? 17.7 : 18.4} size={13.45}>
          {label}
          {label === "Agent" ? null : <Chevron />}
        </T>
      ))}
      <Box x={971} y={0.5} w={103.5} h={38} style={{background: "#1b1a18", borderRadius: 5}} />
      <T x={1022} y={17.6} size={13.45} align="center" color="#ffffff">Start Voting</T>
      <Box x={0} y={46} w={PANEL.width} h={1} style={{background: LINE}} />

      <T x={9.3} y={94.5} size={27.2} font={SERIF}>Text Arena</T>
      <Box x={154.5} y={75.5} w={92.5} h={35.5} style={{background: pill, borderRadius: 5}} />
      <TrophyIcon x={177.5} y={93} />
      <T x={190.2} y={92.9} size={13.1}>Overall</T>
      <T x={9.6} y={129.2} size={13.55} color="#3a3936">
        View overall rankings across various AI models in text-to-text tasks across math, coding, creative writing, and other open-ended domains.
      </T>
      <T x={8} y={163.5} size={8.5} font={SYMBOL} color={meta.color}>◴</T>
      <T x={23} y={163.5} {...meta} wordSpacing={4.8}>Aug 1, 2026</T>
      <T x={116.5} y={163.5} size={8.5} font={SYMBOL} color={meta.color}>☑</T>
      <T x={133} y={163.5} {...meta} wordSpacing={4.8}>7,571,037 votes</T>
      <T x={243} y={163.5} size={8.5} font={SYMBOL} color={meta.color}>♙</T>
      <T x={258} y={163.5} {...meta} wordSpacing={4.8}>27 labs</T>
      <T x={313.5} y={163.5} size={9} font={SYMBOL} color={meta.color}>ϟ</T>
      <T x={328} y={163.5} {...meta} wordSpacing={4.8}>1 AutoEval</T>

      <Box x={PANEL.padX} y={228} w={1066} h={1} style={{background: LINE}} />
      <T x={21} y={256.8} size={17} font={SYMBOL}>⌘</T>
      <T x={49.6} y={256.4} size={12.7}>Show Filters</T>
      <T x={895.1} y={256.6} size={12.7}>Models</T>
      <Box x={949.6} y={242} w={58} h={29.5} style={{background: pill, borderRadius: 5}} />
      <T x={978.6} y={256.5} size={12.7} align="center">Labs</T>
      <Box x={1023.8} y={249} w={1.4} h={15.5} style={{background: INK}} />
      <SearchIcon x={1045.7} y={257} />
      <T x={1061.6} y={257.4} size={10.5} font={SYMBOL}>▥</T>
    </>
  );
};

/** Column titles. They stay sharp for the whole clip. */
export const TableHeader: React.FC = () => {
  const y = HEADER.y + 32.6;
  return (
    <>
      <Box x={TABLE.x} y={HEADER.y} w={TABLE.width} h={HEADER.height} style={{border: `1px solid ${LINE}`, borderRadius: "10px 10px 0 0"}} />
      <Box x={TABLE.x + TABLE.rankWidth} y={HEADER.y} w={1} h={HEADER.height} style={{background: LINE}} />
      <T x={43.7} y={y} size={15.1} weight={700}>Lab Rank</T>
      <SortIcon x={129.1} y={y + 0.7} />
      <T x={192.6} y={y} size={15.1} weight={700}>Lab</T>
      <SortIcon x={236.9} y={y + 0.7} />
      <T x={560.1} y={y} size={15.1} weight={700}>Model Score</T>
      <InfoIcon x={672.4} y={y} r={7.2} />
      <SortIcon x={687.8} y={y + 0.7} down />
      <T x={796.7} y={y} size={15.1} weight={700}>Model Rank</T>
      <SortIcon x={899.5} y={y + 0.7} />
      <T x={935.1} y={y} size={15.1} weight={700}>Rank Spread</T>
      <InfoIcon x={1050.1} y={y} r={7.2} />
    </>
  );
};

export const RowContent: React.FC<{row: LabRow; rank: number; hero?: boolean}> = ({row, rank, hero = false}) => {
  const mid = 36.5;
  return (
    <>
      <Box x={TABLE.rankWidth} y={0} w={1} h={TABLE.rowHeight} style={{background: LINE}} />
      <T x={COL.rank - TABLE.x} y={mid} size={18.4} weight={700} align="center" color="#33322f">{rank}</T>
      <T
        x={COL.glyph - TABLE.x}
        y={mid - 0.8}
        size={row.glyphSize}
        align="center"
        weight={row.glyphFont === "symbol" ? 400 : 700}
        font={row.glyphFont === "symbol" ? SYMBOL : SANS}
        color={row.glyphColor}
      >
        {row.glyph}
      </T>
      <T x={COL.lab - TABLE.x} y={mid - 9.7} size={hero ? 19 : 17.7} font={MONO}>{row.lab}</T>
      <T x={COL.lab - TABLE.x} y={mid + 12.2} size={13.7} color="#4a4946">{row.model}</T>
      <T x={COL.score - TABLE.x} y={mid - 0.3} size={hero ? 18.8 : 17.1} weight={hero ? 700 : 400}>{row.score}</T>
      <T x={COL.score - TABLE.x + (hero ? 51 : 47.4)} y={mid + 1.3} size={12.9} color="#6d6b67">±{row.margin}</T>
      {hero ? <InfoIcon x={COL.score - TABLE.x + 86} y={mid + 2.5} r={5.4} color="#6d6b67" /> : null}
      <T x={COL.modelRank - TABLE.x} y={mid} size={18.2} align="center" color="#33322f">{row.modelRank}</T>
      <T x={COL.spread - TABLE.x} y={mid} size={16.6} align="center" color="#33322f">
        {row.spread[0]}
        <SpreadArrow />
        {row.spread[1]}
      </T>
    </>
  );
};

export const HERO_BAR = {x: COL.score - TABLE.x + 7.5, y: 52, width: 190, height: 5.4};

export const HeroCard: React.FC<{rank: number; bar: number}> = ({rank, bar}) => (
  <>
    <RowContent row={HERO} rank={rank} hero />
    <div
      style={{
        position: "absolute",
        left: HERO_BAR.x,
        top: HERO_BAR.y,
        width: HERO_BAR.width * bar,
        height: HERO_BAR.height,
        borderRadius: HERO_BAR.height / 2,
        background: "linear-gradient(90deg, #22bf68, #7fe697)",
        boxShadow: "0 0 6px rgba(74, 222, 128, 0.45)",
      }}
    />
  </>
);
