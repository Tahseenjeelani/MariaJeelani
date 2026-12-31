'use client';

import { useCallback, useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  Download,
  Eye,
  LoaderCircle,
  LogOut,
  RefreshCw,
  Trash2,
  X,
} from 'lucide-react';
import {
  AdminApiError,
  deleteSubmission,
  downloadSubmissionsCsv,
  getDashboardStats,
  getSubmission,
  listSubmissions,
  type DashboardStats,
  type Submission,
} from '@/lib/adminApi';

function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : 'The request could not be completed. Please try again.';
}

function formatDate(value: string | null) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeStyle: 'short' }).format(date);
}

export function AdminDashboard({
  user,
  authError,
  onLogout,
  onSessionExpired,
}: {
  user: User;
  authError: string;
  onLogout: () => void;
  onSessionExpired: () => void;
}) {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [detailOpen, setDetailOpen] = useState(false);
  const [detail, setDetail] = useState<Submission | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<Submission | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [exporting, setExporting] = useState(false);

  const handleError = useCallback(
    (reason: unknown) => {
      if (reason instanceof AdminApiError && reason.status === 401) {
        onSessionExpired();
        return;
      }
      setError(errorMessage(reason));
    },
    [onSessionExpired],
  );

  const refresh = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [nextStats, page] = await Promise.all([
        getDashboardStats(user),
        listSubmissions(user),
      ]);
      setStats(nextStats);
      setSubmissions(page.submissions);
      setNextCursor(page.nextCursor);
      setHasMore(page.hasMore);
      setHasLoadedOnce(true);
    } catch (reason) {
      handleError(reason);
    } finally {
      setLoading(false);
    }
  }, [handleError, user]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  useEffect(() => {
    if (!detailOpen && !deleteTarget) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setDetailOpen(false);
      setDeleteTarget(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [detailOpen, deleteTarget]);

  async function loadMore() {
    if (!nextCursor || loadingMore) return;
    setLoadingMore(true);
    setError('');
    try {
      const page = await listSubmissions(user, nextCursor);
      setSubmissions((current) => [...current, ...page.submissions]);
      setNextCursor(page.nextCursor);
      setHasMore(page.hasMore);
    } catch (reason) {
      handleError(reason);
    } finally {
      setLoadingMore(false);
    }
  }

  async function openDetail(id: string) {
    setDetailOpen(true);
    setDetail(null);
    setDetailError('');
    setDetailLoading(true);
    try {
      setDetail(await getSubmission(user, id));
    } catch (reason) {
      if (reason instanceof AdminApiError && reason.status === 401) onSessionExpired();
      else setDetailError(errorMessage(reason));
    } finally {
      setDetailLoading(false);
    }
  }

  function closeDetail() {
    setDetailOpen(false);
    setDetail(null);
    setDetailError('');
  }

  async function confirmDelete() {
    if (!deleteTarget || deleting) return;
    setDeleting(true);
    setError('');
    try {
      await deleteSubmission(user, deleteTarget.id);
      setDeleteTarget(null);
      await refresh();
      setNotice('Submission deleted. Dashboard totals have been refreshed.');
    } catch (reason) {
      handleError(reason);
    } finally {
      setDeleting(false);
    }
  }

  async function exportCsv() {
    if (exporting) return;
    setExporting(true);
    setError('');
    setNotice('');
    try {
      const blob = await downloadSubmissionsCsv(user);
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'submissions.csv';
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 0);
      setNotice('CSV export downloaded.');
    } catch (reason) {
      handleError(reason);
    } finally {
      setExporting(false);
    }
  }

  return (
    <div className="admin-dashboard">
      <div className="admin-toolbar">
        <nav aria-label="Admin navigation">
          <a href="#overview">Overview</a>
          <a href="#submissions">Contact submissions</a>
          <a href="#visitor-statistics">Visitor statistics</a>
        </nav>
        <div className="admin-toolbar-actions">
          <button type="button" className="button button-outline" onClick={() => void refresh()} disabled={loading}>
            <RefreshCw size={16} aria-hidden="true" /> Refresh
          </button>
          <button type="button" className="button button-outline" onClick={onLogout}>
            <LogOut size={16} aria-hidden="true" /> Logout
          </button>
        </div>
      </div>

      {authError && <p className="form-error" role="alert">{authError}</p>}
      {notice && <p className="admin-notice" role="status">{notice}</p>}
      {error && <p className="form-error" role="alert">{error}</p>}

      <section id="overview" className="admin-section" aria-labelledby="admin-overview-heading">
        <div className="admin-section-heading">
          <div>
            <p className="eyebrow">OVERVIEW</p>
            <h1 id="admin-overview-heading">JMT Core Admin</h1>
            <p>Real enquiry and visitor data from Firestore through the Render backend.</p>
          </div>
          <button type="button" className="button button-primary admin-export" onClick={() => void exportCsv()} disabled={exporting}>
            {exporting ? <LoaderCircle size={17} className="spin" aria-hidden="true" /> : <Download size={17} aria-hidden="true" />}
            {exporting ? 'Preparing CSV…' : 'Download CSV'}
          </button>
        </div>

        <div className="admin-stats-grid">
          <article className="admin-card">
            <span>Total website visits</span>
            <strong>{stats?.totalVisits ?? '—'}</strong>
            <p>Approximate browser tab sessions</p>
          </article>
          <article className="admin-card">
            <span>Total contact submissions</span>
            <strong>{stats?.totalSubmissions ?? '—'}</strong>
            <p>Saved in contact_submissions</p>
          </article>
          <article className="admin-card">
            <span>Recent contact submissions</span>
            <strong>{stats?.recentSubmissions.length ?? '—'}</strong>
            <p>Latest five enquiries</p>
          </article>
        </div>

        {stats && stats.recentSubmissions.length > 0 && (
          <div className="admin-recent">
            <h2>Recent enquiries</h2>
            <ul>
              {stats.recentSubmissions.map((submission) => (
                <li key={submission.id}>
                  <span>{submission.name} · {submission.subject}</span>
                  <time dateTime={submission.createdAt || undefined}>{formatDate(submission.createdAt)}</time>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section id="visitor-statistics" className="admin-section admin-visitor-section" aria-labelledby="visitor-statistics-heading">
        <p className="eyebrow">VISITOR STATISTICS</p>
        <h2 id="visitor-statistics-heading">Approximate session counter</h2>
        <p>
          {stats?.totalVisits ?? '—'} visits are recorded using one successful request per browser tab
          session. This is not a unique-person count. Daily statistics are not enabled.
        </p>
      </section>

      <section id="submissions" className="admin-section" aria-labelledby="submissions-heading">
        <div className="admin-section-heading">
          <div>
            <p className="eyebrow">CONTACT SUBMISSIONS</p>
            <h2 id="submissions-heading">Enquiries</h2>
          </div>
          <span className="admin-count">{stats?.totalSubmissions ?? '—'} total</span>
        </div>

        {loading ? (
          <div className="admin-loading" role="status"><LoaderCircle size={20} className="spin" aria-hidden="true" /> Loading submissions…</div>
        ) : !hasLoadedOnce && error ? (
          <div className="admin-empty" role="alert">
            Submissions could not be loaded. Use Refresh to try again.
          </div>
        ) : submissions.length === 0 ? (
          <div className="admin-empty">No contact submissions yet.</div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr><th>Name</th><th>Email</th><th>Subject</th><th>Date</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {submissions.map((submission) => (
                  <tr key={submission.id}>
                    <td data-label="Name">{submission.name}</td>
                    <td data-label="Email"><a href={`mailto:${submission.email}`}>{submission.email}</a></td>
                    <td data-label="Subject">{submission.subject}</td>
                    <td data-label="Date"><time dateTime={submission.createdAt || undefined}>{formatDate(submission.createdAt)}</time></td>
                    <td data-label="Actions">
                      <div className="admin-row-actions">
                        <button type="button" className="admin-text-button" onClick={() => void openDetail(submission.id)}><Eye size={15} aria-hidden="true" /> View</button>
                        <button type="button" className="admin-text-button admin-danger-text" onClick={() => setDeleteTarget(submission)}><Trash2 size={15} aria-hidden="true" /> Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {hasMore && (
          <button type="button" className="button button-outline admin-load-more" onClick={() => void loadMore()} disabled={loadingMore}>
            {loadingMore ? <LoaderCircle size={17} className="spin" aria-hidden="true" /> : null}
            {loadingMore ? 'Loading more…' : 'Load more submissions'}
          </button>
        )}
      </section>

      {detailOpen && (
        <div className="admin-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) closeDetail(); }}>
          <section className="admin-modal" role="dialog" aria-modal="true" aria-labelledby="submission-detail-heading">
            <div className="admin-modal-header">
              <h2 id="submission-detail-heading">Submission detail</h2>
              <button type="button" className="admin-icon-button" aria-label="Close submission detail" onClick={closeDetail}><X size={20} aria-hidden="true" /></button>
            </div>
            {detailLoading ? (
              <div className="admin-loading" role="status"><LoaderCircle size={20} className="spin" aria-hidden="true" /> Loading submission…</div>
            ) : detailError ? (
              <p className="form-error" role="alert">{detailError}</p>
            ) : detail ? (
              <dl className="admin-detail-list">
                <div><dt>Name</dt><dd>{detail.name}</dd></div>
                <div><dt>Email</dt><dd>{detail.email}</dd></div>
                <div><dt>Subject</dt><dd>{detail.subject}</dd></div>
                <div><dt>Date</dt><dd>{formatDate(detail.createdAt)}</dd></div>
                <div className="admin-message-field"><dt>Message</dt><dd className="admin-message">{detail.message}</dd></div>
              </dl>
            ) : null}
          </section>
        </div>
      )}

      {deleteTarget && (
        <div className="admin-modal-backdrop">
          <section className="admin-modal admin-confirm" role="alertdialog" aria-modal="true" aria-labelledby="delete-submission-heading" aria-describedby="delete-submission-description">
            <div className="admin-modal-header">
              <h2 id="delete-submission-heading">Delete submission?</h2>
              <button type="button" className="admin-icon-button" aria-label="Cancel deletion" onClick={() => setDeleteTarget(null)} disabled={deleting}><X size={20} aria-hidden="true" /></button>
            </div>
            <p id="delete-submission-description">
              This permanently deletes the enquiry from <strong>{deleteTarget.name}</strong> ({deleteTarget.email}). This action cannot be undone.
            </p>
            <div className="admin-confirm-actions">
              <button type="button" className="button button-outline" onClick={() => setDeleteTarget(null)} disabled={deleting} autoFocus>Cancel</button>
              <button type="button" className="button button-danger" onClick={() => void confirmDelete()} disabled={deleting}>
                {deleting ? <LoaderCircle size={17} className="spin" aria-hidden="true" /> : <Trash2 size={17} aria-hidden="true" />}
                {deleting ? 'Deleting…' : 'Delete submission'}
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
