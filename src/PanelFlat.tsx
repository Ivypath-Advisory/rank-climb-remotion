import React from "react";
import {AbsoluteFill} from "remotion";
import {HeroCard, PageChrome, RowContent, TableHeader} from "./components";
import {ROWS} from "./data";
import {loadFonts} from "./fonts";
import {slotY, TABLE} from "./layout";

loadFonts();

/** The finished board without camera, light or blur. Useful for checking layout. */
export const PanelFlat: React.FC = () => (
  <AbsoluteFill style={{background: "#fdfcfb"}}>
    <PageChrome />
    <TableHeader />
    {ROWS.map((row, i) => {
      const slot = i === 0 ? 0 : i + 1;
      return (
        <div key={row.lab} style={{position: "absolute", left: TABLE.x, top: slotY(slot), width: TABLE.width, height: TABLE.rowHeight, boxSizing: "border-box", border: "1px solid #e8e6e2", borderBottomWidth: 0}}>
          <RowContent row={row} rank={slot + 1} />
        </div>
      );
    })}
    <div style={{position: "absolute", left: TABLE.x, top: slotY(1), width: TABLE.width, height: TABLE.rowHeight, background: "#f3fdf7"}}>
      <HeroCard rank={2} bar={1} />
    </div>
  </AbsoluteFill>
);
