import { ClipboardCheck, MessageCircle, PhoneCall } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { site } from "@/data/site";
import { PageHero } from "@/components/layout/PageHero";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/Reveal";

export const metadata = pageMeta(
  "Apply Now – Admissions",
  "Apply for a course, internship, project guidance or PhD research support at KC Technology, Trichy.",
  "/apply",
);

const steps = [
  { icon: ClipboardCheck, title: "Submit the form", text: "Tell us the course or service you're interested in." },
  { icon: PhoneCall, title: "We contact you", text: "Our team calls or emails you with fees, duration and batch details." },
  { icon: MessageCircle, title: "Confirm & begin", text: "Choose your batch and start learning with our mentors." },
];

export default function ApplyPage() {
  return (
    <>
      <PageHero
        eyebrow="Admissions"
        title={<>Apply to <span className="text-gradient">KC Technology.</span></>}
        text="Start your application for a course, internship, project guidance, or research support. It takes less than two minutes."
        crumbs={[{ label: "Apply Now" }]}
      />
      <section className="section bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="text-3xl font-bold">How admission works</h2>
            <RevealGroup className="mt-8 space-y-5">
              {steps.map(({ icon: I, title, text }, i) => (
                <RevealItem key={title} className="flex gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-light text-primary ring-1 ring-primary/10">
                    <I className="size-6" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-bold">{i + 1}. {title}</h3>
                    <p className="mt-1 text-sm text-muted">{text}</p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
            <p className="mt-10 text-sm text-muted">
              Questions first? Call <a className="font-semibold text-primary" href={site.phoneHref}>{site.phone}</a>.
            </p>
          </div>
          <Reveal className="card p-6 sm:p-10">
            <h2 className="text-2xl font-bold">Application form</h2>
            <div className="mt-6">
              <EnquiryForm defaultSubject="Admission" submitLabel="Submit Application" courseLabel="Course / Program you are applying for" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
