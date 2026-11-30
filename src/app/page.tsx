import Link from "next/link";
import { ArrowRight, CheckCircle2, ClipboardCheck, Layers3, ShieldCheck } from "lucide-react";

import { FadeIn } from "@/components/marketing/motion";
import { Section } from "@/components/marketing/section";
import {
  FrameworkGraph,
  GovernanceModel,
  TraceabilityFlow,
} from "@/components/marketing/visuals";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  outcomes,
  pillars,
  prioritySegments,
  supportingSubheads,
  brandPromise,
} from "@/lib/site-data";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <>
      <section className="overflow-hidden border-b border-white/10 bg-[#03111d] text-white [background-image:radial-gradient(circle_at_85%_10%,rgba(0,130,112,0.2),transparent_40%)]">
        <div className="site-shell grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 lg:py-28">
          <FadeIn>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#00d3b2] sm:text-sm">
              Security compliance, made clear
            </p>
            <h1 className="mt-5 max-w-3xl text-balance text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Make compliance a source of confidence.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75 sm:text-xl">
              Expert guidance and practical tools to help you understand risk, focus your effort,
              and move forward with clarity.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
              <Link href="/contact" className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#00c8a5] px-6 py-3 font-semibold text-[#03111d] transition hover:bg-[#38dec1]">
                Start a conversation <ArrowRight className="ml-3 h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/how-it-works" className="border-b border-[#00c8a5] pb-1 font-medium text-white transition hover:text-[#5ce5ce]">
                Explore how we work
              </Link>
            </div>
          </FadeIn>
          <FadeIn delay={0.12}>
            <div className="rounded-2xl border border-white/15 bg-white/[0.035] p-7 sm:p-9">
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Your path to clarity</h2>
              <ol className="mt-5 divide-y divide-white/15">
                {["Understand your position", "Prioritize what matters", "Build lasting confidence"].map((step, index) => (
                  <li key={step} className="flex items-center gap-5 py-5 text-base font-medium sm:text-lg">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#00d3b2] text-[#00d3b2]" aria-hidden="true">{index + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </FadeIn>
        </div>
        <div className="site-shell">
          <ul className="grid gap-6 border-t border-white/20 py-8 sm:grid-cols-3 sm:gap-4">
            {[
              { icon: ShieldCheck, label: "Risk & readiness" },
              { icon: Layers3, label: "Controls & evidence" },
              { icon: ClipboardCheck, label: "Audit & assurance" },
            ].map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-4 text-base font-medium sm:justify-center">
                <Icon className="h-7 w-7 shrink-0 text-[#00d3b2]" aria-hidden="true" />{label}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <div className="site-shell pt-6"><Link href="/platform#workbenches" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">See representative COMPLY Workbench screenshots <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></div>

      <Section
        eyebrow="Who COMPLY helps"
        title="Practical compliance support for small and mid-size companies at every stage of maturity."
        description="Whether you are building a program, strengthening an established one, or responding to a new requirement, COMPLY provides credible progress without requiring a large in-house compliance function."
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {prioritySegments.map((segment) => {
            const Icon = segment.icon;
            return (
              <Card key={segment.title} className="h-full bg-card/80">
                <CardContent className="flex h-full flex-col p-5">
                  <Icon className="mb-5 h-7 w-7 text-primary" />
                  <h3 className="font-semibold leading-6">{segment.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {segment.description}
                  </p>
                  <div className="mt-auto border-t border-border pt-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                      Typical trigger
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {segment.trigger}
                    </p>
                    <Link
                      href="/services#start-here"
                      className={cn(
                        buttonVariants({ variant: "outline", size: "sm" }),
                        "mt-4 h-auto min-h-7 w-full justify-center rounded-md px-2 py-1 text-center text-xs leading-4 whitespace-normal",
                      )}
                    >
                      <span className="min-w-0 break-words text-center">{segment.firstOffer}</span>
                      <ArrowRight className="ml-1 h-3.5 w-3.5 shrink-0" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </Section>

      <Section
        eyebrow="COMPLY solution"
        title={brandPromise}
      >
        <div className="grid gap-4 lg:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Card key={pillar.title} className="h-full bg-card/80">
                <CardContent className="flex h-full gap-4 p-6">
                  <Icon className="mt-1 h-8 w-8 shrink-0 text-primary" />
                  <div>
                    <h3 className="text-xl font-semibold">{pillar.title}</h3>
                    <p className="mt-3 leading-7 text-muted-foreground">{pillar.description}</p>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {pillar.detailedDescription}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </Section>

      <Section
        eyebrow="Model foundations"
        title="The compliance model behind defensible evidence."
        description="These principles connect Unified Controls, UCC (Universal Control Criteria), evidence artifacts, traceability, risk, and governance into one auditable operating model."
        className="bg-muted/45"
      >
        <div className="grid gap-4 md:grid-cols-2">
          {supportingSubheads.map((subhead) => {
            const Icon = subhead.icon;
            return (
              <Card key={subhead.title} className="h-full bg-card/80">
                <CardContent className="flex h-full gap-4 p-6">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary"
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3 className="font-semibold leading-7">{subhead.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {subhead.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </Section>

      <Section
        eyebrow="Compliance coverage"
        title="One Compliance Program. Multiple Frameworks."
        description="A unified control structure creates reusable evidence across security, privacy, resilience, and governance obligations."
      >
        <div className="max-w-3xl">
          <FrameworkGraph />
        </div>
      </Section>

      <Section
        eyebrow="Evidence traceability"
        title="Requirement -> Control -> Evidence -> Audit Conclusion"
        description="Every conclusion is tied to governance ownership, control operation, and validated evidence."
        titleClassName="whitespace-nowrap"
      >
        <TraceabilityFlow />
      </Section>

      <Section eyebrow="Key outcomes" title="Defensible outcomes for executives and auditors.">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {outcomes.map((outcome) => (
            <Card key={outcome.title} className="h-full bg-card/80">
              <CardContent className="flex h-full items-start gap-4 p-6">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <h3 className="font-semibold">{outcome.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {outcome.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Governance visibility"
        title="Executive oversight without losing operational detail."
        description="COMPLY connects accountability, reviews, control status, and evidence quality into a governance model leaders can act on."
        className="bg-muted/45"
      >
        <GovernanceModel />
      </Section>
    </>
  );
}
