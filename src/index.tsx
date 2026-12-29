import React from "react";
import {Composition, registerRoot} from "remotion";
import {Main} from "./Main";
import {DURATION, FPS} from "./timing";
const Root: React.FC = () => <Composition id="Main" component={Main} durationInFrames={DURATION} fps={FPS} width={1080} height={1920} />;
registerRoot(Root);
