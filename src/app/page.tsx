import type { Metadata } from "next";
import Image from "next/image";
import logo from "@/assets/logo.jpg";
import { Countdown } from "@/components/countdown";
import { ORing } from "@/components/o-ring";
import { Headline, RingStage } from "@/components/stage";
import { SubscribeForm } from "@/components/subscribe-form";
import { Button } from "@/components/ui/button";
import { getEnv } from "@/lib/env";
import { formatLaunchDate } from "@/lib/launch-date";

// Rendered per request: env decides the state and the date without a rebuild.
export const dynamic = "force-dynamic";

const TITLE = "خرید اینترنتی از مستر اُ";
const LIVE_HEADLINE = "سایت مستر اُ آماده است";

export function generateMetadata(): Metadata {
  const env = getEnv();
  const { date } = formatLaunchDate(env.LAUNCH_AT);
  const description = env.SITE_LIVE
    ? LIVE_HEADLINE
    : `از ${date} می‌تونی از سایت مستر اُ خرید کنی. شماره‌ات رو بنویس تا با پیامک خبرت کنیم.`;
  const image = { url: "/og.png", width: 1200, height: 630, alt: TITLE };

  return {
    metadataBase: new URL(env.SITE_URL),
    title: TITLE,
    description,
    alternates: { canonical: "/" },
    openGraph: {
      title: TITLE,
      description,
      url: "/",
      siteName: "مستر اُ",
      locale: "fa_IR",
      type: "website",
      images: [image],
    },
    twitter: { card: "summary_large_image", images: [image] },
  };
}

export default function Page() {
  const env = getEnv();
  const { date, time } = formatLaunchDate(env.LAUNCH_AT);
  const line =
    "enter-3 mt-1 text-[clamp(0.875rem,4.6vw,1.125rem)] squat:text-sm lg:text-xl";
  // One column: the page is exactly as tall as the screen and never scrolls.
  // The ring has the only row that gives way, so it shrinks on a short screen.
  // Two columns of one width: the spare rows above and below centre the copy
  // on the ring.
  const rows = env.SITE_LIVE
    ? "wide:grid-rows-[1fr_auto_auto_1fr] wide:[grid-template-areas:'._timer'_'logo_timer'_'copy_timer'_'._timer']"
    : "wide:grid-rows-[1fr_auto_auto_auto_1fr] wide:[grid-template-areas:'._timer'_'logo_timer'_'copy_timer'_'form_timer'_'._timer']";

  return (
    <main
      className={`page-shell mx-auto grid h-svh w-full max-w-6xl grid-cols-[minmax(0,28rem)] grid-rows-[auto_minmax(0,var(--column))] content-center justify-center justify-items-center gap-y-[clamp(1rem,3.5svh,2rem)] text-center wide:h-auto wide:min-h-svh wide:grid-cols-[repeat(2,minmax(0,30rem))] wide:justify-items-start wide:gap-x-[clamp(2rem,8vw,6rem)] wide:gap-y-[clamp(0.75rem,3svh,1.5rem)] wide:text-start squat:grid-cols-[minmax(0,1fr)_auto] squat:gap-y-2 ${rows}`}
    >
      {/* A bar as wide as the field: the logo at the start, the name at the end. */}
      <header className="enter-0 flex w-full items-center justify-center gap-3 rounded-field wide:justify-between bg-surface-soft p-2 pe-4 squat:p-1.5 squat:pe-3 roomy:p-3 roomy:pe-5 lg:p-3 lg:pe-5 wide:[grid-area:logo]">
        <Image
          src={logo}
          alt="مستر اُ"
          unoptimized
          loading="eager"
          className="size-12 rounded-full squat:size-10 roomy:size-16 lg:size-16"
        />
        {/* The brand name as the shop writes it; the logo already names it. */}
        <p
          lang="en"
          dir="ltr"
          aria-hidden="true"
          className="flex flex-col text-start leading-none"
        >
          <span className="font-extrabold text-2xl text-brand roomy:text-[2rem] lg:text-[2rem]">
            Mr.O
          </span>
          <span className="-mt-0.5 font-medium text-muted-foreground text-xs tracking-wide roomy:text-base lg:text-base">
            Hyper Market
          </span>
        </p>
      </header>

      {env.SITE_LIVE ? (
        <>
          <RingStage>
            <ORing />
            <div className="enter-1 absolute inset-0 flex items-center justify-center">
              <Button
                asChild
                className="h-[clamp(3.5rem,13cqw,4.25rem)] rounded-field px-[clamp(1.75rem,7cqw,2.5rem)] font-bold text-[clamp(1.125rem,4.2cqw,1.375rem)] hover:bg-brand-strong focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:ring-0"
              >
                <a href={env.SHOP_URL}>ورود به سایت</a>
              </Button>
            </div>
          </RingStage>
          <div className="w-full wide:[grid-area:copy]">
            <Headline>{LIVE_HEADLINE}</Headline>
          </div>
        </>
      ) : (
        <>
          <Countdown
            serverNow={Date.now()}
            start={env.COUNTDOWN_START}
            target={env.LAUNCH_AT}
            description={
              <p className={line}>
                <span className="whitespace-nowrap">از {date}،</span>{" "}
                <span className="whitespace-nowrap">
                  ساعت {time} شروع می‌کنیم
                </span>
              </p>
            }
            timeUp={
              <p className={line}>سایت هنوز آماده نیست. یه کم دیگه صبر کن.</p>
            }
          />
          <SubscribeForm />
        </>
      )}
    </main>
  );
}
