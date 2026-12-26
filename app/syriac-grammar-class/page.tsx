import type { Metadata } from "next";
import {
  BadgeCheck,
  BookOpen,
  Calendar,
  Clock,
  ExternalLink,
  Hourglass,
  Languages,
  Laptop,
  Tag,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SyriacText } from "@/components/syriac-text";
import { SYRIAC_CLASS } from "@/lib/syriac-class";

const url = `https://www.hendoacademy.org${SYRIAC_CLASS.path}`;
const title = "Syriac Grammar Class 2027";
const description =
  "Free online Syriac grammar class in English, Sundays 3 to 4 p.m. IST, from the Sunday after Denha 2027. Basic knowledge of Syriac required. Apply by January 6, 2027.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "Syriac class",
    "Syriac grammar",
    "Online Syriac course",
    "Thackston Introduction to Syriac",
    "Hendo Academy",
    "Nasrani",
  ],
  openGraph: {
    type: "website",
    url,
    title: `${title} | Hendo Academy`,
    description,
    siteName: "Hendo Academy",
    images: [
      {
        url: SYRIAC_CLASS.poster,
        width: SYRIAC_CLASS.posterWidth,
        height: SYRIAC_CLASS.posterHeight,
        alt: "Poster of the Hendo Academy Syriac Grammar Class 2027",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | Hendo Academy`,
    description,
    images: [SYRIAC_CLASS.poster],
  },
  alternates: {
    canonical: url,
  },
};

const details = [
  { icon: Clock, label: "Time", value: "Sundays, 3:00 to 4:00 p.m. IST" },
  {
    icon: Calendar,
    label: "First class",
    value: "Sunday, January 10, 2027 (the Sunday after Denha)",
  },
  { icon: Laptop, label: "Place", value: "Online" },
  { icon: Languages, label: "Medium", value: "English" },
  { icon: Tag, label: "Fee", value: "Free" },
  {
    icon: BadgeCheck,
    label: "Requirement",
    value: "Basic knowledge of Syriac",
  },
  {
    icon: BookOpen,
    label: "Textbook",
    value: (
      <>
        Wheeler M. Thackston, <em>Introduction to Syriac</em>
      </>
    ),
  },
  {
    icon: Hourglass,
    label: "Last date to apply",
    value: "January 6, 2027 (Feast of Denha)",
  },
];

function BethAprem() {
  return (
    <SyriacText
      className="whitespace-nowrap"
      fontFamily='"Estrangelo Qenneshrin", serif'
    >
      ܒܝܬ ܐܦܪܝܡ
    </SyriacText>
  );
}

export default function SyriacGrammarClassPage() {
  return (
    <>
      <SiteHeader variant="articles" />

      <header className="bg-gradient-to-br from-brand-dark via-[#3a322a] to-brand py-12 text-white md:py-16">
        <div className="container-site">
          <p className="mb-2 font-semibold text-brand-gold">
            Malankara <BethAprem /> Nasrani Yogam - Hendo Academy
          </p>
          <h1 className="mb-4 text-3xl font-bold leading-snug md:text-4xl">
            {title}
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-white/90">
            A free weekly online class in English, using Wheeler M.
            Thackston&apos;s <em>Introduction to Syriac</em>. Applications are
            open until January 6, 2027.
          </p>
        </div>
      </header>

      <main className="flex-1 bg-brand-light py-12 md:py-16">
        <div className="container-site grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-12">
          <div>
            <h2 className="mb-4 text-2xl font-bold text-brand">
              About the class
            </h2>
            <p className="mb-4 text-lg leading-relaxed">
              The Syriac classes of the Malankara <BethAprem /> Nasrani Yogam
              are entering their seventh year. This year Hendo Academy is
              conducting a Syriac grammar class, held online every Sunday from
              the Sunday after Denha.
            </p>
            <p className="mb-10 text-lg leading-relaxed">
              The class is free. It is not for complete beginners: applicants
              need a basic knowledge of Syriac.
            </p>

            <h2 className="mb-4 text-2xl font-bold text-brand">Details</h2>
            <dl className="mb-10 divide-y divide-border rounded-md border border-border bg-white px-5 shadow-sm">
              {details.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="grid gap-x-4 gap-y-1 py-3.5 sm:grid-cols-[180px_1fr]"
                >
                  <dt className="flex items-center gap-2.5 text-muted-foreground">
                    <Icon className="size-4 shrink-0 text-brand-blue" />
                    {label}
                  </dt>
                  <dd className="pl-[26px] sm:pl-0">{value}</dd>
                </div>
              ))}
            </dl>

            <h2 className="mb-4 text-2xl font-bold text-brand">How to apply</h2>
            <p className="mb-6 text-lg leading-relaxed">
              Please fill in the Google form to join the class. The number of
              seats is limited, and preference is given to Hendo Academy
              students.
            </p>
            <a
              href={SYRIAC_CLASS.applyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded bg-brand px-5 py-3 font-semibold text-white no-underline transition hover:bg-brand-blue"
            >
              Open the application form <ExternalLink className="size-4" />
            </a>
            <p className="mt-6">
              Questions:{" "}
              <a
                href="mailto:hendoacademy@gmail.com"
                className="text-brand-blue underline hover:text-brand"
              >
                hendoacademy@gmail.com
              </a>
            </p>
          </div>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={SYRIAC_CLASS.poster}
            width={SYRIAC_CLASS.posterWidth}
            height={SYRIAC_CLASS.posterHeight}
            alt="Poster: Hendo Academy Syriac Grammar Class, using Wheeler M. Thackston's Introduction to Syriac. Sundays 15:00 to 16:00 IST, from the Sunday after Denha 2027. Applications invited."
            className="mx-auto h-auto w-full max-w-[440px] rounded-lg shadow-lg"
          />
        </div>
      </main>

      <SiteFooter variant="articles" />
    </>
  );
}
