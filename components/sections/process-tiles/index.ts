// Process bento tiles (user-supplied reference, docs/image.png). Each tile plays its little story once
// when it scrolls into view, then rests; the visitor drives it from there (click/tap/keys). Nothing loops
// on its own, hovering or focusing a tile hands control to the visitor, and with reduced motion nothing
// auto-plays at all. The state rules are in lib/tile-state.ts, the timers in the two hooks.
export { BuildTile } from "./BuildTile";
export { UpdatesTile } from "./UpdatesTile";
export { DeployTile } from "./DeployTile";
export { SeoTile } from "./SeoTile";
export { AppsTile } from "./AppsTile";
export { AiTile } from "./AiTile";
