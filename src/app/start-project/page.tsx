import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { StartProjectForm } from '@/components/StartProjectForm';
import { canonical, site, socialImages } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Start a Project — Guided Project Brief',
  description: `Start your project with ${site.name}: choose a service, describe your requirements, add contact details, budget and timeline (optional), then review and submit your brief.`,
  alternates: canonical('/start-project'),
  openGraph: {
    title: `Start a Project | ${site.name}`,
    description:
      'A guided three-step project brief: project type, your details, then review before you submit.',
    ...(site.url ? { url: '/start-project' } : {}),
    images: socialImages(`Start a project with ${site.name}`),
  },
};

export default function StartProjectPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="START A PROJECT"
        title={
          <>
            Tell us about
            <br />
            <span className="text-muted">your project.</span>
          </>
        }
        intro="Three short steps: choose a service and describe the problem, add your contact details, then review everything before submitting. Budget and timeline are optional — we would rather scope honestly than force a number."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Start a Project' }]}
      />
      <section className="section start-project-section" aria-label="Project brief form">
        <div className="container start-project-container">
          <StartProjectForm />
          <p className="start-note">
            Prefer a shorter form? Use the <a href="/contact">contact page</a> instead — both send
            to the same enquiry system.
          </p>
        </div>
      </section>
    </main>
  );
}
