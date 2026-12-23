'use client';

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Check,
  CheckCheck,
  ChevronRight,
  FileText,
  LayoutDashboard,
  MessageCircle,
  Package,
  Send,
  ShieldCheck,
  Upload,
  X,
} from 'lucide-react';
import type { Project } from '@/lib/projects';
import { DemoIcon } from '@/components/ProjectPreview';

const initialComplaints = [
  { id: 'CMP-001', title: 'Missing inventory item', status: 'Open' },
  { id: 'CMP-002', title: 'Delivery record needs review', status: 'In progress' },
  { id: 'CMP-003', title: 'Incorrect stock count', status: 'Resolved' },
];

export function DemoModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
      dialog?.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className="demo-dialog"
      aria-labelledby="demo-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="demo-dialog-inner">
        <header className="demo-dialog-header">
          <div className={`demo-project-icon ${project.color}`}>
            <DemoIcon type={project.slug} />
          </div>
          <div>
            <span>INTERACTIVE CONCEPT / SAMPLE DATA</span>
            <h2 id="demo-title">{project.title}</h2>
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close demo">
            <X size={23} />
          </button>
        </header>
        <div className="demo-notice">
          <span /> This is a local demonstration. No real accounts, messages or business data are
          connected.
        </div>
        {project.slug === 'business-operations' ? (
          <OperationsDemo />
        ) : project.slug === 'communication-platform' ? (
          <CommunicationDemo />
        ) : (
          <EducationDemo />
        )}
        <footer className="demo-dialog-footer">
          <p>Explore what’s possible. These interfaces are presentation concepts.</p>
          <Link href={`/portfolio/${project.slug}`} onClick={onClose} className="text-link">
            Read the case study <ArrowUpRight size={16} />
          </Link>
        </footer>
      </div>
    </dialog>
  );
}

function OperationsDemo() {
  const [tab, setTab] = useState('Overview');
  const [complaints, setComplaints] = useState(initialComplaints);
  const [activity, setActivity] = useState([
    'Inventory record reviewed',
    'Complaint CMP-003 marked resolved',
    'Sample workspace created',
  ]);
  const tabs = [
    { label: 'Overview', icon: LayoutDashboard },
    { label: 'Complaints', icon: MessageCircle },
    { label: 'Inventory', icon: Package },
    { label: 'Audit', icon: ShieldCheck },
  ];

  function resolve(id: string) {
    setComplaints((items) =>
      items.map((item) => (item.id === id ? { ...item, status: 'Resolved' } : item)),
    );
    setActivity((items) => [`Complaint ${id} marked resolved`, ...items]);
  }

  return (
    <div className="demo-workspace">
      <nav className="demo-tabs" aria-label="Operations demo views">
        {tabs.map(({ label, icon: Icon }) => (
          <button
            type="button"
            key={label}
            className={tab === label ? 'active' : ''}
            onClick={() => setTab(label)}
            aria-pressed={tab === label}
          >
            <Icon size={17} />
            {label}
          </button>
        ))}
      </nav>
      <div className="demo-content">
        <div className="demo-content-heading">
          <h3>{tab === 'Overview' ? 'A clearer view of the everyday.' : tab}</h3>
          <span>FICTIONAL SAMPLE WORKSPACE</span>
        </div>
        {tab === 'Overview' && (
          <>
            <div className="demo-stat-grid">
              <div>
                <span>Open complaints</span>
                <strong>
                  {complaints
                    .filter((item) => item.status !== 'Resolved')
                    .length.toString()
                    .padStart(2, '0')}
                </strong>
                <small>Sample records</small>
              </div>
              <div>
                <span>Inventory items</span>
                <strong>248</strong>
                <small>Sample catalogue</small>
              </div>
              <div>
                <span>Resolved complaints</span>
                <strong>
                  {complaints
                    .filter((item) => item.status === 'Resolved')
                    .length.toString()
                    .padStart(2, '0')}
                </strong>
                <small>In this demo</small>
              </div>
            </div>
            <h4>Recent activity</h4>
            <div className="demo-list">
              {activity.slice(0, 4).map((item, index) => (
                <div key={`${item}-${index}`}>
                  <span className="demo-list-dot" />
                  <span>{item}</span>
                  <small>{index === 0 ? 'Just now' : 'Sample entry'}</small>
                </div>
              ))}
            </div>
          </>
        )}
        {tab === 'Complaints' && (
          <div className="demo-list">
            {complaints.map((item) => (
              <div key={item.id}>
                <span className="demo-record-id">{item.id}</span>
                <span>{item.title}</span>
                <span className={`demo-status ${item.status === 'Resolved' ? 'resolved' : ''}`}>
                  {item.status}
                </span>
                {item.status !== 'Resolved' && (
                  <button type="button" className="demo-action" onClick={() => resolve(item.id)}>
                    Resolve <Check size={13} />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
        {tab === 'Inventory' && (
          <div className="demo-list">
            {[
              { name: 'Sample office supplies', count: 84 },
              { name: 'Sample packaging materials', count: 120 },
              { name: 'Sample equipment', count: 44 },
            ].map((item) => (
              <div key={item.name}>
                <Package size={18} />
                <span>{item.name}</span>
                <strong>{item.count}</strong>
                <small>units</small>
              </div>
            ))}
          </div>
        )}
        {tab === 'Audit' && (
          <div className="demo-list">
            {activity.map((item, index) => (
              <div key={`${item}-${index}`}>
                <ShieldCheck size={18} />
                <span>{item}</span>
                <small>{index === 0 ? 'Just now' : 'Sample entry'}</small>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function CommunicationDemo() {
  const [thread, setThread] = useState('Design team');
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState<Record<string, string[]>>({
    'Design team': ['Here’s the latest direction for the project.', 'That looks great!'],
    'Project updates': ['The sample project brief is ready to explore.'],
    Operations: ['This is a fictional operations conversation.'],
  });
  function send(event: FormEvent) {
    event.preventDefault();
    if (!draft.trim()) return;
    setMessages((previous) => ({ ...previous, [thread]: [...previous[thread], draft.trim()] }));
    setDraft('');
  }
  return (
    <div className="demo-workspace communication-workspace">
      <nav className="demo-tabs" aria-label="Sample conversations">
        {Object.keys(messages).map((name) => (
          <button
            type="button"
            key={name}
            className={thread === name ? 'active' : ''}
            onClick={() => setThread(name)}
            aria-pressed={thread === name}
          >
            <MessageCircle size={17} />
            {name}
            <ChevronRight size={14} />
          </button>
        ))}
      </nav>
      <div className="demo-content">
        <div className="demo-content-heading">
          <h3>{thread}</h3>
          <span>LOCAL DEMO ONLY</span>
        </div>
        <div className="demo-messages" aria-live="polite">
          {messages[thread].map((message, index) => (
            <div
              className={`demo-message ${index > 1 ? 'outgoing' : ''}`}
              key={`${thread}-${index}`}
            >
              <span>{message}</span>
              <small>
                {index > 1 ? 'Local message' : 'Sample message'} <CheckCheck size={12} />
              </small>
            </div>
          ))}
        </div>
        <form className="demo-composer" onSubmit={send}>
          <input
            aria-label="Message to sample conversation"
            placeholder="Write a message to this local demo…"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            maxLength={500}
          />
          <button type="submit" aria-label="Send sample message" disabled={!draft.trim()}>
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}

function EducationDemo() {
  const [tab, setTab] = useState('Courses');
  const [completed, setCompleted] = useState(false);
  const [file, setFile] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState<string[]>([]);
  function choose(event: ChangeEvent<HTMLInputElement>) {
    setFile(event.target.files?.[0]?.name || '');
  }
  return (
    <div className="demo-workspace">
      <nav className="demo-tabs" aria-label="Education demo views">
        {['Courses', 'Messages', 'Files'].map((label) => (
          <button
            type="button"
            key={label}
            className={tab === label ? 'active' : ''}
            onClick={() => setTab(label)}
            aria-pressed={tab === label}
          >
            {label === 'Courses' ? (
              <LayoutDashboard size={17} />
            ) : label === 'Messages' ? (
              <MessageCircle size={17} />
            ) : (
              <FileText size={17} />
            )}
            {label}
          </button>
        ))}
      </nav>
      <div className="demo-content">
        <div className="demo-content-heading">
          <h3>{tab === 'Courses' ? 'A little progress, every day.' : tab}</h3>
          <span>FICTIONAL LEARNING SPACE</span>
        </div>
        {tab === 'Courses' && (
          <div className="demo-course">
            <div className="demo-course-art">
              <span>01</span>
              <div>
                Design
                <br />
                foundations<span>.</span>
              </div>
            </div>
            <div>
              <h4>Introduction to design thinking</h4>
              <p>
                A sample lesson exploring how to frame a useful problem before designing a solution.
              </p>
              <div className="demo-progress">
                <span style={{ width: completed ? '100%' : '65%' }} />
              </div>
              <small>{completed ? 'Lesson complete — 100%' : 'Sample progress — 65%'}</small>
              <button
                type="button"
                className="button button-small button-primary"
                onClick={() => setCompleted(!completed)}
              >
                {completed ? 'Reset lesson' : 'Mark lesson complete'} <Check size={16} />
              </button>
            </div>
          </div>
        )}
        {tab === 'Messages' && (
          <>
            <div className="demo-messages">
              <div className="demo-message">
                <span>Welcome to the sample learning space. What would you like to explore?</span>
                <small>Sample message</small>
              </div>
              {sent.map((item, index) => (
                <div className="demo-message outgoing" key={index}>
                  <span>{item}</span>
                  <small>Local message</small>
                </div>
              ))}
            </div>
            <form
              className="demo-composer"
              onSubmit={(event) => {
                event.preventDefault();
                if (message.trim()) {
                  setSent((items) => [...items, message.trim()]);
                  setMessage('');
                }
              }}
            >
              <input
                aria-label="Message to sample learning space"
                placeholder="Write a sample message…"
                value={message}
                maxLength={500}
                onChange={(event) => setMessage(event.target.value)}
              />
              <button type="submit" aria-label="Send learning message" disabled={!message.trim()}>
                <Send size={18} />
              </button>
            </form>
          </>
        )}
        {tab === 'Files' && (
          <div className="demo-files">
            <label htmlFor="sample-file">
              <Upload size={29} />
              <strong>{file || 'Choose a file to preview'}</strong>
              <span>No file is uploaded. Selection stays in this browser.</span>
              <input id="sample-file" type="file" onChange={choose} />
            </label>
            {file && (
              <p>
                <Check size={16} /> Selected: {file} (local preview only)
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
