import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { canonical, site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: `How ${site.name} handles project enquiry information.`,
  alternates: canonical('/privacy'),
};

export default function Privacy() {
  return (
    <main id="main-content" className="legal-page">
      <div className="container">
        <Link href="/" className="back-link">
          <ArrowLeft size={17} /> Back to home
        </Link>
        <span className="eyebrow">THE IMPORTANT DETAILS</span>
        <h1>
          Privacy policy<span>.</span>
        </h1>
        <p className="legal-intro">
          We believe a thoughtful digital experience includes being clear about your information.
        </p>
        <div className="legal-content">
          <h2>What this website collects</h2>
          <p>
            When you submit a project enquiry, we collect the name, email address, project category
            and description you provide. Business name, approximate budget and timeline are
            optional. The website also uses a local theme preference stored in your browser.
          </p>
          <h2>Why information is collected</h2>
          <p>
            Enquiry information is used to understand your project requirements and, where a project
            channel is configured, route your enquiry to the appropriate recipient. Please do not
            include passwords, financial details or other sensitive information in the form.
          </p>
          <h2>How enquiries are handled</h2>
          <p>
            Enquiries are validated on the server. They are saved to the configured local storage
            location or forwarded to a privately configured webhook. This deployment does not send a
            confirmation email unless an external notification service has been configured by the
            operator. No public endpoint exposes submitted enquiries.
          </p>
          <h2>Interactive previews and the JMT Core guide</h2>
          <p>
            Portfolio demonstrations use fictional sample data and local browser state. File
            selections in the education preview are not uploaded. The JMT Core guide is a local scripted
            preview unless an AI integration is explicitly configured; messages may then be sent to
            that configured service. Do not share sensitive information in the guide.
          </p>
          <h2>Cookies and third-party services</h2>
          <p>
            This website does not install analytics or advertising cookies. Fonts and visual assets
            are served locally. The theme preference is stored in local storage and can be cleared
            through your browser settings. Any future external integration should be documented here
            before it is enabled.
          </p>
          <h2>Retention and requests</h2>
          <p>
            Enquiry information should only be retained as long as needed for the project discussion
            and any applicable obligations. To request access, correction or deletion, use the{' '}
            <Link href="/contact">project enquiry form</Link> and identify the relevant request or
            enquiry reference. No separate contact address is published until it has been supplied
            and verified.
          </p>
          <h2>Changes</h2>
          <p>
            This policy may be updated as the website and its integrations evolve. The current
            version is published on this page.
          </p>
        </div>
      </div>
    </main>
  );
}
