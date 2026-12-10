import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import Filmstrip from '../components/Filmstrip';
import ProcessSteps from '../components/ProcessSteps';
import { Button, Closing, SectionHead, Shot, Status, TextLink } from '../components/ui';
import { heroPills, domains, expertise, products, whyUs, howWeWork } from '../data/content';

export default function Home() {
  return (
    <>
      <Seo
        title="Softech Infocom Pvt. Ltd. | Building Technology. Enabling Growth."
        description="Softech Infocom Pvt. Ltd. designs, develops and delivers digital products and software solutions that simplify operations and empower businesses."
      />
      <Hero />
      <About />
      <Expertise />
      <Products />
      <WhyUs />
      <HowWeWork />
      <Closing
        title="Have an Idea? Let's Build It Together."
        text="Whether you're looking for a software development partner, exploring digital solutions, or interested in our products, we'd love to connect."
      />
    </>
  );
}

function Hero() {
  return (
    <section className="pb-20 sm:pb-28">
      <div className="container-x pt-12 sm:pt-20">
        <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2">
          <p className="label text-ink!">Building Technology. Enabling Growth.</p>
          <ul className="label flex flex-wrap gap-x-6 gap-y-1">
            {heroPills.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>

        <h1 className="display mt-8 max-w-[17ch] text-[clamp(2.75rem,8vw,6.75rem)] leading-[0.96]">
          Technology That Moves Businesses Forward.
        </h1>

        <div className="mt-12 grid gap-8 border-t border-ink pt-8 lg:grid-cols-12">
          <p className="text-xl leading-snug font-medium text-ink sm:text-2xl lg:col-span-5">
            At Softech Infocom Pvt. Ltd., we believe technology should make life simpler and businesses smarter.
          </p>
          <p className="lg:col-span-4">
            We design, develop, and deliver digital products and software solutions that address real-world challenges. From
            consumer-focused applications to integrated business management systems, we build technology that creates meaningful value.
          </p>
          <div className="flex flex-wrap items-start gap-3 lg:col-span-3 lg:flex-col lg:items-end">
            <Button to="/products">Explore Our Products</Button>
            <Button to="/contact" variant="outline">
              Let&apos;s Connect
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-16 sm:mt-20">
        <Filmstrip />
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="border-t border-rule py-20 sm:py-28">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="label">About Softech Infocom</p>
            <h2 className="display mt-4 text-[clamp(2rem,4.2vw,3.5rem)]">Creating Smarter Digital Experiences.</h2>
          </div>
          <div className="space-y-5 text-lg lg:col-span-6 lg:col-start-7">
            <p>
              Softech Infocom Pvt. Ltd. is a technology-driven software development company focused on building innovative digital
              products and practical software solutions.
            </p>
            <p>
              Our approach combines technology, innovation, and business understanding to develop applications and systems that
              improve efficiency and simplify complex processes.
            </p>
            <p>
              With products spanning astrology technology, human resource management, investment management, and enterprise
              solutions, we continue to explore new possibilities in the digital landscape.
            </p>
            <p className="pt-3 text-2xl leading-snug font-semibold text-ink">
              Our objective is simple: build reliable technology that makes a difference.
            </p>
            <div className="pt-4">
              <TextLink to="/about">Know More About Us</TextLink>
            </div>
          </div>
        </div>

        <ul className="mt-16 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {domains.map((d) => (
            <li key={d.title} className="border-t border-ink py-5">
              <p className="text-lg font-semibold text-ink">{d.title}</p>
              <Link to={d.to} className="mt-1 inline-block text-[15px] text-muted underline-offset-4 hover:text-blue hover:underline">
                {d.product}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Expertise() {
  return (
    <section className="bg-paper py-20 sm:py-28">
      <div className="container-x">
        <SectionHead
          label="Our Expertise"
          title="Technology Solutions for Modern Requirements."
          action={<TextLink to="/services">View all services</TextLink>}
        />
        <dl className="mt-14 border-b border-ink">
          {expertise.map((e) => (
            <div key={e.title} className="grid gap-x-8 gap-y-2 border-t border-ink py-7 lg:grid-cols-12">
              <dt className="display text-2xl text-ink sm:text-[1.75rem] lg:col-span-5">{e.title}</dt>
              <dd className="text-lg lg:col-span-6 lg:col-start-7">{e.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Products() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-x">
        <SectionHead
          label="Our Products"
          title="Innovation That Solves Real Problems."
          text="We develop digital products with a focus on usability, functionality, and practical value. Our growing product portfolio reflects our commitment to building technology across different domains."
        />

        <div className="mt-14 border-b border-ink">
          {products.map((p) => (
            <article key={p.id} className="grid items-start gap-x-8 gap-y-6 border-t border-ink py-8 lg:grid-cols-12">
              <Link to={`/products#${p.id}`} className="lg:col-span-5" aria-label={`${p.name}: see the product`}>
                <Shot product={p.id} src={p.screens[0].src} alt={p.screens[0].alt} sizes="(min-width: 1024px) 500px, 100vw" />
              </Link>
              <div className="lg:col-span-4">
                <p className="label">{p.kind}</p>
                <h3 className="display mt-3 text-4xl sm:text-5xl">
                  <Link to={`/products#${p.id}`} className="transition-colors hover:text-blue">
                    {p.name}
                  </Link>
                </h3>
                <p className="mt-5">{p.summary}</p>
              </div>
              <div className="flex flex-col items-start gap-4 lg:col-span-3 lg:items-end lg:text-right">
                <Status status={p.status} />
                {p.url && <TextLink href={p.url}>{p.urlLabel}</TextLink>}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <Button to="/products">Discover Our Products</Button>
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="bg-ink py-20 text-white sm:py-28">
      <div className="container-x">
        <SectionHead onDark label="Why Choose Us?" title="Built on Innovation. Driven by Purpose." />
        <ul className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          {whyUs.map((w) => (
            <li key={w.title} className="border-t border-white/40 pt-5">
              <h3 className="text-xl font-semibold text-white">{w.title}</h3>
              <p className="mt-3 text-[15px] text-white/75">{w.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function HowWeWork() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-x">
        <SectionHead label="How We Work" title="A Thoughtful Approach to Technology." className="mb-14" />
        <ProcessSteps steps={howWeWork} />
      </div>
    </section>
  );
}
