import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Star,
} from "lucide-react";
import { siBehance, siInstagram, siTiktok, siX } from "simple-icons/icons";
import { SiteNav } from "@/components/site-nav";

const services = [
  {
    title: "Talent Direction",
    body: "Portfolio language, motion notes, and casting positioning for faces that need a sharper entrance.",
  },
  {
    title: "Campaign Casting",
    body: "Editorial shortlists, runway-ready books, and future-facing model selection for visual campaigns.",
  },
  {
    title: "Image Systems",
    body: "Lookbooks, digital cards, and launch assets shaped around a talent's actual presence.",
  },
];

const stats = [
  ["48", "New faces developed"],
  ["12", "Editorial markets"],
  ["06", "Runway capsules"],
];

const process = ["Scout", "Shape", "Shoot", "Launch"];

type IconData = {
  path: string;
  title: string;
};

function SimpleIcon({ icon }: { icon: IconData }) {
  return (
    <svg aria-hidden="true" className="size-4" role="img" viewBox="0 0 24 24">
      <path d={icon.path} fill="currentColor" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#030306] text-white">
      <SiteNav />

      <section
        className="hero-shell relative min-h-[1680px] px-6 py-7 sm:px-10 lg:px-14"
        id="home"
      >
        <div className="site-bg" />
        <div className="grid-lines" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_55%_24%,rgba(223,78,255,0.38),transparent_18%),linear-gradient(180deg,rgba(3,3,6,0.1)_0%,rgba(3,3,6,0.2)_34%,rgba(3,3,6,0.95)_72%,#030306_100%)]" />

        <div className="relative z-10 grid min-h-[760px] grid-cols-1 items-center pt-24 lg:grid-cols-[0.7fr_1.2fr_0.7fr] lg:pt-0">
          <div className="max-w-[205px] self-center text-sm font-extrabold leading-7">
            <span className="float-left mr-1 font-display text-5xl leading-[0.8]">W</span>
            here bold style meets future motion and every face becomes a signal.
          </div>

          <div className="relative flex flex-col items-center justify-center">
            <h1 className="brand-word font-brand select-none text-center text-[clamp(4.5rem,15vw,11rem)] font-black leading-none tracking-[0.14em]">
              ASTRA
            </h1>
            <a
              href="#join"
              className="pulse-ring mt-16 grid size-28 place-items-center rounded-full bg-white text-center text-2xl font-black leading-5 text-black"
            >
              <span>
                Join
                <br />
                Us
              </span>
            </a>
          </div>

          <div className="hidden items-end justify-between self-center lg:flex">
            <a
              aria-label="Scroll to about section"
              className="scroll-explore flex flex-col items-center gap-1 text-[11px] font-black"
              href="#about"
            >
              <ArrowDown className="size-5" />
              Scroll to Explore
            </a>
          </div>
        </div>

        <div className="relative z-10 mt-4 grid gap-10 lg:grid-cols-[0.7fr_1.2fr_0.7fr]">
          <div id="about">
            <h2 className="font-display max-w-[220px] text-6xl font-semibold leading-[0.9]">
              Who We Are?
            </h2>
          </div>

          <p className="max-w-[540px] text-2xl font-medium leading-relaxed">
            <span className="float-left mr-1 font-display text-6xl leading-[0.85]">W</span>e
            design careers with cinematic clarity, champion original presence,
            and turn raw potential into unforgettable work.
          </p>

          <aside id="apply" className="max-w-[280px]">
            <h3 className="font-display text-5xl font-light leading-[0.95]">
              Be a Part Of Something Rare
            </h3>
            <a
              href="mailto:hello@astramodel.house"
              className="mt-8 inline-flex h-10 items-center rounded-full border border-white bg-white text-[10px] font-black text-black"
            >
              <span className="px-8">Apply</span>
              <span className="grid size-10 place-items-center rounded-full border-l border-black">
                <Mail className="size-5" />
              </span>
            </a>
          </aside>
        </div>

        <div className="relative z-10 mt-28 grid gap-0 lg:grid-cols-[0.7fr_1.2fr_0.7fr]">
          <div className="hidden items-end pb-16 text-2xl font-bold lg:flex">01</div>

          <section
            id="work"
            className="feature-panel grid min-h-[360px] overflow-hidden bg-[#111313] lg:col-span-2 lg:grid-cols-2"
          >
            <div className="p-9 sm:p-12">
              <h2 className="font-display text-[clamp(3rem,7vw,6.6rem)] font-light uppercase leading-[0.82]">
                We&apos;re Not Just A Model Agency
              </h2>
              <div className="mt-8 h-1 w-28 bg-fuchsia-500" />
              <p className="mt-7 max-w-[360px] text-sm font-medium leading-8 text-white/70">
                We&apos;re a studio platform for the next generation: building
                portfolios, campaigns, and entrances that feel impossible to ignore.
              </p>
            </div>
            <div className="mini-visual min-h-[360px]" />
          </section>
        </div>

        <section className="relative z-10 mt-32 max-w-[820px] pb-28">
          <h2 className="font-display text-[clamp(3.2rem,9vw,7.2rem)] font-light leading-[0.95]">
            <span className="float-left mr-2 text-[1.55em] leading-[0.72]">W</span>e
            Believe Presence Has No Boundaries.
          </h2>
        </section>

        <div className="socials absolute left-12 top-[610px] z-10 flex items-center gap-8">
          {[siInstagram, siTiktok, siX].map((icon) => (
            <a aria-label={icon.title} href="#" className="social-link" key={icon.title}>
              <SimpleIcon icon={icon} />
            </a>
          ))}
        </div>
      </section>

      <section id="services" className="section-grid relative px-6 py-24 sm:px-10 lg:px-14">
        <div className="grid-lines subtle" />
        <div className="relative z-10 grid gap-12 lg:grid-cols-[0.7fr_1.9fr]">
          <div>
            <p className="section-kicker">02 / Services</p>
            <h2 className="font-display mt-5 max-w-[420px] text-[clamp(3rem,6vw,6rem)] uppercase leading-[0.85]">
              Built For The New Image Economy
            </h2>
          </div>

          <div className="grid gap-5">
            {services.map((service, index) => (
              <article className="service-row" key={service.title}>
                <span className="font-brand text-sm text-fuchsia-300">
                  0{index + 1}
                </span>
                <h3 className="font-display text-3xl">{service.title}</h3>
                <p className="max-w-[520px] text-sm leading-7 text-white/62">
                  {service.body}
                </p>
                <ArrowUpRight className="size-5" />
              </article>
            ))}
          </div>
        </div>

        <div className="relative z-10 mt-16 overflow-hidden">
          <div className="services-visual min-h-[420px]" />
          <div className="absolute bottom-8 left-8 max-w-[360px]">
            <p className="text-xs font-bold uppercase tracking-[0.32em] text-fuchsia-200">
              Casting / Direction / Launch
            </p>
            <p className="mt-3 text-lg leading-8 text-white/78">
              Every project is shaped like a campaign before it ever reaches a camera.
            </p>
          </div>
        </div>
      </section>

      <section id="talent" className="section-grid relative px-6 py-24 sm:px-10 lg:px-14">
        <div className="grid-lines subtle" />
        <div className="relative z-10 grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="talent-visual min-h-[720px]" />
          <div className="flex flex-col justify-between gap-14">
            <div>
              <p className="section-kicker">03 / Talent Lab</p>
              <h2 className="font-display mt-5 text-[clamp(3.4rem,7vw,7.4rem)] uppercase leading-[0.84]">
                Faces With Their Own Gravity
              </h2>
              <p className="mt-8 max-w-[560px] text-xl leading-9 text-white/68">
                We build around the thing that cannot be faked: posture, silence,
                contrast, and the exact moment a person becomes memorable.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {stats.map(([value, label]) => (
                <div className="metric" key={label}>
                  <strong className="font-brand text-5xl">{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative px-6 py-24 sm:px-10 lg:px-14">
        <div className="relative z-10 grid gap-10 border-y border-white/16 py-16 lg:grid-cols-[0.7fr_1.9fr]">
          <p className="section-kicker">04 / Method</p>
          <div className="grid gap-4 sm:grid-cols-4">
            {process.map((item, index) => (
              <div className="process-step" key={item}>
                <Star className="size-4 text-fuchsia-300" />
                <span className="font-brand text-xs text-white/45">0{index + 1}</span>
                <strong className="font-display text-3xl font-semibold">{item}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative px-6 pb-28 pt-10 sm:px-10 lg:px-14">
        <div className="join-panel" id="join">
          <div>
            <p className="section-kicker">Applications Open</p>
            <h2 className="font-display mt-5 max-w-[900px] text-[clamp(3.8rem,9vw,9rem)] uppercase leading-[0.82]">
              Step Into The Frame
            </h2>
          </div>
          <a
            className="group inline-flex h-16 w-fit items-center rounded-full border border-white bg-white pl-8 pr-2 text-sm font-black text-black"
            href="mailto:hello@astramodel.house"
          >
            Send Portfolio
            <span className="ml-7 grid size-12 place-items-center rounded-full bg-black text-white transition group-hover:rotate-45">
              <ArrowUpRight className="size-5" />
            </span>
          </a>
        </div>

        <footer className="mt-12 flex flex-col gap-6 text-xs font-bold uppercase tracking-[0.28em] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <span>
            Astra Model House. Developed by Mutlu Kurt. Released under the MIT
            License.
          </span>
          <div className="flex gap-5">
            {[siInstagram, siBehance, siX].map((icon) => (
              <a aria-label={icon.title} href="#" className="social-link" key={icon.title}>
                <SimpleIcon icon={icon} />
              </a>
            ))}
          </div>
        </footer>
      </section>
    </main>
  );
}
