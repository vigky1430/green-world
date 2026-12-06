"use client";

import { useEffect, type RefObject } from "react";

export function useDialogLightDismissFallback(
  dialogRef: RefObject<HTMLDialogElement | null>
) {
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutsideDialog = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;

    const handlePointerDown = (event: PointerEvent) => {
      pressedOutside =
        dialog.open && event.target === dialog && isOutsideDialog(event);
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (
        dialog.open &&
        pressedOutside &&
        event.target === dialog &&
        isOutsideDialog(event)
      ) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);

    return () => {
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, [dialogRef]);
}
