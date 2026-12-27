"use client";

/**
 * The landing's only conversion point: a stranger asks for the fifteen-minute
 * consult. It posts through the same public capture path as /contact — same
 * endpoint, same honeypot, same Turnstile, same one-source consent wording —
 * because a second, subtly different capture form is how a TCPA record ends up
 * saying something the visitor never read.
 *
 * `form` is NOT a label for this page — it is the tenant key the backend looks
 * up in `channel_routes`, and a key that is supplied but unregistered is
 * refused with a 404. So the landing sends the install's own capture key, the
 * same one /contact sends: both forms belong to the same agency. Which page a
 * lead came from is attribution, and rides in `landing_variant` instead.
 */

import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { submitPublicLead, type CalculatorPayload, type CaptureOutcome } from "@/lib/api";
import { consultIntent } from "@/lib/capture";
import { getTracker, trackingContext } from "@/lib/track";
import { useI18n } from "@/lib/i18n";
import { NAME_FIELD_MAX, fullName } from "@/lib/leadName";
import { ArrowRight } from "lucide-react";
import { Turnstile, TURNSTILE_SITE_KEY } from "@/components/ui/Turnstile";

const FORM_KEY = process.env.NEXT_PUBLIC_CAPTURE_FORM_KEY || undefined;

/**
 * Whitelisted attribution key; marks the lead as having come from this page.
 *
 * The DEFAULT, not the only value. `/fall` renders this same form and passes
 * its own variant, which is the whole reason the form takes a prop instead of
 * being copied: the consent wording rendered beside the checkbox is the wording
 * stored as evidence, and a second capture form is how that record ends up
 * describing a sentence the visitor never read. One form, one consent string,
 * one endpoint — only the attribution differs.
 */
const LANDING_VARIANT = "landing";

/** What the visitor adds under the chip: a sentence, not a spec sheet. */
const WANTS_MAX = 500;

type Goal = "selling" | "buying" | "valuing";

function ConsultFormInner({
  variant,
  calculator,
}: {
  variant: string;
  /** What the visitor calculated, when this form sits under /calculator.
   *  Sent as-is; the server recomputes it. Nothing else about the form
   *  changes — not the copy, not the consent, not the endpoint. */
  calculator?: CalculatorPayload;
}) {
  const { t } = useI18n();
  const params = useSearchParams();

  const [f, setF] = useState({ name: "", lastName: "", phone: "", email: "", website: "" });
  const [goal, setGoal] = useState<Goal | null>(null);
  const [wants, setWants] = useState("");
  const [consent, setConsent] = useState(false);
  const [utm, setUtm] = useState<Record<string, string>>({});
  const [sessionId, setSessionId] = useState<string | undefined>(undefined);
  // A ref, not state, and the difference is 222 events wide. `started` is only
  // ever read inside the guard below — it renders nothing — and as state it was
  // read from the closure of the last render: a burst of `focus` events in one
  // tick all saw `false`, all passed, and all recorded. Measured in production
  // on 11-sep-2026: six sessions fired **37 `form_start` each**, 222 in total.
  // A ref updates synchronously, so the second event in the same tick sees the
  // first one's write.
  const started = useRef(false);
  const trackingEnabled = useRef(false);
  // Set from the same context as the tracker's, so a test submission and the
  // visit that made it are filed the same way instead of disagreeing.
  const qaDeviceRef = useRef(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    // The tracker and the form share one first-touch rule. Whichever mounts
    // first stores this visit's complete attribution; a later tagged URL can
    // neither replace one field nor fill a missing field from another touch.
    const context = trackingContext(
      navigator,
      params,
      document.referrer,
      () => window.sessionStorage,
      () => window.localStorage,
    );
    trackingEnabled.current = context.allowed;
    qaDeviceRef.current = context.qa;
    if (!context.allowed) {
      setUtm({});
      setSessionId(undefined);
      return;
    }
    setUtm({
      landing_variant: variant,
      ...context.attribution,
    });
    setSessionId(context.session);
  }, [params, variant]);

  // Arriving from a "what is my home worth" button, the visitor has already
  // said what they want; picking the chip for them also shows the address line.
  useEffect(() => {
    if (consultIntent(params) === "value") setGoal((g) => g ?? "valuing");
  }, [params]);

  // The moment somebody starts filling this in — once, on the first field they
  // touch. It is the funnel step between "read the page" and "sent it", and
  // without it an abandoned form is indistinguishable from a visitor who never
  // looked at it.
  const onFirstTouch = () => {
    if (started.current) return;
    started.current = true;
    getTracker()?.record("form_start");
  };

  // Keyed off the state itself rather than a hand-written union: the union was
  // a second list of the same field names, and adding `lastName` to the state
  // left it behind — `tsc` caught it, which is the good outcome, but the next
  // field would cost the same edit twice. Derived, it cannot fall out of step.
  const set =
    (k: keyof typeof f) =>
    (e: React.ChangeEvent<HTMLInputElement>) =>
      setF((p) => ({ ...p, [k]: e.target.value }));

  // The wording rendered beside the checkbox is the wording stored as evidence.
  // Two lines, both on screen and both stored. The short one is what a person
  // actually reads; the second carries what 47 CFR 64.1200(f)(9) requires to be
  // disclosed — automated or AI voice, and that consent is not a condition —
  // plus the frequency and rate wording the carriers ask for. It is rendered
  // rather than linked because the rule this file already keeps is that the
  // record describes the sentence the visitor read, and a disclosure behind a
  // link is a sentence nobody read.
  const consentWording = t("contact.consent");
  const consentDetail = t("contact.consentDetail");
  const consentRecord = `${consentWording} ${consentDetail}`;

  // `/calculator` asks at a different moment, so it asks for a different thing.
  // The visitor has just moved sliders anonymously; "Book the consult" is a
  // scheduled conversation with a stranger, and the section they scrolled into
  // already promises something smaller — "Leave your email and she'll reach
  // out". Measured over 90 days: 48 sessions reached a figure on that page and
  // not one ever focused a field here.
  //
  // Labels and `required` only. The consent wording, the honeypot, the
  // Turnstile and the endpoint stay identical for every variant — the header
  // of this file explains why a second, subtly different capture form is how a
  // TCPA record ends up describing a sentence nobody read.
  const onCalculator = variant === "calculator";
  // Everywhere else the button names what the chip asks for (26-sep-2026):
  // "Book the consult" offered a meeting, and the section now offers a
  // shortlist to a buyer and a value to a seller. With no chip picked it says
  // only "Send", because promising either would be promising the wrong one.
  const buying = goal === "buying";
  const home = goal === "selling" || goal === "valuing";
  // The name is asked for and never demanded (25-dic-2026). It used to be
  // required everywhere but /calculator, while the address of the home, the one
  // thing a valuation cannot start without, was labelled optional. Measured
  // over 90 days: 0 forms sent by a stranger. Now "Valuing" demands the address
  // and the email, and nothing else; the name can be asked for in the reply.
  const addressRequired = goal === "valuing" && !onCalculator;
  const submitLabel = onCalculator
    ? t("calculator.form.submit")
    : buying
      ? t("landing.form.submitBuying")
      : addressRequired
        ? t("landing.form.submitSales")
        : home
          ? t("landing.form.submitHome")
          : t("landing.form.submit");
  const thanksTitle = onCalculator
    ? t("calculator.form.thanksTitle")
    : t(addressRequired ? "landing.form.thanksSalesTitle" : "landing.form.thanksTitle");
  const thanksBody = onCalculator
    ? t("calculator.form.thanksBody")
    : buying
      ? t("landing.form.thanksBuyingBody")
      : t(addressRequired ? "landing.form.thanksSalesBody" : "landing.form.thanksBody");
  // The optional line under the chips. Not on /calculator: the calculation
  // already travels as `calculator`, and asking again there is friction.
  const wantsLabel = onCalculator
    ? null
    : buying
      ? t("landing.form.wantsBuying")
      : home
        ? t(addressRequired ? "landing.form.wantsAddress" : "landing.form.wantsHome")
        : null;

  // Each chip carries the sentence it becomes. The chip label is a fragment
  // meant to be read under "I'm…", so sending it as the message produced
  // "I'm… Selling" in the inbox — which tells the advisor nothing and reads
  // like a bug to the person who has to answer it.
  const goals: { id: Goal; label: string; message: string }[] = [
    {
      id: "selling",
      label: t("landing.form.selling"),
      message: t("landing.form.msgSelling"),
    },
    {
      id: "buying",
      label: t("landing.form.buying"),
      message: t("landing.form.msgBuying"),
    },
    {
      id: "valuing",
      label: t("landing.form.valuing"),
      message: t("landing.form.msgValuing"),
    },
  ];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;
    // Both of these used to `return` having recorded nothing, and that gap is
    // why "0 submits, 0 errors" could not be told apart from "nobody pressed
    // send". It is not hypothetical: if the Turnstile widget ever fails to
    // resolve, every visitor sees an error, nobody can submit, and the funnel
    // reads exactly as it does on a quiet day. A wall that measures as silence
    // is the one kind of outage nobody goes looking for.
    if (!f.email.trim() && !f.phone.trim()) {
      setError(t("contact.errorContact"));
      getTracker()?.record("form_error", { reason: "contact" });
      return;
    }
    if (TURNSTILE_SITE_KEY && !captchaToken) {
      setError(t("contact.errorCaptchaPending"));
      getTracker()?.record("form_error", { reason: "captcha_pending" });
      return;
    }
    setLoading(true);
    setError(null);

    // The chip is the only thing the visitor tells us about intent, so it is
    // sent as a sentence — it becomes the first message in the thread the
    // advisor opens, and the classifier reads it too.
    //
    // What they typed under it rides in the same message, after its own label,
    // so the classifier can read area, budget and bedrooms from the first
    // message instead of from a second round of email. Only while its field is
    // on screen: a line typed under "Buying" and then un-chipped is not sent.
    const base = goals.find((g) => g.id === goal)?.message;
    const extra = wantsLabel ? wants.trim() : "";
    const prefix = buying
      ? t("landing.form.wantsPrefixBuying")
      : t("landing.form.wantsPrefixHome");
    const message = base && extra ? `${base} ${prefix} ${extra}` : base;

    const outcome: CaptureOutcome = await submitPublicLead({
      form: FORM_KEY,
      // `required` lives in the markup only: this same endpoint serves the
      // other tenant's forms, so demanding a name server-side would break
      // them. A submission that arrives without one — a bot, or JS off — is
      // still captured. The lead is the point; the field is courtesy.
      name: fullName(f.name, f.lastName) || undefined,
      email: f.email.trim() || undefined,
      phone: f.phone.trim() || undefined,
      message,
      consent,
      consent_text: consent ? consentRecord : undefined,
      utm,
      session_id: sessionId,
      webdriver:
        trackingEnabled.current && navigator.webdriver === true ? true : undefined,
      qa: qaDeviceRef.current ? true : undefined,
      turnstile_token: captchaToken || undefined,
      website: f.website || undefined,
      calculator,
    });

    setLoading(false);
    if (outcome.ok) {
      // Recorded on the page as well as by the server's own link, because the
      // two disagreeing is the interesting case: a submission the server never
      // saw — a captcha refusal, a dropped connection — is invisible if only
      // the successful path writes it.
      getTracker()?.record("form_submit");
      setDone(true);
      return;
    }
    getTracker()?.record("form_error", { reason: outcome.reason || "generic" });
    // A Turnstile token is single-use; whatever failed, this one is spent.
    setCaptchaToken(null);
    setError(
      outcome.reason === "contact"
        ? t("contact.errorContact")
        : outcome.reason === "email"
          ? t("contact.errorEmail")
          : outcome.reason === "rate"
            ? t("contact.errorRate")
            : outcome.reason === "captcha"
              ? t("contact.errorCaptcha")
              : t("contact.errorGeneric"),
    );
  }

  if (done) {
    return (
      <div className="border border-ln-cream/25 bg-ln-dark/40 p-8 text-center backdrop-blur sm:p-10">
        <h3 className="font-ln-serif text-2xl text-ln-cream">{thanksTitle}</h3>
        <p className="mt-3 text-sm leading-relaxed text-ln-canvas/70">{thanksBody}</p>
      </div>
    );
  }

  return (
    // `onFocusCapture` on the form rather than a prop threaded through every
    // field: it catches the first input, the checkbox and anything added
    // later, and cannot be forgotten on a new field. The chips get an explicit
    // call because a button tap does not focus on iOS, so relying on focus
    // alone would under-report exactly the device most of this traffic uses.
    <form onSubmit={handleSubmit} onFocusCapture={onFirstTouch}>
      <div className="space-y-4">
        {/* What they want first, then the home, then where to answer. The
            contact details come last because they are the part people stop at. */}
        <fieldset>
          <legend className="text-[11px] uppercase tracking-[0.14em] text-ln-canvas/55">
            {t("landing.form.goal")}
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {goals.map((g) => {
              const active = goal === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    onFirstTouch();
                    setGoal(active ? null : g.id);
                  }}
                  // 44px floor: below it a thumb misses on a phone, and a
                  // phone is where this page is read.
                  className={`min-h-[44px] px-[18px] text-[10px] uppercase tracking-[0.14em] transition-colors ${
                    active
                      ? "bg-ln-canvas text-ln-ink"
                      : "border border-ln-cream/35 text-ln-canvas/80 hover:border-ln-cream/70 hover:text-ln-cream"
                  }`}
                >
                  {g.label}
                </button>
              );
            })}
          </div>
        </fieldset>

        {wantsLabel && (
          <LandingField
            id="ln-wants"
            label={wantsLabel}
            value={wants}
            onChange={(e) => setWants(e.target.value)}
            maxLength={WANTS_MAX}
            autoComplete={home ? "street-address" : undefined}
            required={addressRequired}
            nonBlank
          />
        )}

        {/* Required in the markup too: the backend refuses a lead without an
            address while SMS is parked (CAPTURE_REQUIRE_EMAIL), and the
            browser saying so first beats a round-trip to learn the same. */}
        <LandingField
          id="ln-email"
          label={t("landing.form.email")}
          type="email"
          value={f.email}
          onChange={set("email")}
          autoComplete="email"
          required
        />

        {/* Both halves of the name share the row, and neither is required: a
            lead with no surname is worth more than the lead that was never
            left. `maxLength` is not decoration — the server takes ONE `name`
            field capped at 160, and 79 + 1 + 79 is 159. */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <LandingField
            id="ln-name"
            label={t("landing.form.name")}
            value={f.name}
            onChange={set("name")}
            autoComplete="given-name"
            maxLength={NAME_FIELD_MAX}
            name
          />
          <LandingField
            id="ln-lastname"
            label={t("landing.form.lastname")}
            value={f.lastName}
            onChange={set("lastName")}
            autoComplete="family-name"
            maxLength={NAME_FIELD_MAX}
            name
          />
        </div>
        <LandingField
          id="ln-phone"
          label={t("landing.form.phone")}
          type="tel"
          value={f.phone}
          onChange={set("phone")}
          autoComplete="tel"
        />

        {/* Honeypot: offscreen for people, irresistible to a form-filling bot. */}
        <div className="absolute left-[-9999px]" aria-hidden="true">
          <label htmlFor="ln-website">Website</label>
          <input
            id="ln-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={f.website}
            onChange={set("website")}
          />
        </div>

        <label className="flex items-start gap-3 pt-1 text-sm text-ln-canvas/70">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 h-4 w-4 flex-none border-ln-cream/40 accent-ln-gold"
          />
          <span className="leading-relaxed">{consentWording}</span>
        </label>
        <p className="pl-7 text-[11px] leading-relaxed text-ln-canvas/45">
          {consentDetail}
        </p>
        <p className="text-xs text-ln-canvas/50">{t("contact.consentHint")}</p>

        <Turnstile
          onToken={setCaptchaToken}
          onError={() => setError(t("contact.errorCaptcha"))}
        />

        {/* role=alert so a screen reader hears the refusal; without it the
            form appears to have done nothing at all. */}
        {error && (
          <p role="alert" className="text-sm text-red-300">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-3 bg-ln-gold px-6 py-5 text-[11px] font-medium uppercase tracking-[0.16em] text-ln-cream transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {loading ? t("landing.form.sending") : submitLabel}
          <ArrowRight className="h-[15px] w-[15px]" />
        </button>
        <p className="text-center text-[11px] tracking-[0.06em] text-ln-canvas/55">
          {t(addressRequired ? "landing.form.reassureSales" : "landing.form.reassure")}
          {" · "}
          <a href="/privacy" className="underline underline-offset-4 hover:text-ln-cream">
            {t("landing.footer.privacy")}
          </a>
        </p>
      </div>
    </form>
  );
}

function LandingField({
  id,
  label,
  value,
  onChange,
  type = "text",
  autoComplete,
  required,
  maxLength,
  name = false,
  nonBlank = name,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  maxLength?: number;
  /** A person's name: turn iOS autocorrect off for it. See below. */
  name?: boolean;
  /** Refuse a value made only of spaces. On by default for a name. */
  nonBlank?: boolean;
}) {
  // The design draws inputs as underlined rules on the dark panel; the label
  // rides inside as a placeholder would, but stays a real <label> for a11y.
  return (
    <div>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        required={required}
        maxLength={maxLength}
        {...(nonBlank
          ? // A space passes `required`: `validity.valueMissing` is false for
            // " ", measured. Without this the form promises two fields and can
            // send neither — `fullName` trims both to nothing, `name` goes as
            // undefined, and the visitor sees success while the lead arrives
            // nameless. `pattern` makes the browser refuse it in place, with
            // its own bubble, so this costs no new wording in either language.
            { pattern: ".*\\S.*" }
          : {})}
        {...(name
          ? // `type="text"` is the one input type iOS autocorrects hard —
            // `email` and `tel` are exempt, which is why the fields that were
            // here before never needed this. On a surname it rewrites what the
            // visitor typed at the moment they hit space or submit, silently:
            // "Uriostegui" becomes a word iOS prefers, and the agent then calls
            // someone whose surname does not match their ID. Capitalising words
            // is kept, because a name is capitalised.
            {
              autoCorrect: "off",
              autoCapitalize: "words",
              spellCheck: false,
            }
          : {})}
        placeholder={label}
        className="h-12 w-full border-b border-ln-cream/35 bg-transparent text-[14px] text-ln-cream outline-none placeholder:text-ln-canvas/55 focus:border-ln-cream/80"
      />
    </div>
  );
}

export function ConsultForm({
  variant = LANDING_VARIANT,
  calculator,
}: { variant?: string; calculator?: CalculatorPayload } = {}) {
  // useSearchParams needs a Suspense boundary or the whole route opts out of
  // static rendering.
  return (
    <Suspense fallback={<div className="h-96 border border-ln-cream/20" />}>
      <ConsultFormInner variant={variant} calculator={calculator} />
    </Suspense>
  );
}
