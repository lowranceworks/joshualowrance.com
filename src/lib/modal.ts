// Shared behavior for the site's native <dialog class="modal"> elements:
// opening as a modal, closing on a backdrop click, and returning focus to
// whatever opened it. Escape and the inert background come from showModal().
const openers = new WeakMap<HTMLDialogElement, HTMLElement | null>();

export function openModal(dialog: HTMLDialogElement, opener?: HTMLElement | null) {
  if (dialog.open) return;
  openers.set(dialog, opener ?? (document.activeElement as HTMLElement | null));
  dialog.showModal();
}

export function setupModal(dialog: HTMLDialogElement) {
  // A click whose target is the <dialog> itself landed on the backdrop: the
  // content fills the dialog box, so clicks inside hit a child instead.
  dialog.addEventListener("click", (e) => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!inside) dialog.close();
  });
  for (const button of dialog.querySelectorAll<HTMLElement>("[data-modal-close]")) {
    button.addEventListener("click", () => dialog.close());
  }
  dialog.addEventListener("close", () => {
    const opener = openers.get(dialog);
    openers.delete(dialog);
    if (opener?.isConnected) opener.focus();
  });
}
