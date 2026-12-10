import Seo from '../components/Seo';
import ProcessSteps from '../components/ProcessSteps';
import { Button, Closing, PageHeader, SectionHead } from '../components/ui';
import { services, developmentProcess } from '../data/content';

export default function Services() {
  return (
    <>
      <Seo
        title="Services | Softech Infocom Pvt. Ltd."
        description="Custom software, web and mobile applications, HR & payroll, ERP, investment management solutions, and software maintenance & support."
      />
      <PageHeader
        label="Our Services"
        title="Technology Solutions Designed Around Your Business."
        text="At Softech Infocom Pvt. Ltd., we help businesses and organisations leverage technology to simplify operations, improve efficiency, and create better digital experiences."
      >
        <p className="mt-5 max-w-2xl">
          From customised software development to enterprise-oriented solutions, we focus on building technology that aligns with
          your requirements and business objectives.
        </p>
        <div className="mt-10">
          <Button to="/contact">Discuss Your Project</Button>
        </div>
      </PageHeader>

      <section className="py-20 sm:py-24">
        <div className="container-x">
          <ol className="border-b border-ink">
            {services.map((s, i) => (
              <li key={s.title} className="grid gap-x-8 gap-y-4 border-t border-ink py-9 first:border-t-0 first:pt-0 lg:grid-cols-12">
                <span className="font-mono text-sm text-muted lg:col-span-1 lg:pt-2">{String(i + 1).padStart(2, '0')}</span>
                <h2 className="display text-[1.75rem] sm:text-[2rem] lg:col-span-4">{s.title}</h2>
                <div className="space-y-4 text-lg lg:col-span-6 lg:col-start-7">
                  {s.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {s.list && (
                    <>
                      <p className="pt-2 text-base font-semibold text-ink">{s.listTitle}</p>
                      <ul className="grid gap-x-8 border-b border-rule text-base sm:grid-cols-2">
                        {s.list.map((l) => (
                          <li key={l} className="border-t border-rule py-3 font-medium text-ink">
                            {l}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-ink py-20 text-white sm:py-28">
        <div className="container-x">
          <SectionHead onDark label="Our Development Process" title="A Structured Approach. A Clear Vision. Better Solutions." className="mb-14" />
          <ProcessSteps steps={developmentProcess} onDark />
        </div>
      </section>

      <Closing
        title="Let's Build the Right Solution for Your Business."
        text="Have a software requirement or a new idea? Let's discuss how technology can help bring it to life."
        cta="Discuss Your Project"
      />
    </>
  );
}
