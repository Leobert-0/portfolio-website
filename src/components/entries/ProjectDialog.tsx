import { X } from "lucide-react";
import { type ReactNode, type RefObject, useRef } from "react";

type Props = {
  ref: RefObject<HTMLDialogElement | null>;
  titleId: string;
  title: string;
  preview: ReactNode;
  children: ReactNode;
};

export function ProjectDialog({ ref, titleId, title, preview, children }: Props) {
  // A text selection that ends outside the panel must not close it.
  const pressedOutside = useRef(false);

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: Escape and the Close button cover the keyboard.
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onPointerDown={(event) => {
        pressedOutside.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (pressedOutside.current && event.target === event.currentTarget)
          event.currentTarget.close();
      }}
      className="project-dialog"
    >
      <div className="project-panel m-auto w-full max-w-[34rem] rounded-panel border border-edge bg-paper wrap-anywhere">
        <form method="dialog" className="sticky top-paragraph z-[1] flex h-0 justify-end px-3">
          <button
            type="submit"
            aria-label="Close project details"
            className="mt-3 grid size-11 shrink-0 cursor-pointer place-items-center rounded-action border border-edge bg-paper text-title transition-colors duration-(--motion-nav) hover:border-teal hover:text-teal"
          >
            <X aria-hidden="true" size={20} />
          </button>
        </form>
        {preview}
        <div className="p-6">
          <h2 id={titleId} className="pr-11 text-role text-title">
            {title}
          </h2>
          {children}
        </div>
      </div>
    </dialog>
  );
}
