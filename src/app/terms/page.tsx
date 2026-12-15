import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Terms and conditions',
  description: 'Terms for using the Maria Jeelani Digital website and its concept previews.',
  alternates: { canonical: '/terms' },
};

export default function Terms() {
  return (
    <main id="main-content" className="legal-page">
      <div className="container">
        <Link href="/" className="back-link">
          <ArrowLeft size={17} /> Back to home
        </Link>
        <span className="eyebrow">THE IMPORTANT DETAILS</span>
        <h1>
          Terms & conditions<span>.</span>
        </h1>
        <p className="legal-intro">
          A clear starting point for exploring our website and working together.
        </p>
        <div className="legal-content">
          <h2>About this website</h2>
          <p>
            Maria Jeelani Digital presents digital services and clearly labelled concept previews.
            The website is informational and does not constitute a binding offer, a service
            agreement or a guarantee of project outcomes.
          </p>
          <h2>Portfolio concepts</h2>
          <p>
            Portfolio examples use fictional sample data and are not claims of verified client work,
            performance statistics, testimonials or delivered features. Interactive demonstrations
            are local to the browser and are not production services. The original project details
            and technology stacks should be verified before replacing these concepts.
          </p>
          <h2>Project enquiries</h2>
          <p>
            Submitting an enquiry does not create a contract or commitment. Scope, timing, fees and
            delivery conditions should be agreed separately in writing before project work begins.
            Optional budget ranges are indicative only and are not published pricing.
          </p>
          <h2>Future divisions</h2>
          <p>
            MJ Logistics is presented as a future division marked Coming Soon. It is not
            operational, and this website does not accept logistics orders or advertise active
            logistics services.
          </p>
          <h2>Intellectual property</h2>
          <p>
            The MJ identity, site design and original demonstration interfaces are presented as part
            of Maria Jeelani Digital. Third-party open-source software remains subject to its
            respective licenses. Do not misrepresent the site or its concept demonstrations as
            verified client work.
          </p>
          <h2>Availability and responsible use</h2>
          <p>
            We aim to keep the website usable, but availability and uninterrupted operation are not
            guaranteed. Do not submit unlawful, abusive or sensitive content, attempt unauthorized
            access or interfere with the website’s operation.
          </p>
          <h2>Questions</h2>
          <p>
            Use the <Link href="/#contact">project enquiry form</Link> for questions about this
            website or its terms. No unverified contact information is published.
          </p>
        </div>
      </div>
    </main>
  );
}
