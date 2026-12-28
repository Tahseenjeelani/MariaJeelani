import {
  ArrowDownLeft,
  ArrowUpRight,
  Bell,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Circle,
  ClipboardList,
  FileText,
  Folder,
  LayoutDashboard,
  MessageCircle,
  MoreHorizontal,
  Package,
  Plus,
  Search,
  Send,
  Settings,
  ShieldCheck,
  Users,
} from 'lucide-react';
import type { ProjectSlug } from '@/lib/projects';

function MiniBrand({ type }: { type: ProjectSlug }) {
  return (
    <span className={`mini-brand mini-brand-${type}`}>
      {type === 'business-operations' ? (
        <LayoutDashboard size={13} />
      ) : type === 'communication-platform' ? (
        <MessageCircle size={13} />
      ) : (
        <BookOpen size={13} />
      )}
    </span>
  );
}

export function ProjectPreview({ type }: { type: ProjectSlug }) {
  if (type === 'business-operations')
    return (
      <div className="product-preview operations-preview" aria-hidden="true">
        <div className="mock-browser">
          <span />
          <span />
          <span />
          <i>workspace / overview</i>
        </div>
        <div className="operations-shell">
          <aside className="mock-sidebar">
            <MiniBrand type={type} />
            <LayoutDashboard />
            <ClipboardList />
            <Package />
            <ShieldCheck />
            <Settings className="mock-settings" />
          </aside>
          <div className="mock-main">
            <div className="mock-top">
              <b>
                Overview<span>.</span>
              </b>
              <div>
                <Search />
                <Bell />
                <span className="mock-avatar">JMT</span>
              </div>
            </div>
            <p className="mock-subtitle">A little clarity for your everyday.</p>
            <div className="mock-stats">
              <div>
                <span>Open complaints</span>
                <strong>
                  12 <i>↗ 4</i>
                </strong>
              </div>
              <div>
                <span>Inventory items</span>
                <strong>
                  248 <i>↗ 18</i>
                </strong>
              </div>
              <div>
                <span>Resolved</span>
                <strong>
                  86 <i>↗ 12</i>
                </strong>
              </div>
            </div>
            <div className="mock-chart">
              <div>
                <b>Operations overview</b>
                <span>
                  This week <ChevronDown size={8} />
                </span>
              </div>
              <div className="chart-lines">
                <span />
                <span />
                <span />
                <svg viewBox="0 0 240 64" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#a88bfa" stopOpacity=".35" />
                      <stop offset="100%" stopColor="#a88bfa" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 52C18 52 18 36 36 40S62 53 78 34 101 44 121 24 147 38 168 19 191 28 209 9 229 17 240 3V64H0Z"
                    fill="url(#chartFill)"
                  />
                  <path
                    d="M0 52C18 52 18 36 36 40S62 53 78 34 101 44 121 24 147 38 168 19 191 28 209 9 229 17 240 3"
                    fill="none"
                    stroke="#ac91ff"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <div className="chart-days">
                <span>MON</span>
                <span>TUE</span>
                <span>WED</span>
                <span>THU</span>
                <span>FRI</span>
              </div>
            </div>
            <div className="mock-table">
              <b>Recent activity</b>
              <div>
                <span>
                  <i /> Inventory updated
                </span>
                <span>Just now</span>
              </div>
              <div>
                <span>
                  <i /> Complaint resolved
                </span>
                <span>2 min ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  if (type === 'communication-platform')
    return (
      <div className="product-preview communication-preview" aria-hidden="true">
        <div className="mock-browser">
          <span />
          <span />
          <span />
          <i>connect / messages</i>
        </div>
        <div className="communication-shell">
          <aside className="chat-sidebar">
            <div className="chat-logo">
              <MiniBrand type={type} />
              <b>
                connect<span>.</span>
              </b>
            </div>
            <div className="chat-search">
              <Search size={9} /> Search conversations
            </div>
            <div className="chat-thread active">
              <span className="thread-avatar green">DT</span>
              <div>
                <b>Design team</b>
                <small>That looks great!</small>
              </div>
              <i>2m</i>
            </div>
            <div className="chat-thread">
              <span className="thread-avatar purple">PU</span>
              <div>
                <b>Project updates</b>
                <small>New files shared</small>
              </div>
              <i>1h</i>
            </div>
            <div className="chat-thread">
              <span className="thread-avatar blue">OP</span>
              <div>
                <b>Operations</b>
                <small>See you tomorrow.</small>
              </div>
              <i>3h</i>
            </div>
            <div className="chat-side-bottom">
              <Plus size={10} /> New conversation
            </div>
          </aside>
          <div className="chat-main">
            <div className="chat-heading">
              <span className="thread-avatar green">DT</span>
              <div>
                <b>Design team</b>
                <small>
                  <i /> Team conversation
                </small>
              </div>
              <MoreHorizontal size={15} />
            </div>
            <div className="chat-date">TODAY</div>
            <div className="chat-message">
              <span>Here’s the latest direction for the project.</span>
              <small>10:24</small>
            </div>
            <div className="chat-message outgoing">
              <span>Love the clarity. Let’s bring it to life.</span>
              <small>
                10:26 <Check size={8} />
              </small>
            </div>
            <div className="chat-message">
              <span>
                That looks great! <span>✦</span>
              </span>
              <small>10:28</small>
            </div>
            <div className="chat-composer">
              <Plus size={11} />
              <span>Write a message…</span>
              <Send size={12} />
            </div>
          </div>
        </div>
      </div>
    );
  return (
    <div className="product-preview education-preview" aria-hidden="true">
      <div className="mock-browser">
        <span />
        <span />
        <span />
        <i>learn / my learning</i>
      </div>
      <div className="education-shell">
        <aside className="mock-sidebar">
          <MiniBrand type={type} />
          <LayoutDashboard />
          <BookOpen />
          <MessageCircle />
          <Folder />
          <Settings className="mock-settings" />
        </aside>
        <div className="mock-main">
          <div className="mock-top">
            <b>
              My learning<span>.</span>
            </b>
            <div>
              <Bell />
              <span className="mock-avatar blue">JMT</span>
            </div>
          </div>
          <p className="mock-subtitle">Make a little progress, every day.</p>
          <div className="education-banner">
            <div>
              <small>KEEP YOUR MOMENTUM</small>
              <b>
                Good things
                <br />
                take learning.
              </b>
              <span>
                Continue where you left off <ArrowUpRight size={11} />
              </span>
            </div>
            <div className="education-orb">
              <BookOpen size={35} />
            </div>
          </div>
          <div className="course-heading">
            <b>Continue learning</b>
            <span>
              View all <ChevronRight size={9} />
            </span>
          </div>
          <div className="course-cards">
            <div>
              <span className="course-art art-one">
                <Circle size={25} />
              </span>
              <b>Design foundations</b>
              <small>8 of 12 lessons</small>
              <i>
                <span />
              </i>
            </div>
            <div>
              <span className="course-art art-two">
                <ArrowDownLeft size={25} />
              </span>
              <b>Creative thinking</b>
              <small>3 of 10 lessons</small>
              <i>
                <span />
              </i>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DemoIcon({ type }: { type: ProjectSlug }) {
  return type === 'business-operations' ? (
    <ClipboardList size={21} />
  ) : type === 'communication-platform' ? (
    <Users size={21} />
  ) : (
    <BookOpen size={21} />
  );
}

export function FileIcon() {
  return <FileText size={19} />;
}
