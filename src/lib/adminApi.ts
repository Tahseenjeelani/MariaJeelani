import type { User } from 'firebase/auth';
import { backendUrl } from '@/lib/backend';

export type Submission = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string | null;
  ip?: string;
  userAgent?: string;
};

export type SubmissionPage = {
  submissions: Submission[];
  hasMore: boolean;
  nextCursor: string | null;
};

export type DashboardStats = {
  totalVisits: number;
  totalSubmissions: number;
  recentSubmissions: Submission[];
};

export class AdminApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'AdminApiError';
    this.status = status;
  }
}

async function authorizedFetch(user: User, path: string, init: RequestInit = {}): Promise<Response> {
  let token: string;
  try {
    token = await user.getIdToken();
  } catch {
    throw new AdminApiError(401, 'Your session has expired. Please sign in again.');
  }

  let endpoint: string;
  try {
    endpoint = backendUrl(path);
  } catch (error) {
    throw new AdminApiError(
      503,
      error instanceof Error ? error.message : 'The backend URL is not configured.',
    );
  }

  try {
    const headers = new Headers(init.headers);
    headers.set('Authorization', `Bearer ${token}`);
    return await fetch(endpoint, { ...init, headers, cache: 'no-store' });
  } catch {
    throw new AdminApiError(503, 'Unable to connect to the admin service. Please try again.');
  }
}

async function request<T>(user: User, path: string, init: RequestInit = {}): Promise<T> {
  const response = await authorizedFetch(user, path, init);
  const result = (await response.json().catch(() => null)) as {
    success?: boolean;
    message?: string;
    data?: T;
  } | null;
  if (!response.ok || !result?.success) {
    throw new AdminApiError(
      response.status,
      result?.message || 'The admin request could not be completed. Please try again.',
    );
  }
  return result.data as T;
}

export function getDashboardStats(user: User) {
  return request<DashboardStats>(user, '/api/admin/stats');
}

export function listSubmissions(user: User, cursor?: string | null) {
  const query = cursor ? `?cursor=${encodeURIComponent(cursor)}` : '';
  return request<SubmissionPage>(user, `/api/admin/submissions${query}`);
}

export function getSubmission(user: User, id: string) {
  return request<Submission>(user, `/api/admin/submissions/${encodeURIComponent(id)}`);
}

export async function deleteSubmission(user: User, id: string) {
  return request<{ message: string }>(
    user,
    `/api/admin/submissions/${encodeURIComponent(id)}`,
    { method: 'DELETE' },
  );
}

export async function downloadSubmissionsCsv(user: User): Promise<Blob> {
  const response = await authorizedFetch(user, '/api/admin/submissions.csv');
  if (!response.ok) {
    const result = (await response.json().catch(() => null)) as { message?: string } | null;
    throw new AdminApiError(
      response.status,
      result?.message || 'Unable to export submissions. Please try again.',
    );
  }
  if (!response.headers.get('content-type')?.includes('text/csv')) {
    throw new AdminApiError(502, 'The admin service returned an invalid export.');
  }
  return response.blob();
}
