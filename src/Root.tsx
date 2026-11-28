import {AbsoluteFill, Composition} from "remotion";

const Main = () => <AbsoluteFill style={{backgroundColor: "black"}} />;

export const RemotionRoot = () => (
  <Composition
    id="Main"
    component={Main}
    width={1920}
    height={1080}
    fps={30}
    durationInFrames={150}
  />
);
