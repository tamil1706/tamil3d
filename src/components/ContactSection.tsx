import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUp, Check, Copy, Download, Mail, MapPin, Phone, Send } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import { GithubIcon, LinkedinIcon } from './SocialIcons'

const CURRENT_YEAR = new Date().getFullYear()

interface ContactSectionProps {
  onNavigate: (id: string) => void
}

type SubmitState = 'idle' | 'sending' | 'sent' | 'mailto' | 'error'

export function ContactSection({ onNavigate }: ContactSectionProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [copied, setCopied] = useState(false)
  const [state, setState] = useState<SubmitState>('idle')
  const [feedback, setFeedback] = useState('')

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // Clipboard API fallback ignored silently
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) return

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined
    const web3Key = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined

    if (endpoint || web3Key) {
      setState('sending')
      setFeedback('')
      try {
        const res = await fetch(endpoint || 'https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            ...(web3Key ? { access_key: web3Key } : {}),
            name,
            email,
            subject: subject || `Portfolio inquiry from ${name}`,
            message,
          }),
        })
        if (!res.ok) throw new Error('Submission failed')
        setState('sent')
        setFeedback('Message sent successfully. I will get back to you soon!')
        setName('')
        setEmail('')
        setSubject('')
        setMessage('')
      } catch {
        setState('error')
        setFeedback('Could not reach the form endpoint. Use the direct email link instead.')
      }
      return
    }

    const mailSubject = encodeURIComponent(subject || `Portfolio Inquiry from ${name}`)
    const mailBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`
    setState('mailto')
    setFeedback(
      `Opened your email app addressed to ${PROFILE.email}. You can also copy the email directly.`,
    )
  }

  return (
    <footer
      id="contact"
      aria-label="Contact Muthu Tamilarasan"
      className="relative flex min-h-[100svh] flex-col justify-between px-6 pb-12 pt-28 sm:px-10 lg:px-16"
    >
      <div className="mx-auto my-auto w-full max-w-7xl">
        {/* Right-aligned final composition leaving the heroic final frame of the portrait clearly visible on the LEFT */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:ml-auto lg:w-[56%]"
        >
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-cyan-300">
            <span className="h-[1px] w-10 bg-gradient-to-r from-cyan-400 to-transparent" />
            <span>08 · Final Frame / Contact</span>
          </div>

          <h2 className="mt-5 font-accent text-3xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl">
            Have an idea?{' '}
            <span className="text-gradient-aurora">
              Let&apos;s build something extraordinary.
            </span>
          </h2>

          {/* Direct contact strip */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-white/12 py-5 text-sm">
            <div className="inline-flex items-center gap-2">
              <Mail className="h-4 w-4 text-cyan-300" />
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-medium text-white hover:text-cyan-300"
              >
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Copy className="h-3.5 w-3.5" />}
              </button>
            </div>
            <a
              href={`tel:${PROFILE.phone}`}
              className="inline-flex items-center gap-2 font-medium text-slate-200 hover:text-violet-300"
            >
              <Phone className="h-4 w-4 text-violet-300" />
              {PROFILE.phoneDisplay}
            </a>
            <span className="inline-flex items-center gap-2 text-xs text-slate-300">
              <MapPin className="h-4 w-4 text-cyan-400" />
              Thoothukudi, Tamil Nadu
            </span>
          </div>

          {/* Minimal translucent contact form */}
          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-300">
                  Name
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="rounded-xl border border-white/15 bg-black/35 px-4 py-3 text-sm text-white placeholder-slate-500 backdrop-blur-md outline-none transition-colors focus:border-cyan-400/65"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-300">
                  Email
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="rounded-xl border border-white/15 bg-black/35 px-4 py-3 text-sm text-white placeholder-slate-500 backdrop-blur-md outline-none transition-colors focus:border-cyan-400/65"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-300">
                Subject
              </span>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Role opportunity, freelance build, collaboration..."
                className="rounded-xl border border-white/15 bg-black/35 px-4 py-3 text-sm text-white placeholder-slate-500 backdrop-blur-md outline-none transition-colors focus:border-cyan-400/65"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-300">
                Message
              </span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about what we're building..."
                className="resize-none rounded-xl border border-white/15 bg-black/35 px-4 py-3 text-sm text-white placeholder-slate-500 backdrop-blur-md outline-none transition-colors focus:border-cyan-400/65"
              />
            </label>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={state === 'sending'}
                className="btn-aurora inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-white disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {state === 'sending' ? 'Sending...' : 'Send Message'}
              </button>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/18 bg-black/35 text-slate-100 backdrop-blur-md transition-colors hover:border-cyan-400/60 hover:text-cyan-300"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/18 bg-black/35 text-slate-100 backdrop-blur-md transition-colors hover:border-violet-400/60 hover:text-violet-300"
                aria-label="GitHub"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.resumeUrl}
                download="Muthu-Tamilarasan-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-black/35 px-4 py-2.5 text-xs font-medium text-slate-100 backdrop-blur-md transition-colors hover:border-emerald-400/55 hover:text-emerald-200"
              >
                <Download className="h-3.5 w-3.5 text-emerald-300" />
                Resume
              </a>
            </div>

            {feedback && (
              <p
                role="status"
                className={`rounded-xl border px-4 py-2.5 text-xs backdrop-blur-md ${
                  state === 'error'
                    ? 'border-rose-400/40 bg-rose-950/60 text-rose-200'
                    : 'border-emerald-400/35 bg-emerald-950/50 text-emerald-200'
                }`}
              >
                {feedback}
              </p>
            )}
          </form>
        </motion.div>
      </div>

      {/* Subtle footer line */}
      <div className="mx-auto mt-16 flex w-full max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
        <p>
          &copy; {CURRENT_YEAR}{' '}
          <span className="font-medium text-slate-200">{PROFILE.fullName}</span>. Continuous 3D
          Experience.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/30 px-3.5 py-1.5 font-mono text-[11px] text-slate-200 backdrop-blur-md transition-colors hover:border-cyan-400/55 hover:text-cyan-300"
        >
          Replay from Top
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  )
}
