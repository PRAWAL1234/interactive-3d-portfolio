// Component created by Dominik Koch
// https://x.com/dominikkoch

import OrbitImages from "./OrbitImages";

const images = [
  "https://picsum.photos/300/300?grayscale&random=1",
  "https://picsum.photos/300/300?grayscale&random=2",
  "https://picsum.photos/300/300?grayscale&random=3",
  "https://picsum.photos/300/300?grayscale&random=4",
  "https://picsum.photos/300/300?grayscale&random=5",
  "https://picsum.photos/300/300?grayscale&random=6",
];

<OrbitImages
  images={images}
  shape="ellipse"
  radiusX={340}
  radiusY={80}
  rotation={-8}
  duration={30}
  itemSize={90}
  depth={0.6}
  showPath
  centerContent={<h2>Moments</h2>}
  radius={160}
  itemRadius={14}
  shadow={0.3}
  hoverScale={1.08}
  hoverSpeed={0.3}
  pathDash={0}
  direction="normal"
  easing="linear"
  fill
  alignToPath={false}
  draggable
  clickToFront
  paused={false}
  intro
/>;
