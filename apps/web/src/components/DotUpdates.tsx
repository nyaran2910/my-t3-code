import { Dialog, DialogDescription, DialogPopup, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";

/** This vendored source is updated only through my-t3-code commits. */
export function DotUpdateBadge() {
  return null;
}
export function DotUpdates({ onClose }: { onClose: () => void; refresh?: boolean }) {
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogPopup>
        <DialogTitle>ChatGPT Dot</DialogTitle>
        <DialogDescription>
          Integrated into this build. External updater disabled.
        </DialogDescription>
        <Button onClick={onClose}>Close</Button>
      </DialogPopup>
    </Dialog>
  );
}
