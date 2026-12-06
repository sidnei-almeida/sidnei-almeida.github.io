import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Bot, MessageCircle, X } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from '../../i18n/useTranslation';
import { EASE_OUT } from '../../lib/motion';
import { AGENT_ENDPOINT, closeAgent, hasAgent, toggleAgent, useAgentOpen } from '../../lib/agentStore';
import { whatsappHref } from '../../lib/whatsapp';
import { WhatsAppFab } from '../contact/WhatsAppFab';

/** `typing` marks an answer still being revealed; it is cleared once shown in full. */
type ChatMessage = { role: 'user' | 'assistant'; content: string; typing?: boolean };
type Status = 'idle' | 'loading';

const MAX_QUESTION_CHARS = 500;
// Full class names, so Tailwind's purge keeps them
const MESSAGE_CLASS: Record<ChatMessage['role'], string> = {
  user: 'agent-msg agent-msg--user',
  assistant: 'agent-msg agent-msg--assistant',
};
/** Typing effect: about this many steps per answer, so long answers don't drag. */
const TYPING_STEPS = 110;
const TYPING_TICK_MS = 18;

/**
 * Reveals `text` a few characters at a time, like someone typing. Screen
 * readers get the whole answer at once from the hidden copy.
 */
function TypingText({ text, onTick, onDone }: { text: string; onTick: () => void; onDone: () => void }) {
  const [count, setCount] = useState(0);
  const done = count >= text.length;

  useEffect(() => {
    const step = Math.max(1, Math.ceil(text.length / TYPING_STEPS));
    const id = window.setInterval(() => {
      setCount((current) => Math.min(text.length, current + step));
    }, TYPING_TICK_MS);
    return () => window.clearInterval(id);
  }, [text]);

  useEffect(() => {
    onTick();
    if (done) onDone();
    // onTick/onDone are fresh closures each render; progress is what matters here
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, done]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.slice(0, count)}
        {!done && <span className="agent-caret" />}
      </span>
    </>
  );
}

/**
 * Floating AI assistant in the bottom-right corner. Until the agent is
 * deployed (empty endpoint in src/data/agent.json) the corner keeps the
 * WhatsApp shortcut instead.
 */
export function AgentWidget() {
  if (!hasAgent()) {
    return <WhatsAppFab />;
  }

  return <AgentChat />;
}

function AgentChat() {
  const { t, currentLang } = useTranslation();
  const open = useAgentOpen();
  const reduceMotion = useReducedMotion();
  const { pathname } = useLocation();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const whatsapp = whatsappHref(t.whatsapp.message);

  // Close when navigating to another page (not on first load, so ?assistente can open it)
  const lastPath = useRef(pathname);
  useEffect(() => {
    if (pathname !== lastPath.current) {
      lastPath.current = pathname;
      closeAgent();
    }
  }, [pathname]);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeAgent();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  function scrollToEnd() {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'auto' });
  }

  useEffect(scrollToEnd, [messages, status]);

  function finishTyping(index: number) {
    setMessages((current) =>
      current.map((message, i) => (i === index && message.typing ? { ...message, typing: false } : message)),
    );
  }

  async function ask(question: string) {
    const trimmed = question.trim().slice(0, MAX_QUESTION_CHARS);
    if (!trimmed || status === 'loading' || messages.some((message) => message.typing)) {
      return;
    }

    const history = messages.map(({ role, content }) => ({ role, content }));
    setMessages([...history, { role: 'user', content: trimmed }]);
    setInput('');
    setStatus('loading');

    let answer: string;
    try {
      const response = await fetch(AGENT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: trimmed, lang: currentLang, history }),
      });
      const data = (await response.json().catch(() => ({}))) as { answer?: string };
      if (response.ok && data.answer) {
        answer = data.answer;
      } else {
        answer = response.status === 429 ? t.agent.busy : t.agent.error;
      }
    } catch {
      answer = t.agent.error;
    }

    setMessages((current) => [...current, { role: 'assistant', content: answer, typing: !reduceMotion }]);
    setStatus('idle');
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void ask(input);
  }

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label={t.agent.title}
            className="agent-panel"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
          >
            <header className="agent-panel__header">
              <span className="agent-panel__mark" aria-hidden>
                <Bot className="h-[18px] w-[18px]" strokeWidth={1.5} />
              </span>
              <div className="min-w-0">
                <p className="agent-panel__eyebrow">
                  {t.agent.title}
                  <span className="agent-status-dot" aria-hidden />
                </p>
                <p className="agent-panel__subtitle">{t.agent.subtitle}</p>
              </div>
              <button type="button" onClick={closeAgent} className="agent-panel__close" aria-label={t.agent.close}>
                <X className="h-4 w-4" strokeWidth={1.5} aria-hidden />
              </button>
            </header>

            <div ref={listRef} className="agent-panel__messages" aria-live="polite">
              <p className="agent-msg agent-msg--assistant">{t.agent.greeting}</p>

              {messages.length === 0 && (
                <div className="agent-suggestions">
                  <p className="agent-suggestions__label">{t.agent.suggestionsLabel}</p>
                  <ul>
                    {t.agent.suggestions.map((suggestion) => (
                      <li key={suggestion}>
                        <button type="button" onClick={() => void ask(suggestion)} className="agent-suggestion">
                          <span>{suggestion}</span>
                          <ArrowUpRight className="agent-suggestion__icon" strokeWidth={1.5} aria-hidden />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {messages.map((message, index) => (
                <p key={index} className={MESSAGE_CLASS[message.role]}>
                  {message.typing ? (
                    <TypingText text={message.content} onTick={scrollToEnd} onDone={() => finishTyping(index)} />
                  ) : (
                    message.content
                  )}
                </p>
              ))}

              {status === 'loading' && (
                <p className="agent-msg agent-msg--assistant agent-typing" role="status">
                  <span className="sr-only">{t.agent.thinking}</span>
                  <span className="agent-typing__dot" aria-hidden />
                  <span className="agent-typing__dot" aria-hidden />
                  <span className="agent-typing__dot" aria-hidden />
                </p>
              )}
            </div>

            <form onSubmit={handleSubmit} className="agent-panel__form">
              <input
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                maxLength={MAX_QUESTION_CHARS}
                placeholder={t.agent.placeholder}
                aria-label={t.agent.placeholder}
                className="agent-panel__input"
                disabled={status === 'loading'}
              />
              <button
                type="submit"
                className="agent-panel__send"
                aria-label={t.agent.send}
                disabled={status === 'loading' || input.trim().length === 0}
              >
                <ArrowUp className="h-4 w-4" strokeWidth={1.5} aria-hidden />
              </button>
            </form>

            <footer className="agent-panel__footer">
              <span>{t.agent.disclaimer}</span>
              {whatsapp && (
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="agent-panel__handoff">
                  <MessageCircle className="h-3 w-3" strokeWidth={1.5} aria-hidden />
                  {t.agent.handoffCta}
                </a>
              )}
            </footer>
          </motion.section>
        )}
      </AnimatePresence>

      {/* While the chat is open, the X in its header closes it */}
      {!open && (
        <button
          type="button"
          onClick={toggleAgent}
          className="agent-launcher type-button"
          aria-label={t.agent.launcherLabel}
          aria-expanded={false}
        >
          <Bot className="agent-launcher__icon" strokeWidth={1.5} aria-hidden />
          {t.agent.launcherText}
          <span className="agent-status-dot" aria-hidden />
        </button>
      )}
    </>
  );
}
