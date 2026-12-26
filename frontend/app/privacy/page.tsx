import type { Metadata, Viewport } from "next";

import { CallLine } from "@/components/landing/CallLine";
import { BRAND_URL } from "@/lib/hosts";
import { homeScreenName, publicTitle } from "@/lib/landing";

/**
 * What we collect and why, in the words of what the code does.
 *
 * Every sentence here was checked against the code on 25-dic-2026: the public
 * lead payload (`PublicLeadIn`), the visit tracker (`lib/track.ts`, no IP
 * stored, Global Privacy Control honoured), the 90-day purge
 * (`LANDING_EVENTS_RETENTION_DAYS`) and the Instagram rows
 * (`InstagramCommentReply`). Change one of those and this page changes with it.
 *
 * English only, like the other guide pages. No tracker on purpose: a page about
 * privacy is a poor place to measure people.
 */

const TITLE = `Privacy | ${publicTitle}`;
const DESCRIPTION =
  "What Denver Home Story collects when you visit, write or call, what it is used for, and how to have it deleted.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { type: "website", title: TITLE, description: DESCRIPTION },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true },
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: homeScreenName },
  ...(BRAND_URL
    ? { metadataBase: new URL(BRAND_URL), alternates: { canonical: "/privacy" } }
    : {}),
};

export const viewport: Viewport = { themeColor: "#F4F1EA" };

const SECTIONS: { title: string; body: string[] }[] = [
  {
    title: "When you send us a form",
    body: [
      "We keep what you type: your email and, if you give them, your name, your phone number, the address of your home and your message. If you used the calculator, we keep the numbers you entered. If you tick the box that lets us call or text you, we keep the wording you agreed to.",
      "Natalia Kanonerova and Robbie Risal use it to answer you: to tell you what your home is worth, to send you homes that fit, or to set up a time to talk.",
    ],
  },
  {
    title: "When you call or text",
    body: [
      "Clara, our AI assistant, answers our phone line. We keep your number and a written record of the conversation, and we may keep a recording, so that Natalia and Robbie know what you asked for. If you would rather not speak with an AI, use the contact form instead.",
      "You can stop our text messages at any time by replying STOP.",
    ],
  },
  {
    title: "When you comment HOME on Instagram",
    body: [
      "We send you one private message with a link. We keep your Instagram username, your comment and whether the message was sent, so that you do not get it twice.",
    ],
  },
  {
    title: "When you just visit",
    body: [
      "We measure which pages and sections are read, which link brought you here, your approximate location, and the type of device and browser. We do not store your IP address in those records. A random code ties the visit together and is kept only while the tab is open. If you send a form, that visit is linked to your message.",
      "The detailed record of each visit is deleted after 90 days; a summary of the visit is kept. If your browser sends the Global Privacy Control signal, we do not measure your visit.",
    ],
  },
  {
    title: "Who else handles it",
    body: [
      "We do not sell your personal information. Companies that run parts of this service process it for us: website hosting and security, email, phone and text messages, appointment scheduling, and AI services that help us read and answer messages.",
      "We may also share information when the law requires it.",
    ],
  },
  {
    title: "See it, correct it or delete it",
    body: [
      "Ask us at any time to show you what we have about you, correct it or delete it. We may need to keep some records when real estate rules or the law require it.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="eko-landing min-h-screen bg-ln-canvas font-ln-sans text-ln-ink antialiased">
      <main className="mx-auto max-w-[680px] px-5 py-14 sm:px-8 sm:py-20">
        <a
          href="/"
          className="inline-flex min-h-[44px] items-center text-[11px] uppercase tracking-[0.14em] text-ln-muted hover:text-ln-gold"
        >
          Denver Home Story
        </a>
        <h1 className="mt-6 font-ln-serif text-4xl leading-tight sm:text-5xl">Privacy</h1>
        <p className="mt-5 text-[15px] leading-[1.75] text-ln-body">
          What we collect when you visit, write or call, and what we do with it.
        </p>
        {SECTIONS.map(({ title, body }) => (
          <section key={title} className="mt-10 border-t border-ln-hair pt-8">
            <h2 className="font-ln-serif text-2xl">{title}</h2>
            {body.map((p) => (
              <p key={p} className="mt-4 text-[15px] leading-[1.75] text-ln-body">
                {p}
              </p>
            ))}
          </section>
        ))}
        <p className="mt-6 text-[15px] leading-[1.75] text-ln-body">
          Write to us through the{" "}
          <a href="/contact" className="underline underline-offset-4 hover:text-ln-gold">
            contact form
          </a>
          .
        </p>
        <CallLine where="privacy" tone="light" />
        <p className="mt-10 border-t border-ln-hair pt-6 text-[12px] leading-[1.7] text-ln-muted">
          Engel &amp; Voelkers · Each office independently owned and operated
          <br />
          Last updated: December 25, 2026
        </p>
      </main>
    </div>
  );
}
