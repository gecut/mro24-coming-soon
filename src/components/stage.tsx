import type { ReactNode } from "react";

/**
 * The ring, in the same place in every state. It is kept smaller than the
 * text around it, so the text has room. In one column it takes the height
 * that the rest of the page leaves, up to 16rem. In two columns it sits in
 * the middle of its column, which is as wide as the other.
 */
export function RingStage({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-full w-full items-center justify-center [container-type:size] wide:aspect-square wide:h-auto wide:w-[min(100%,52svh,24rem)] squat:w-[52svh] wide:self-center wide:justify-self-center wide:[grid-area:timer]">
      <div className="@container relative size-[min(100cqw,100cqh)]">
        {children}
      </div>
    </div>
  );
}

export function Headline({ children }: { children: ReactNode }) {
  return (
    <h1 className="enter-2 text-balance font-extrabold text-[clamp(1.25rem,min(6.4vw,4svh),1.75rem)] roomy:text-[2.125rem] leading-[1.35] lg:text-[2.25rem] lg:leading-[1.4]">
      {children}
    </h1>
  );
}
