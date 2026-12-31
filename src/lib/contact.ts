import { projectCategories, type Enquiry } from '@/lib/validation';
import { backendUrl } from '@/lib/backend';

export type ContactFormValues = Omit<Enquiry, 'startedAt'>;

export type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
};

export type ContactResponse = {
  success: true;
  message: string;
};

export function mapContactPayload(values: ContactFormValues): ContactPayload {
  const category = projectCategories.find((item) => item.value === values.category);
  const message = [
    values.description.trim(),
    values.business?.trim() ? `Business name: ${values.business.trim()}` : '',
    values.budget?.trim() ? `Approximate budget: ${values.budget.trim()}` : '',
    values.timeline?.trim() ? `Expected timeline: ${values.timeline.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n\n');

  return {
    name: values.name.trim(),
    email: values.email.trim(),
    subject: category?.label || 'Project enquiry',
    message,
    website: values.website || '',
  };
}

function responseMessage(result: unknown, fallback: string): string {
  if (result && typeof result === 'object' && 'message' in result) {
    const message = (result as { message?: unknown }).message;
    if (typeof message === 'string' && message.trim()) return message;
  }
  return fallback;
}

export async function submitContact(values: ContactFormValues): Promise<ContactResponse> {
  const endpoint = backendUrl('/api/contact');
  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(mapContactPayload(values)),
      signal: AbortSignal.timeout(30000),
    });
  } catch {
    throw new Error(
      'We couldn’t connect to the contact service. Your information is still here; please try again.',
    );
  }

  const result: unknown = await response.json().catch(() => null);
  const succeeded =
    response.ok &&
    !!result &&
    typeof result === 'object' &&
    'success' in result &&
    (result as { success?: unknown }).success === true;

  if (!succeeded) {
    throw new Error(
      responseMessage(
        result,
        response.ok
          ? 'The contact service did not confirm your submission. Please try again.'
          : 'Unable to submit your message. Please try again.',
      ),
    );
  }

  return result as ContactResponse;
}
