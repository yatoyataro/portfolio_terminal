import { initAmbientBackdrop } from "./ambientBackdrop";
import { initClock } from "./clock";
import { initCpuFluctuation } from "./cpuFluctuation";
import { initScrollSpy } from "./scrollSpy";
import { initSkillReveal } from "./skillReveal";

const cleanups = [
  initAmbientBackdrop(),
  initScrollSpy(),
  initCpuFluctuation(),
  initClock(),
  initSkillReveal(),
];

window.addEventListener(
  "pagehide",
  () => {
    for (const cleanup of cleanups) cleanup();
  },
  { once: true }
);
