import Image from "next/image";
import heroImage from "../public/crimson-acquisition-hero.png";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Mail,
  MapPinned,
  Phone,
  Scale,
  Target,
  Users,
} from "lucide-react";

const services = [
  {
    title: "Acquisition Strategy",
    text: "Translate available capital, goals, risk tolerance, and timing into a practical acquisition plan.",
    icon: Compass,
  },
  {
    title: "Market Selection",
    text: "Compare target markets through investor-fit criteria before committing time and resources.",
    icon: MapPinned,
  },
  {
    title: "Buy Box Creation",
    text: "Define property type, unit count, geography, price range, financing considerations, and deal filters.",
    icon: Target,
  },
  {
    title: "Deal Review",
    text: "Review opportunities against the acquisition plan, assumptions, diligence items, and next-step needs.",
    icon: ClipboardCheck,
  },
  {
    title: "Multifamily Planning",
    text: "Support planning for small multifamily and 5+ unit commercial multifamily acquisition paths.",
    icon: Building2,
  },
  {
    title: "Professional Coordination",
    text: "Help investors organize questions and workflows with licensed real estate, tax, legal, and financing professionals.",
    icon: Users,
  },
];

const process = [
  "Investor Intake",
  "Buy Box + Market Plan",
  "Deal Sourcing Support",
  "Deal Review",
  "Acquisition Coordination",
];

const fields = [
  "Name",
  "Email",
  "Phone",
  "Amount available to invest",
  "Preferred market",
  "Property type",
  "Timeline",
];

export default function Home() {
  const mailSubject = encodeURIComponent("Crimson Acquisition Strategy Call");
  const mailBody = encodeURIComponent(
    "Hi Justin,\n\nI would like to schedule a strategy call with Crimson Acquisition.\n\nName:\nEmail:\nPhone:\nAmount available to invest:\nPreferred market:\nProperty type:\nTimeline:\nMessage:\n"
  );

  return (
    <main className="min-h-screen bg-white text-ink">
      <header className="sticky top-0 z-50 border-b border-black/10 bg-white/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#top" className="flex items-center gap-3" aria-label="Crimson Acquisition home">
            <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-crimson-600 text-sm font-bold text-white">
              CA
            </span>
            <span>
              <span className="block text-sm font-semibold tracking-wide">
                Crimson Acquisition
              </span>
              <span className="hidden text-xs text-charcoal/70 sm:block">
                Real Estate Acquisition Consulting & Strategy
              </span>
            </span>
          </a>
          <div className="hidden items-center gap-7 text-sm font-medium text-charcoal lg:flex">
            <a className="transition hover:text-crimson-600" href="#services">
              Services
            </a>
            <a className="transition hover:text-crimson-600" href="#process">
              Process
            </a>
            <a className="transition hover:text-crimson-600" href="#contact">
              Contact
            </a>
          </div>
          <a
            href={`mailto:info@crimsonacquisition.com?subject=${mailSubject}&body=${mailBody}`}
            className="inline-flex h-10 items-center gap-2 rounded-sm bg-crimson-600 px-4 text-sm font-semibold text-white transition hover:bg-crimson-700"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Strategy Call</span>
          </a>
        </nav>
      </header>

      <section id="top" className="relative overflow-hidden border-b border-black/10">
        <div className="absolute inset-x-0 top-0 h-1 bg-crimson-600" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.02fr_0.98fr] lg:py-24">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 border border-crimson-600/20 bg-crimson-50 px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-crimson-700">
              Nationwide Consulting
            </p>
            <h1 className="max-w-4xl font-serif text-5xl font-semibold leading-[1.02] tracking-normal text-ink sm:text-6xl lg:text-7xl">
              Real Estate Acquisition Consulting for New and Private Investors
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-charcoal/82 sm:text-xl">
              Crimson Acquisition helps investors build a clear plan before buying real estate,
              including market selection, buy box creation, deal review, and coordination with
              licensed professionals.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={`mailto:info@crimsonacquisition.com?subject=${mailSubject}&body=${mailBody}`}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-sm bg-crimson-600 px-6 text-sm font-bold text-white shadow-soft transition hover:bg-crimson-700"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Schedule a Strategy Call
              </a>
              <a
                href="#process"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-sm border border-black/15 bg-white px-6 text-sm font-bold text-ink transition hover:border-crimson-600 hover:text-crimson-700"
              >
                View Process
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -left-4 -top-4 h-24 w-24 border-l border-t border-crimson-600/50" />
            <div className="overflow-hidden rounded-sm border border-black/10 bg-white shadow-soft">
              <Image
                src={heroImage}
                alt="Real estate acquisition planning materials on a consulting desk"
                width={1200}
                height={900}
                priority
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 right-5 max-w-xs border border-black/10 bg-white p-5 shadow-soft">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-crimson-700">
                Acquisition Clarity
              </p>
              <p className="mt-2 text-sm leading-6 text-charcoal/80">
                Build the buy box, market plan, and professional team workflow before moving forward.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="border-b border-black/10 bg-neutral-50">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-crimson-700">
              What We Do
            </p>
            <h2 className="mt-4 font-serif text-4xl font-semibold text-ink sm:text-5xl">
              Structured consulting before capital is committed.
            </h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.title}
                className="rounded-sm border border-black/10 bg-white p-6 shadow-[0_10px_35px_rgba(17,17,17,0.04)] transition hover:-translate-y-1 hover:shadow-soft"
              >
                <service.icon className="h-6 w-6 text-crimson-600" aria-hidden="true" />
                <h3 className="mt-5 text-xl font-semibold text-ink">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-charcoal/78">{service.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-black/10 bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.78fr_1.22fr] lg:py-20">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-crimson-700">
              Who We Help
            </p>
            <h2 className="mt-4 font-serif text-4xl font-semibold text-ink sm:text-5xl">
              Investors with capital, questions, and a need for structure.
            </h2>
          </div>
          <div className="grid gap-5 text-base leading-8 text-charcoal/82">
            <p>
              Crimson works with new and private investors who have capital available but need a
              structured plan before purchasing real estate.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                "Small multifamily investors",
                "4-unit property buyers",
                "5+ unit commercial multifamily buyers",
                "Out-of-state acquisition strategies",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 border border-black/10 p-4">
                  <CheckCircle2 className="mt-1 h-5 w-5 flex-none text-crimson-600" aria-hidden="true" />
                  <span className="font-medium text-ink">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="process" className="border-b border-black/10 bg-crimson-700 text-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-crimson-50">
              Consulting Process
            </p>
            <h2 className="mt-4 font-serif text-4xl font-semibold sm:text-5xl">
              A clear path from investor intake to acquisition coordination.
            </h2>
          </div>
          <div className="mt-12 grid gap-4 lg:grid-cols-5">
            {process.map((step, index) => (
              <article key={step} className="border border-white/18 bg-white/[0.07] p-5">
                <span className="text-sm font-bold text-crimson-50">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-8 text-lg font-semibold">{step}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-black/10 bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-crimson-700">
              Multifamily Acquisition Support
            </p>
            <h2 className="mt-4 font-serif text-4xl font-semibold text-ink sm:text-5xl">
              Understand the property type before moving forward.
            </h2>
          </div>
          <div className="border-l-4 border-crimson-600 bg-neutral-50 p-7 text-base leading-8 text-charcoal/82 shadow-soft">
            <p>
              For investors considering 4 to 30 unit properties, Crimson helps compare the
              practical differences between residential 1-4 unit financing and 5+ unit commercial
              multifamily. The goal is to help investors understand what they are buying before
              moving forward.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-black/10 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
          <div className="rounded-sm border border-black/10 bg-ink p-7 text-white shadow-soft sm:p-10">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <Scale className="h-7 w-7 flex-none text-crimson-100" aria-hidden="true" />
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-crimson-100">
                  Important Disclaimer
                </p>
                <p className="mt-5 text-sm leading-7 text-white/78 sm:text-base">
                  Crimson LLC provides consulting, education, acquisition planning, market research,
                  and deal review support only. Crimson LLC is not a licensed real estate brokerage,
                  law firm, CPA firm, lender, appraiser, financial adviser, securities adviser,
                  investment adviser, or property manager. Crimson LLC does not guarantee returns,
                  financing, property acquisition, profitability, appreciation, or investment
                  performance. Clients should consult licensed professionals before making legal,
                  tax, financing, or investment decisions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-neutral-50">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.82fr_1.18fr] lg:py-20">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-crimson-700">
              Contact
            </p>
            <h2 className="mt-4 font-serif text-4xl font-semibold text-ink sm:text-5xl">
              Build the plan before buying the property.
            </h2>
            <p className="mt-6 text-base leading-8 text-charcoal/78">
              Use the form as a planning checklist, then open an email to start the conversation.
            </p>
            <div className="mt-8 flex flex-col gap-3 text-sm text-charcoal/78">
              <span className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-crimson-600" aria-hidden="true" />
                info@crimsonacquisition.com
              </span>
              <span className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-crimson-600" aria-hidden="true" />
                Nationwide Consulting
              </span>
            </div>
          </div>
          <form className="rounded-sm border border-black/10 bg-white p-5 shadow-soft sm:p-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {fields.map((field) => (
                <label key={field} className="grid gap-2 text-sm font-semibold text-ink">
                  {field}
                  <input
                    className="h-12 rounded-sm border border-black/15 bg-white px-4 text-sm font-normal outline-none transition focus:border-crimson-600 focus:ring-4 focus:ring-crimson-100"
                    placeholder={field}
                    type={field === "Email" ? "email" : field === "Phone" ? "tel" : "text"}
                  />
                </label>
              ))}
              <label className="grid gap-2 text-sm font-semibold text-ink sm:col-span-2">
                Message
                <textarea
                  className="min-h-36 rounded-sm border border-black/15 bg-white px-4 py-3 text-sm font-normal outline-none transition focus:border-crimson-600 focus:ring-4 focus:ring-crimson-100"
                  placeholder="Tell us what you are considering and where you are in the process."
                />
              </label>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={`mailto:info@crimsonacquisition.com?subject=${mailSubject}&body=${mailBody}`}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-sm bg-crimson-600 px-6 text-sm font-bold text-white transition hover:bg-crimson-700"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Open Email to Schedule
              </a>
              <p className="text-xs leading-5 text-charcoal/60">
                Frontend-only form for now. No information is submitted by the page.
              </p>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
