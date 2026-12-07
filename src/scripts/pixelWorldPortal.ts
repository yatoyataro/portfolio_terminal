import { consoleStore } from "./consoleStore";

let supportsDisplayTransition: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = "none";
  supportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit(): boolean {
  return Boolean(window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay());
}

async function closeTopLayer(dialog: HTMLDialogElement): Promise<void> {
  if (!dialog.open) return;

  if (!supportsTopLayerExit()) {
    dialog.setAttribute("data-closing", "");
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((animation) => animation.finished)),
        new Promise((resolve) => setTimeout(resolve, 2000)),
      ]);
    }
    if (!dialog.hasAttribute("data-closing")) return;
    dialog.removeAttribute("data-closing");
  }

  if (dialog.open) {
    dialog.close();
  }
}

export function initPixelWorldPortal(): void {
  const triggers = document.querySelectorAll<HTMLButtonElement>("[data-pixelworld-trigger]");
  const dialog = document.getElementById("pixelworld-dialog");
  if (triggers.length === 0 || !(dialog instanceof HTMLDialogElement)) {
    return;
  }

  let launched = false;

  for (const trigger of triggers) {
    trigger.addEventListener("click", () => {
      if (dialog.open) return;
      launched = false;
      dialog.removeAttribute("data-closing");
      dialog.showModal();
      consoleStore.append("> WARP_REQUEST // TARGET: PIXELWORLD [EXTERNAL]", "warn");
    });
  }

  const closeBtn = dialog.querySelector("[data-dialog-close]");
  closeBtn?.addEventListener("click", () => {
    void closeTopLayer(dialog);
  });

  const form = dialog.querySelector("form[method='dialog']");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    void closeTopLayer(dialog);
  });

  const launchLink = dialog.querySelector("[data-dialog-launch]");
  launchLink?.addEventListener("click", () => {
    launched = true;
    consoleStore.append("> WARP_ENGAGED // NEW_TAB -> PIXELWORLD", "info");
    void closeTopLayer(dialog);
  });

  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    void closeTopLayer(dialog);
  });

  dialog.addEventListener("close", () => {
    dialog.returnValue = "";
    dialog.removeAttribute("data-closing");
    if (!launched) {
      consoleStore.append("> WARP_ABORTED // STAYING_IN_TERMINAL", "ok");
    }
    launched = false;
  });

  // Fallback light-dismiss for browsers without native closedby="any" support
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const isOutside = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    dialog.addEventListener("pointerdown", (event) => {
      pressedOutside = isOutside(event);
    });
    dialog.addEventListener("pointerup", (event) => {
      if (pressedOutside && isOutside(event)) {
        void closeTopLayer(dialog);
      }
      pressedOutside = false;
    });
  }
}
