import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { Closing, PageHeader, SectionHead, Status } from '../components/ui';
import { coreValues, founders, products } from '../data/content';

export default function About() {
  return (
    <>
      <Seo
        title="About Us | Softech Infocom Pvt. Ltd."
        description="Softech Infocom Pvt. Ltd. is a software development and technology company committed to creating innovative digital products and software solutions."
      />
      <PageHeader label="About Softech Infocom Pvt. Ltd." title="Building Digital Foundations for Tomorrow." />

      {/* Who we are */}
      <section className="py-20 sm:py-28">
        <div className="container-x grid gap-x-8 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="label">Who We Are</p>
            <p className="mt-5 text-2xl leading-snug font-medium text-ink sm:text-[1.75rem]">
              Softech Infocom Pvt. Ltd. is a software development and technology company committed to creating innovative digital
              products and software solutions.
            </p>
            <div className="mt-8 space-y-5 text-lg">
              <p>
                We focus on transforming ideas into functional, user-friendly, and technology-driven platforms that address
                real-world needs.
              </p>
              <p>
                Our work includes developing consumer-facing applications, internal business management systems, and integrated
                enterprise solutions.
              </p>
              <p>
                We believe technology has the power to simplify processes, connect people, and create new opportunities. Through
                continuous development and innovation, we aim to build solutions that make a meaningful difference.
              </p>
            </div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <p className="label">Our Product Portfolio</p>
            <ul className="mt-5 border-b border-ink">
              {products.map((p) => (
                <li key={p.id} className="border-t border-ink py-5">
                  <Link to={`/products#${p.id}`} className="display text-2xl text-ink transition-colors hover:text-blue">
                    {p.name}
                  </Link>
                  <p className="mt-1 text-[15px]">{p.kind}</p>
                  <Status status={p.status} className="mt-3" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Founders */}
      <section className="border-t border-rule py-20 sm:py-28">
        <div className="container-x">
          <p className="label">Our Founders</p>
          <h2 className="display mt-4 text-[clamp(2rem,4.2vw,3.5rem)]">Founders of Softech Infocom.</h2>
          <div className="mt-14 grid gap-x-8 gap-y-14 lg:grid-cols-2">
            {founders.map((f) => (
              <article key={f.name} className="border-t border-ink pt-7">
                <div className="flex items-center gap-6">
                  <img
                    src={`/team/${f.photo}.webp`}
                    alt={f.name}
                    width="560"
                    height="560"
                    loading="lazy"
                    decoding="async"
                    className="h-28 w-28 shrink-0 bg-[#f3f3f3] sm:h-36 sm:w-36"
                  />
                  <div>
                    <p className="label">Founder</p>
                    <h3 className="display mt-2 text-3xl sm:text-4xl">{f.name}</h3>
                    <p className="mt-2 font-semibold text-ink">{f.role}</p>
                  </div>
                </div>
                <div className="mt-7 space-y-4">
                  {f.bio.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Mission and vision */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="container-x grid gap-x-8 gap-y-14 lg:grid-cols-2">
          <div className="border-t border-ink pt-6">
            <h2 className="label">Our Mission</h2>
            <p className="display mt-6 text-[clamp(1.5rem,2.6vw,2.125rem)] leading-[1.18] text-ink">
              To develop innovative, reliable, and accessible software solutions that simplify processes, empower businesses, and
              create better digital experiences.
            </p>
          </div>
          <div className="border-t border-ink pt-6">
            <h2 className="label">Our Vision</h2>
            <p className="display mt-6 text-[clamp(1.5rem,2.6vw,2.125rem)] leading-[1.18] text-ink">
              To establish Softech Infocom as a trusted technology company recognised for building impactful digital products and
              intelligent software solutions across diverse industries.
            </p>
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className="py-20 sm:py-28">
        <div className="container-x">
          <p className="label">Our Core Values</p>
          <dl className="mt-8 border-b border-ink">
            {coreValues.map((v) => (
              <div key={v.title} className="grid gap-x-8 gap-y-2 border-t border-ink py-7 lg:grid-cols-12">
                <dt className="display text-2xl text-ink sm:text-[1.75rem] lg:col-span-5">{v.title}</dt>
                <dd className="text-lg lg:col-span-6 lg:col-start-7">{v.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-ink py-20 text-white sm:py-28">
        <div className="container-x">
          <SectionHead onDark label="Our Philosophy" title="Technology Should Create Value, Not Complexity." />
          <div className="mt-12 grid gap-8 border-t border-white/40 pt-8 lg:grid-cols-12">
            <p className="text-lg text-white/80 lg:col-span-6">
              At Softech Infocom, we approach every development initiative with a clear purpose. We focus on understanding the
              problem, identifying the right solution, and building technology that is practical, efficient, and relevant.
            </p>
            <p className="text-2xl leading-snug font-semibold lg:col-span-5 lg:col-start-8">
              We don&apos;t just build software. We build solutions designed to make everyday processes better.
            </p>
          </div>
        </div>
      </section>

      <Closing
        title="Let's Shape the Future Through Technology."
        text="Connect with Softech Infocom Pvt. Ltd. and explore how we can turn ideas into digital solutions."
      />
    </>
  );
}
