import React from "react";
import {Composition, Still} from "remotion";
import {PANEL} from "./layout";
import {PanelFlat} from "./PanelFlat";
import {RankClimb} from "./RankClimb";
import {DURATION, FPS, HEIGHT, WIDTH} from "./timeline";

export const Root: React.FC = () => (
  <>
    <Composition
      id="RankClimb"
      component={RankClimb}
      durationInFrames={DURATION}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
      defaultProps={{landingDip: true}}
    />
    <Still id="PanelFlat" component={PanelFlat} width={PANEL.width} height={PANEL.height} />
  </>
);
