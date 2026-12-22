# سند سیستم طراحی پروژه «مستر اُ» (`design.md`)

این سند، مرجع کامل و دقیق مشخصات بصری، رنگ‌ها، لوگو، تایپوگرافی، فاصله‌گذاری، کامپوننت‌ها، انیمیشن‌ها و دارایی‌های رسانه‌ای فروشگاه اینترنتی **«مستر اُ» (Mr.O Hypermarket)** بر اساس پیاده‌سازی واقعی کدبیس است.

---

## ۱. هویت برند (Brand Identity)

| ویژگی | مقدار |
| :--- | :--- |
| **نام فارسی برند** | مستر اُ / سوپرمارکت مستر اُ |
| **نام انگلیسی / تایپوگرافی موبایل** | `Mr.O` + `HYPERMARKET` |
| **عنوان سایت (`metadata.title`)** | `مستر اُ \| فروشگاه اینترنتی سوپرمارکتی` |
| **توضیحات (`metadata.description`)** | فروشگاه اینترنتی سوپرمارکتی مستر اُ — خرید آنلاین میوه، لبنیات، پروتئین و مایحتاج روزانه |
| **مدل کسب‌وکار** | فروشگاه اینترنتی تک‌فروشنده (Single-vendor Online Supermarket) |
| **زبان و جهت** | فارسی (`lang="fa"`)، راست‌به‌چپ (`dir="rtl"`)، لوکال `fa-IR` |
| **تم بصری** | فقط حالت روشن (`color-scheme: light` / `data-theme="light"`) |
| **فلسفه طراحی** | **Strictly Flat UI** — بدون حاشیه (border)، بدون سایه روی سطوح و جداول؛ تفکیک بصری با کنتراست رنگی خالص |
| **نشانی و ایمیل** | تهران، سعادت‌آباد، بلوار دریا، پلاک ۲۴ — `support@mr-o.ir` |

> [!NOTE]
> در کدبیس فعلی شماره تماس در فوتر ([Footer.tsx](file:///Users/dayanland.com/workspace/mrO/src/components/layout/Footer.tsx)) به صورت `38489999` / `09152058999` و در صفحه تماس با ما ([contact/page.tsx](file:///Users/dayanland.com/workspace/mrO/src/app/%28store%29/contact/page.tsx)) به صورت `۰۲۱-۴۴۲۲۰۰۱۰` ثبت شده است که بهتر است پیش از انتشار نهایی یکسان‌سازی شود.

---

## ۲. لوگو و آیکون‌های برنامه (Logo & App Icons)

### فایل‌های دارایی لوگو

| کاربرد | مسیر فایل | فرمت و ابعاد |
| :--- | :--- | :--- |
| **لوگوی اصلی برند** | [`public/images/mro-logo.png`](file:///Users/dayanland.com/workspace/mrO/public/images/mro-logo.png) | `PNG` — `512 × 512 px` (RGBA) |
| **آیکون وب‌اپ (`icon`)** | [`src/app/icon.png`](file:///Users/dayanland.com/workspace/mrO/src/app/icon.png) | `PNG` — `512 × 512 px` (RGBA) |
| **آیکون iOS (`apple-icon`)** | [`src/app/apple-icon.png`](file:///Users/dayanland.com/workspace/mrO/src/app/apple-icon.png) | `PNG` — `180 × 180 px` (RGBA) |
| **فاویکون (`favicon`)** | [`src/app/favicon.ico`](file:///Users/dayanland.com/workspace/mrO/src/app/favicon.ico) | `ICO` — شامل `16×16` و `32×32 px` |

### ساختار بصری و رنگ‌های استخراج‌شده از لوگو
لوگو یک نشان دایره‌ای با پس‌زمینه سفید، کادر و سبیل کلاسیک سبزرنگ و سبد خرید زرد-طلایی در بالای آن است:
- **سبز جنگلی / زیتونی (حلقه بیرونی و سبیل):** `#426F2E` (رنگ غالب؛ طیف پیرامونی `#3F702E` تا `#426E2F`)
- **زرد / طلایی گرم (سبد خرید):** `#EFB13B` (طیف پیرامونی `#EAB338` تا `#EBB535`)
- **سفید خالص (پس‌زمینه نشان):** `#FFFFFF`

### نحوه‌ استفاده از لوگو در رابط کاربری
- **هدر (دسکتاپ و موبایل):** `40×40px` در موبایل (`size-10`) و `44×44px` در دسکتاپ (`sm:size-11`) با `object-contain`.
- **تایپوگرافی کنار لوگو در موبایل (`Navbar.tsx`):** دو خط وسط‌چین با `leading-none`:
  - خط اول: `Mr.O` (`text-lg font-black text-primary`)
  - خط دوم: `HYPERMARKET` (`text-sm font-black text-foreground`)
- **منوی کشویی موبایل (Drawer):** `40×40px` (`size-10`).
- **فوتر (`Footer.tsx`):** `48×48px` (`size-12`) در کنار نشان متنی `سوپرمارکت مستر اُ` با پس‌زمینه `bg-primary`، رنگ متن `text-primary-foreground`، `rounded-xl px-4 py-2 text-sm font-black`.

---

## ۳. سیستم رنگ‌ها (Color System)

منبع اصلی توکن‌های رنگی فایل [`src/app/globals.css`](file:///Users/dayanland.com/workspace/mrO/src/app/globals.css) بر پایه معماری تم **HeroUI v3** و **Tailwind CSS v4** (`@theme inline`) است.

### ۳.۱ رنگ‌های اصلی برند (Brand Tokens)

| توکن CSS | کلاس Tailwind | مقدار Hex | کاربرد |
| :--- | :--- | :--- | :--- |
| `--primary` / `--accent` / `--focus` / `--link` | `bg-primary`, `text-primary` | `#0C7E52` | رنگ اصلی برند (سبز زمردی)، دکمه‌های CTA اصلی، تب/لینک فعال، بج دسته‌بندی، پس‌زمینه بخش آفر موقت و هدر احراز هویت |
| `--primary-foreground` / `--accent-foreground` | `text-primary-foreground` | `#FFFFFF` | رنگ متن و آیکون روی رنگ اصلی |
| `--primary-hover` / `--accent-hover` | `hover:bg-primary-hover` | `#111111` | حالت هاور دکمه‌های اصلی |
| `--accent-soft` | — | `#E4E4E7` | پس‌زمینه نرم تأکید |
| `--accent-soft-foreground` | — | `#174D38` | متن سبز تیره روی سطوح نرم تأکید |
| `--accent-soft-hover` | — | `#D4D4D8` | هاور سطح نرم تأکید |
| `--secondary` | `bg-secondary`, `text-secondary` | `#111111` | رنگ ثانویه برند (مشکی)، دکمه‌های «افزودن به سبد»، شمارنده تعداد، دکمه پروفایل هدر |
| `--secondary-foreground` | `text-secondary-foreground` | `#FFFFFF` | متن روی رنگ ثانویه |
| `--secondary-hover` | `hover:bg-secondary-hover` | `#174D38` | هاور رنگ ثانویه (سبز جنگلی تیره) |

### ۳.۲ رنگ‌های خنثی و سطوح (Base, Canvas & Surfaces)

| توکن CSS | مقدار Hex | کاربرد |
| :--- | :--- | :--- |
| `--white` / `--background` / `--overlay` / `--segment` | `#FFFFFF` | پس‌زمینه اصلی صفحه، مدال/شیت، کارت‌های روی پس‌زمینه خاکستری یا سبز |
| `--snow` | `#FAFAFA` | سفید بسیار ملایم (رزروشده) |
| `--background-secondary` / `--surface` / `--default` / `--default-soft` | `#F4F4F5` | سطح کارت‌ها، ورودی‌ها، پس‌زمینه دکمه‌های خنثی و فوتر باتم‌شیت |
| `--background-tertiary` / `--surface-secondary` / `--default-hover` / `--surface-hover` | `#E4E4E7` | سطح سوم، حالت هاور سطوح خاکستری، پس‌زمینه `BellToggle` در حالت پیش‌فرض |
| `--surface-tertiary` / `--accent-soft-hover` | `#D4D4D8` | خاکستری تیره‌تر برای ستاره‌های غیرفعال و متن‌های کم‌کنتراست روی سبز |
| `--muted` | `#52525B` | متن‌های فرعی، توضیحات، قیمت خط‌خورده، برچسب‌های راهنما |
| `--field-placeholder` | `#71717A` | متن placeholder در ورودی‌های فرم |
| `--black` / `--eclipse` / `--foreground` / `--background-inverse` | `#111111` | متن اصلی، پس‌زمینه فوتر و نوار ناوبری شناور موبایل |
| `--backdrop` | `rgba(17, 17, 17, 0.45)` | پوشش پایه پشت پنجره‌های بازشو (در `.sheet__backdrop--blur` به `rgba(0, 0, 0, 0.55)` بازنویسی شده) |

### ۳.۳ رنگ‌های معنایی وضعیت (Semantic Status Tokens)

در طراحی سیستم، رنگ‌های وضعیت به جای طیف‌های کلاسیک، به سبز اصلی و خاکستری/مشکی نگاشت شده‌اند:

| نقش | مقدار اصلی | متن روی آن | هاور | نسخه Soft | متن Soft |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `--success` | `var(--primary)` (`#0C7E52`) | `#FFFFFF` | `#111111` | `#E4E4E7` | `#174D38` |
| `--warning` | `#27272A` | `#FFFFFF` | `#111111` | `#F4F4F5` | `#111111` |
| `--danger` | `var(--secondary)` (`#111111`) | `#FFFFFF` | `#0C7E52` | `#E4E4E7` | `#111111` |

### ۳.۴ سطوح شفاف پرکاربرد (Translucent Surface Pattern)

در بسیاری از بخش‌ها به‌جای تعریف رنگ جدید از شفافیت توکن‌های Tailwind استفاده می‌شود:
- `bg-default/25` — پس‌زمینه کارت‌های فرعی، باکس فیلتر، سایدبار سبد خرید، نظرات مشتریان، فرم‌ها و خلاصه‌ها
- `bg-default/30` و `bg-default/40` — پس‌زمینه نوار جستجو، دکمه آدرس، کارت دسته‌بندی‌ها و باکس تصویر محصول
- `bg-default/60` — پس‌زمینه پیش‌فرض `ProductCard`، چیپ‌های غیرفعال و بج تعداد
- `bg-primary/5` — پس‌زمینه قاب تصویر در `ProductCard`
- `bg-primary/10` و `bg-primary/15` — بج «خریدار تأییدشده»، چیپ دسته‌بندی فعال و حالت هاور چیپ‌ها
- `bg-white/10`, `bg-white/12`, `bg-white/15` — عناصر فعال روی نوار ناوبری تاریک موبایل و نوار سبد خرید شناور

### ۳.۵ رنگ‌های تاکیدی خارج از توکن‌های CSS (Hardcoded Accent Colors)

| رنگ | محل استفاده |
| :--- | :--- |
| `bg-red-600` (`#DC2626`) | بج درصد تخفیف و «ناموجود» در [`ProductCard.tsx`](file:///Users/dayanland.com/workspace/mrO/src/components/features/products/ProductCard.tsx)، بج «ناموجود» در [`LiveSearchBar.tsx`](file:///Users/dayanland.com/workspace/mrO/src/components/layout/LiveSearchBar.tsx)، بج تعداد سبد خرید در [`FloatingCartBar.tsx`](file:///Users/dayanland.com/workspace/mrO/src/components/layout/FloatingCartBar.tsx) و منوی موبایل در [`Navbar.tsx`](file:///Users/dayanland.com/workspace/mrO/src/components/layout/Navbar.tsx) |
| `text-red-700` (`#B91C1C`) | اعداد شمارنده معکوس آفر موقت در [`FlashOffersSection.tsx`](file:///Users/dayanland.com/workspace/mrO/src/components/features/home/FlashOffersSection.tsx) |
| `#EF4444` | رنگ قلب فعال (`likedColor`) در [`ProductDetailsSheet.tsx`](file:///Users/dayanland.com/workspace/mrO/src/components/features/products/ProductDetailsSheet.tsx) و [`ProductDetailClient.tsx`](file:///Users/dayanland.com/workspace/mrO/src/components/features/products/ProductDetailClient.tsx) |
| `bg-orange-400` (`#FB923C`) | بنر تمام‌عرض ارسال رایگان در [`AboutMrOSection.tsx`](file:///Users/dayanland.com/workspace/mrO/src/components/features/home/AboutMrOSection.tsx) |
| `bg-black` / `text-white` | فوتر، نوار ناوبری پایین موبایل، و گرادیان روی تصاویر مقالات (`from-black/90 via-black/60 to-transparent`) |

> [!IMPORTANT]
> **ناهمخوانی‌های رنگی مشاهده‌شده جهت هماهنگ‌سازی برند:**
> 1. کامنت بالای [`src/app/globals.css`](file:///Users/dayanland.com/workspace/mrO/src/app/globals.css#L6) مقدار `--primary` را `#174D38` ذکر می‌کند، اما مقدار واقعی تعریف‌شده `--primary: #0c7e52` است (در حالی که `#174D38` هنوز در `--accent-soft-foreground`، `--secondary-hover` و `--success-soft-foreground` باقی مانده است).
> 2. رنگ سبز لوگو (`#426F2E`) با سبز رابط کاربری (`#0C7E52`) و سبز تیره (`#174D38`) تفاوت تناژ دارد؛ و زرد-طلایی لوگو (`#EFB13B`) هنوز به عنوان توکن رنگ در `globals.css` تعریف نشده است.
> 3. برای تخفیف و ناموجودی، از کلاس مستقیم `bg-red-600` به جای توکن معنایی استفاده شده است.

*(نکته: کامپوننت‌های [`BellToggle.tsx`](file:///Users/dayanland.com/workspace/mrO/src/components/ui/BellToggle.tsx) و [`PulseHeart.tsx`](file:///Users/dayanland.com/workspace/mrO/src/components/ui/PulseHeart.tsx) مقادیر پیش‌فرض داخلی تیره مثل `#27272A`، `#232326`، `#F5F5F5` و `#FF4D6D` دارند که در محل استفاده با توکن‌های تم یا `#EF4444` بازنویسی می‌شوند.)*

---

## ۴. تایپوگرافی (Typography)

### خانواده فونت
فونت اصلی پروژه **پیدا (Peyda)** است که به صورت محلی از طریق `next/font/local` در [`src/app/layout.tsx`](file:///Users/dayanland.com/workspace/mrO/src/app/layout.tsx) با `variable: "--font-peyda"` و `display: "swap"` بارگذاری می‌شود:

```css
--font-sans: var(--font-peyda), system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
```

**وزن‌های بارگذاری‌شده از `public/fonts/`:**
- `100` — `peyda-thin.woff2`
- `200` — `peyda-extralight.woff2`
- `300` — `peyda-light.woff2`
- `400` — `peyda-regular.woff2`
- `500` — `peyda-medium.woff2`
- `600` — `peyda-semibold.woff2`
- `700` — `peyda-bold.woff2`
- `800` — `peyda-extrabold.woff2`
- `900` — `peyda-black.woff2`

### تنظیمات پایه متن
- `line-height: 1.6` روی `html, body`
- `antialiased` روی تگ `<html>`
- `-webkit-text-size-adjust: 100%`
- **جلوگیری از زوم ناخواسته در موبایل (`< 768px`):** تمام `input`, `textarea`, `select`, `.input`, `.textarea`, `.input-group__input`, `.number-field__input` دارای `font-size: 1rem !important` هستند.

### مقیاس تایپوگرافی (Type Scale)

| نقش | کلاس‌های متداول | وزن |
| :--- | :--- | :--- |
| **عنوان صفحه احراز هویت** | `text-2xl sm:text-3xl` | `font-black` (900) |
| **بنر تبلیغاتی (AboutMrO)** | `text-xl sm:text-[clamp(1.375rem,1.5vw+0.85rem,1.875rem)]` | `font-black` (900) |
| **عنوان بخش‌ها (`SectionHeading`، `CategoryShowcase`، `FlashOffers`)** | `text-lg sm:text-[clamp(1.25rem,1.2vw+0.85rem,1.625rem)]` | `font-black` (900) |
| **عنوان `FaqSection`** | `text-xl sm:text-[clamp(1.375rem,1.4vw+0.85rem,1.875rem)]` | `font-black` (900) |
| **عنوان زیربخش / مودال** | `text-sm sm:text-base` یا `text-base sm:text-xl` | `font-black` (900) |
| **عنوان کارت مقاله** | `text-base @[320px]:text-lg` (`line-clamp-2`) | `font-bold` (700) |
| **عنوان کارت محصول** | `text-xs @[200px]:text-[13px]` (`line-clamp-2`) | `font-extrabold` (800) |
| **متن اصلی / فرم‌ها / دکمه‌ها** | `text-xs sm:text-sm` | `font-bold` (700) / `font-medium` (500) |
| **قیمت محصول** | `text-[10px] @[200px]:text-[13px]` (`tabular-nums`) | `font-bold` (700) |
| **برچسب‌های ریز، بج‌ها و دسته‌بندی‌ها** | `text-[9px]` تا `text-[11px]` | `font-bold` (700) / `font-black` (900) |

### نمایش اعداد و واحد پول
- در [`src/lib/format.ts`](file:///Users/dayanland.com/workspace/mrO/src/lib/format.ts)، اعداد با `Intl.NumberFormat('fa-IR')` به ارقام فارسی تبدیل می‌شوند و جداکننده هزارگان فارسی (`٬`) به ویرگول انگلیسی (`,`) جایگزین می‌شود.
- برای قیمت‌ها، شمارنده زمان، تلفن‌ها و مختصات جغرافیایی از کلاس `tabular-nums` استفاده می‌شود.
- واحد پول **تومان** از طریق آیکون SVG اختصاصی [`TomanIcon`](file:///Users/dayanland.com/workspace/mrO/src/components/ui/Price.tsx) در اندازه `16×16 px` و رنگ `currentColor` در کامپوننت `Price` رندر می‌شود.

---

## ۵. انحنای گوشه‌ها، حاشیه‌ها و سایه‌ها (Radius, Borders & Elevation)

### توکن‌های شعاع گوشه (`--radius`)
- پایه کل پروژه: `--radius: 0.75rem` (`12px`)
- فیلدهای فرم: `--field-radius: calc(var(--radius) * 1.25)` (`15px`)
- بازنویسی در هدر و نوار جستجو: `[--radius:0.75rem] [--radius-2xl:1.5rem] [--radius-field:0.875rem] [--radius-lg:0.75rem] [--radius-xl:0.875rem]`

| کلاس | اندازه | محل استفاده |
| :--- | :--- | :--- |
| `rounded-md` / `rounded-lg` | `6px` / `8px` | لینک‌های منو، چیپ‌ها، دکمه‌های فرم، کنترل تعداد، بج‌های کوچک |
| `rounded-[10px]` | `10px` | دکمه «افزودن به سبد» در `ProductCard` |
| `rounded-xl` | `12px` | نوار جستجو، دکمه انتخاب آدرس، کارت دسته‌بندی، بج تخفیف/ناموجود، باکس آیکون |
| `rounded-2xl` | `16px` | کارت محصول (در عرض `>= 200px`)، بنر هیرو موبایل، نوار ناوبری پایین موبایل، سبد خرید شناور، آیتم‌های آکاردئون، فیلدهای فرم |
| `rounded-3xl` | `24px` | بنر هیرو دسکتاپ، پنل باتم‌شیت/دراور، کارت نظرات، باکس سوالات متداول، فرم ثبت نظر، خلاصه سبد خرید |
| `rounded-[32px]` | `32px` | کارت صفحه احراز هویت در دسکتاپ و لبه بالایی فرم آن |
| `rounded-full` | کامل | نشانگر اسلایدها (Dots)، بج گرد شمارنده سبد خرید |

### قانون Flat UI و استثناهای سایه/حاشیه
تمام توکن‌های حاشیه و سایه در `globals.css` صفر شده‌اند:
- `--border-width: 0px`، `--field-border-width: 0px`
- `--border`, `--border-secondary`, `--border-tertiary`, `--separator` → `transparent`
- `--surface-shadow`, `--overlay-shadow`, `--field-shadow` → `0 0 0 0 transparent inset`

**استثناهای کنترل‌شده در کل پروژه:**
1. **حلقه فوکوس فیلدهای فرم:** `box-shadow: 0 0 0 2px var(--primary)`
2. **اعلان‌های Toast:** `border: 1px solid rgba(17, 17, 17, 0.08)` و `box-shadow: 0 12px 32px rgba(17, 17, 17, 0.14)` (`z-index: 9999`)
3. **دراپ‌داون جستجوی زنده (`LiveSearchBar`):** `shadow-xl shadow-black/10 ring-1 ring-black/8`
4. **Backdrop شیت و دراور:** `background-color: rgba(0, 0, 0, 0.55)` + `backdrop-filter: blur(8px)`
5. **کنترل‌های روی نقشه نشان و پین مرکزی:** `shadow-sm` و `drop-shadow-md`
6. **تب فعال صفحه احراز هویت:** `ring-2 ring-inset ring-background`

---

## ۶. چیدمان، ابعاد و واکنش‌گرایی (Layout, Sizing & Responsiveness)

### عرض کانتینر و فاصله‌گذاری
- عرض حداکثر استاندارد صفحات: `max-w-7xl mx-auto px-4 sm:px-6`
- نوار جستجوی چسبان (`sticky top-0 z-40`): `max-w-7xl md:max-w-2xl lg:max-w-3xl`
- کارت احراز هویت در دسکتاپ: `md:max-w-[430px] md:min-h-[780px]`
- فاصله عمودی بین بخش‌های صفحه خانه: `space-y-8 pb-6 md:space-y-12 lg:space-y-16`
- **ناحیه امن موبایل (`viewportFit: "cover"`):** پشتیبانی از `env(safe-area-inset-bottom)` در `FloatingBottomNav` و `BottomSheet`.
- **مخفی‌سازی سراسری اسکرول‌بار:** صفت `data-scrollbar="none"` روی `<html>` و کلاس `.scrollbar-none` اسکرول‌بارها را در تمام مرورگرها مخفی می‌کنند بدون این‌که قابلیت اسکرول از بین برود.

### ابعاد حداقل عناصر تعاملی (Touch Targets)

| عنصر | موبایل (`< 640px`) | دسکتاپ (`>= 640px`) |
| :--- | :--- | :--- |
| `.button` (عادی) | `min-height: 3rem` (`48px`) | `min-height: 2.875rem` (`46px`) |
| `.button.button--sm` | `min-height: 2.75rem` (`44px`) | `min-height: 2.625rem` (`42px`) |
| `.button.button--lg` | `min-height: 3.25rem` (`52px`) | `min-height: 3.25rem` (`52px`) |
| `.button.btn-stepper` / `.number-field__group` | `height: 2.25rem` (`36px`) | `height: 2.25rem` (`36px`) |
| `.input`, `.textarea`, `.input-group` | `min-height: 2.875rem` (`46px`) | `min-height: 2.875rem` (`46px`) |
| دکمه اصلی `AuthFlow` | `h-15` (`60px`) | `h-15` (`60px`) |
| نوار ناوبری پایین موبایل | `h-14` (`56px`) + padding + safe-area | مخفی (`md:hidden`) |

### الگوهای گرید و Container Queries
- **نقاط شکست:** نقاط شکست پیش‌فرض Tailwind v4 (`sm: 640px`، `md: 768px`، `lg: 1024px`، `xl: 1280px`).
- **دسته‌بندی‌ها (`CategoryShowcase`):** در خانه `grid-cols-4` در موبایل و `lg:grid-cols-8` در دسکتاپ؛ در صفحه `/products` به صورت نوار اسکرول افقی (`strip`) در موبایل و `lg:grid-cols-8` در دسکتاپ.
- **قفسه محصولات (`ProductShelf`):**
  - حالت `grid`: `grid-cols-2 md:grid-cols-3 lg:grid-cols-5`
  - حالت `scroll` (دو ردیفه): اسکرول افقی snap-based با ۲.۵ کارت در موبایل، ۲.۸ در `sm`، ۳.۲ در `md` و ۵ / ۵.۲ کارت در `lg`.
- **Container Queries (`@container`):** در `ProductCard` (`@[200px]`)، `ArticleCard` (`@[320px]`) و `QuantityCounter` برای تنظیم دقیق پدینگ، انحنای گوشه و سایز فونت بر اساس عرض واقعی کارت.
- **بیشتر از ستون‌بندی ۲تایی در دکمه‌های فیلتر:** هلپر [`getTwoColumnLastSpanClass`](file:///Users/dayanland.com/workspace/mrO/src/lib/grid.ts) در گریدهای دوستونه وقتی تعداد آیتم‌ها فرد است، آخرین دکمه را `col-span-2` می‌کند.

---

## ۷. آیکون‌نگاری و دارایی‌های تصویری (Iconography & Media)

### کتابخانه‌های آیکون
1. **مجموعه اصلی:** `@solar-icons/react/linear` (نسخه `2.8.0`) برای تمام آیکون‌های ناوبری، جستجو، نقشه، سبد خرید، داشبورد و فرم‌ها.
   - نسخه توپر `@solar-icons/react/bold` فقط برای `StarIcon` در امتیازدهی (`TestimonialsSection` و `ReviewFormSection`).
2. **مجموعه ثانویه (میکرو-تعامل‌ها):** `@hugeicons/react` + `@hugeicons/core-free-icons` (نسخه `4.4.0`) در داخل کامپوننت‌های انیمیشنی `BellToggle` و `PulseHeart`.
3. **آیکون‌های SVG اختصاصی:**
   - [`TomanIcon`](file:///Users/dayanland.com/workspace/mrO/src/components/ui/Price.tsx) — نشان تومان
   - [`MapPointBoldIcon`](file:///Users/dayanland.com/workspace/mrO/src/components/features/address/MapPinIcons.tsx) — پین مرکزی نقشه نشان
   - [`GpsIcon`](file:///Users/dayanland.com/workspace/mrO/src/components/features/address/MapPinIcons.tsx) — دکمه موقعیت‌یاب فعلی

### تصاویر و مدیا (`public/images/`)
تمام تصاویر محصول، دسته‌بندی و بنر با فرمت بهینه **WebP** نگهداری می‌شوند:
- **بنرهای هیرو:** `hero-banner-1.webp` (`1260×600 px`، نسبت `21/10`)، `hero-products.webp`، `hero-showcase.webp`، `hero-showcase-2.webp`، `hero-showcase-3.webp`
- **آیکون/عکس دسته‌بندی‌ها (`public/images/categories/`):** `beverages.webp`, `breakfast.webp`, `condiments.webp`, `dairy.webp`, `fruits.webp`, `pantry.webp`, `protein.webp`, `snacks.webp`
- **تصاویر محصولات (`public/images/products/`):** `cheese.webp`, `cola-zero.webp`, `eggs.webp`, `fruits-bag.webp`, `ice-cream.webp`, `macaroni.webp`, `milk.webp`, `tomato-paste.webp`, `tuna.webp`, `yogurt.webp`
- **نحوه نمایش تصاویر:** تصاویر محصول و دسته‌بندی با `object-contain` روی کانتینر رنگی نرم (`bg-primary/5` یا `bg-default/40`) نمایش داده می‌شوند؛ بنرهای هیرو و کارت مقاله از `object-cover` استفاده می‌کنند.

---

## ۸. انیمیشن و تعامل‌های حرکتی (Motion & Interactions)

| الگو | تکنولوژی / جزئیات | محل استفاده |
| :--- | :--- | :--- |
| **ورود بخش‌ها (`.section-animate`)** | CSS `@keyframes sectionFadeUp` — `0.45s cubic-bezier(0.22, 1, 0.36, 1)` (`opacity: 0 → 1`, `translateY(10px → 0)`) | تمام بخش‌های صفحه خانه |
| **مارکی نظرات مشتریان** | CSS `@keyframes marqueeLeftToRight` / `marqueeRightToLeft` — `42s linear infinite` با توقف روی هاور و محوشدگی لبه‌ها با `mask-image` | [`TestimonialsSection.tsx`](file:///Users/dayanland.com/workspace/mrO/src/components/features/home/TestimonialsSection.tsx) |
| **ناوبری شناور پایین موبایل** | `motion/react` — تغییر اندیکاتور فعال با `layoutId="pill-nav-active-indicator"` و باز/بسته شدن نوار سبد خرید با فیزیک spring | [`FloatingBottomNav.tsx`](file:///Users/dayanland.com/workspace/mrO/src/components/layout/FloatingBottomNav.tsx) |
| **نوار شناور سبد خرید** | `motion/react` (ورود/خروج spring) + Web Animations API برای تکان خوردن آیکون سبد (`440ms`) و پاپ شدن بج تعداد (`340ms`) | [`FloatingCartBar.tsx`](file:///Users/dayanland.com/workspace/mrO/src/components/layout/FloatingCartBar.tsx) |
| **زنگوله اطلاع‌رسانی موجودی (`BellToggle`)** | `motion/react` + WAAPI — نوسان پاندولی زنگ (`820ms`) همراه با موج صوتی دوطرفه و کراس‌فید متن | [`BellToggle.tsx`](file:///Users/dayanland.com/workspace/mrO/src/components/ui/BellToggle.tsx) |
| **دکمه علاقه‌مندی (`PulseHeart`)** | `requestAnimationFrame` — انقباض و پرش overshoot (`560ms`) همراه با چرخش عددی شمارنده | [`PulseHeart.tsx`](file:///Users/dayanland.com/workspace/mrO/src/components/ui/PulseHeart.tsx) |
| **کروسل بنرها و مقالات** | `snap-x snap-mandatory scroll-smooth`، نشانگر عرض‌شونده (`w-5 sm:w-7` در مقابل `w-1.5 sm:w-2`)، پشتیبانی از drag و کیبورد | `HeroShowcaseCarousel`, `ArticlesCarousel` |
| **پشتیبانی از کاهش حرکت** | `@media (prefers-reduced-motion: reduce)` و `useReducedMotion()` در تمام انیمیشن‌های CSS و JS رعایت شده است | سراسری |

---

## ۹. الگوهای کامپوننت‌ها و صفحات (Core Components & Patterns)

### معماری ظاهری (App Shell)
- **هدر بالایی (`Navbar`):** در دسکتاپ سه ستونه (`lg:grid-cols-[1fr_auto_1fr]`) شامل لوگو (راست)، منوی ۴ گزینه‌ای خانه/محصولات/مقالات/تماس با ما (وسط) و دکمه‌های داشبورد و ورود (چپ).
- **نوار جستجو و موقعیت (`sticky top-0 z-40`):** در موبایل شامل دکمه همبرگری منو + `LiveSearchBar`؛ در دسکتاپ شامل `LiveSearchBar` + دکمه انتخاب آدرس با نقشه نشان.
- **نوار پایین موبایل (`FloatingBottomNav`):** کپسول تیره (`bg-black rounded-2xl`) معلق با فاصله `1rem` از پایین و لایه سفید ثابت زیر آن تا محتوا دیده نشود. در صورت پر بودن سبد خرید، `CartBarContent` با `tone="dark"` داخل همین کپسول باز می‌شود.
- **نوار سبد خرید دسکتاپ (`FloatingCartBar`):** کپسول سبز (`bg-accent`) شناور در پایین صفحه (`max-w-lg`)؛ در مسیرهای `/cart` و `/checkout` مخفی است.
- **فوتر (`Footer`):** تمام‌عرض با پس‌زمینه `bg-black` و ۴ ستون اطلاعاتی؛ در مسیرهای `/cart` و `/checkout` مخفی است.

### کامپوننت‌های کلیدی
- **`ProductCard`:** دارای ۴ وضعیت ظاهری: عادی (دکمه `افزودن به سبد` با `actionTone` به انتخاب `primary` یا `secondary`)، در سبد خرید (`QuantityCounter`)، دارای تخفیف (بج قرمز درصد در گوشه بالا-چپ + قیمت خط‌خورده)، ناموجود (بج قرمز `ناموجود` + دکمه `BellToggle` با برچسب «موجود شد خبر بده!»). نسبت تصویر `aspect-square` در موبایل و `sm:aspect-[4/3]` در دسکتاپ.
- **`BottomSheet`:** بر پایه `Sheet` در HeroUI v3 با `placement="bottom"`، `backdrop="blur"`، دستگیره بالایی (`Sheet.Handle`) و ۳ اندازه عرض (`sm`: `max-w-xl`، `md`: `max-w-3xl`، `wide`: `max-w-4xl`).
- **`ArticleCard`:** دو واریانت `card` (کارت تصویری تمام‌صفحه با گرادیان تاریک پایین و ارتفاع `250px` تا `350px` و دکمه سبز «مطالعه») و `list` (ردیف افقی با تصویر و چکیده).
- **`SectionHeading`:** عنوان `font-black` سمت راست + دکمه لینک فرعی سمت چپ (`bg-default/25` با هاور `bg-primary`).
- **`AuthFlow`:** طراحی تمام‌ارتفاع با هدر سبز دارای الگوی نقطه‌ای `radial-gradient` سفید (`opacity-15`) و پنل فرم `bg-surface` با گوشه‌های بالایی گرد `rounded-t-[32px]`.

### استک فنی مؤثر بر طراحی
- **فریم‌ورک:** `next` `^16.4.6` (App Router) و `react` `^19.3.1`
- **استایل و UI:** `tailwindcss` `^4.3.5`، `@heroui/react` `^3.2.8` و `@heroui/styles` `^3.2.8`
- **نقشه:** `@neshan-maps-platform/react-openlayers` `^3.0.5` و `@neshan-maps-platform/ol` `^1.0.5` (با fallback لایه `OSM` در صورت نبود کلید نقشه نشان)
- **انیمیشن:** `motion` `^15.0.0`
- **الگوی رندرینگ صفحات:** خانه (`ISR 300s`)، محصولات (`ISR 60s`)، تماس با ما (`SSG`)، سبد خرید و داشبورد (`force-dynamic`).
- **توجه به ساختار صفحه خانه فعلی:** در [`src/app/(store)/page.tsx`](file:///Users/dayanland.com/workspace/mrO/src/app/%28store%29/page.tsx)، کامپوننت‌های `HeroSection` و `BenefitsSection` پیاده‌سازی شده‌اند ولی در حال حاضر کامنت‌شده‌اند؛ ترتیب فعال شامل `CategoryShowcase` → `FlashOffersSection` → `HomeProductsSection` → `AboutMrOSection` → `BestSellersSection` → `HomeArticlesSection` → `HomeFeedbackSection` است.

---

## ۱۰. فایل‌های مرجع سریع

- توکن‌های تم و استایل‌های سراسری: [`src/app/globals.css`](file:///Users/dayanland.com/workspace/mrO/src/app/globals.css)
- فونت پیدا، جهت RTL و `viewport`: [`src/app/layout.tsx`](file:///Users/dayanland.com/workspace/mrO/src/app/layout.tsx)
- هدر، ناوبری و جستجوی زنده: [`Navbar.tsx`](file:///Users/dayanland.com/workspace/mrO/src/components/layout/Navbar.tsx)، [`FloatingBottomNav.tsx`](file:///Users/dayanland.com/workspace/mrO/src/components/layout/FloatingBottomNav.tsx)، [`FloatingCartBar.tsx`](file:///Users/dayanland.com/workspace/mrO/src/components/layout/FloatingCartBar.tsx)، [`Footer.tsx`](file:///Users/dayanland.com/workspace/mrO/src/components/layout/Footer.tsx)
- فرمت اعداد و واحد پول: [`src/lib/format.ts`](file:///Users/dayanland.com/workspace/mrO/src/lib/format.ts)، [`Price.tsx`](file:///Users/dayanland.com/workspace/mrO/src/components/ui/Price.tsx)
- کانتکست محصول و جریان خرید: [`docs/master-o-project-context.md`](file:///Users/dayanland.com/workspace/mrO/docs/master-o-project-context.md)
