'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronRight, LoaderCircle, Send, Sparkles, X } from 'lucide-react';
import { getLocalReply } from '@/lib/concierge';

const suggestions = ['What do you offer?', 'How do projects work?', 'What about budgets?'];

type Message = { role: 'user' | 'assistant'; content: string };

export function Concierge() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content:
        'Hello, I’m the JMT Core guide. I can help you explore our services and prepare a project enquiry. This is a local preview, not a live AI assistant.',
    },
  ]);
  const [draft, setDraft] = useState('');
  const [pending, setPending] = useState(false);
  const [configured, setConfigured] = useState(false);
  const reduced = useReducedMotion();
  const panel = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const scroll = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) window.setTimeout(() => input.current?.focus(), 150);
    const handle = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    if (open) window.addEventListener('keydown', handle);
    return () => window.removeEventListener('keydown', handle);
  }, [open]);

  useEffect(() => {
    if (scroll.current) scroll.current.scrollTop = scroll.current.scrollHeight;
  }, [messages, pending]);

  async function send(text: string) {
    const message = text.trim();
    if (!message || pending) return;
    setDraft('');
    const next: Message[] = [...messages, { role: 'user', content: message }];
    setMessages(next);
    setPending(true);
    try {
      const response = await fetch('/api/concierge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, history: next.slice(-12) }),
      });
      if (!response.ok) throw new Error('Unavailable');
      const result = await response.json();
      setConfigured(!!result.configured);
      setMessages([
        ...next,
        { role: 'assistant', content: result.reply || getLocalReply(message) },
      ]);
    } catch {
      setConfigured(false);
      setMessages([...next, { role: 'assistant', content: getLocalReply(message) }]);
    } finally {
      setPending(false);
    }
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    void send(draft);
  }

  return (
    <div className="concierge" ref={panel}>
      <AnimatePresence>
        {open && (
          <motion.aside
            className="concierge-panel"
            aria-label="JMT Core guide"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 15, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 15, scale: 0.97 }}
            transition={{ duration: reduced ? 0.01 : 0.2 }}
          >
            <header>
              <span className="concierge-avatar">
                <Sparkles size={21} />
              </span>
              <div>
                <strong>
                  JMT Core guide<span>.</span>
                </strong>
                <small>
                  <i />{' '}
                  {configured ? 'AI integration connected' : 'LOCAL PREVIEW / AI NOT CONNECTED'}
                </small>
              </div>
              <button
                type="button"
                className="icon-button"
                aria-label="Close JMT Core guide"
                onClick={() => setOpen(false)}
              >
                <X size={19} />
              </button>
            </header>
            <div className="concierge-messages" ref={scroll} aria-live="polite">
              {messages.map((message, index) => (
                <div className={`guide-message ${message.role}`} key={index}>
                  {message.content}
                </div>
              ))}
              {pending && (
                <div className="guide-message assistant">
                  <LoaderCircle size={17} className="spin" />
                </div>
              )}
            </div>
            {messages.length < 3 && (
              <div className="guide-suggestions">
                {suggestions.map((item) => (
                  <button type="button" key={item} onClick={() => void send(item)}>
                    {item}
                    <ChevronRight size={13} />
                  </button>
                ))}
              </div>
            )}
            <Link href="/start-project" className="guide-contact" onClick={() => setOpen(false)}>
              Start a project <ArrowUpRight size={15} />
            </Link>
            <form onSubmit={submit} className="guide-form">
              <input
                ref={input}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Ask about JMT Core…"
                aria-label="Message JMT Core guide"
                maxLength={1000}
              />
              <button
                type="submit"
                disabled={pending || !draft.trim()}
                aria-label="Send message to JMT Core guide"
              >
                <Send size={18} />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
      <button
        type="button"
        className={`concierge-launcher ${open ? 'is-open' : ''}`}
        aria-label={open ? 'Close JMT Core guide' : 'Open JMT Core guide'}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span className="concierge-launcher-glow" />
        {open ? <X size={23} /> : <Sparkles size={23} strokeWidth={1.6} />}
        <span className="concierge-tooltip">A little guidance?</span>
      </button>
    </div>
  );
}
