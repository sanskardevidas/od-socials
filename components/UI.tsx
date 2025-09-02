'use client'
import { PropsWithChildren } from 'react'
import { motion } from 'framer-motion'

export function Container({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
  return <div className={`section-inner ${className}`}>{children}</div>
}

export function Section({
  id, children, brand = false, extra = ''
}: PropsWithChildren<{ id?: string; brand?: boolean; extra?: string }>) {
  return (
    <section id={id} className={`section bg-dots ${extra}`}>
      <div className="blobs">
        <span className="blob blob-a" />
        <span className="blob blob-b" />
      </div>
      <Container>{children}</Container>
    </section>
  )
}

/* Animation helper */
export function Reveal({ children, delay = 0, className = '' }: PropsWithChildren<{ delay?: number; className?: string }>) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true, amount: 0.2 }}
    >
      {children}
    </motion.div>
  )
}

export function PrimaryButton({ children, href = '#contact' }: PropsWithChildren<{ href?: string }>) {
  return (
    <a href={href} className="btn-primary inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold shadow-soft transition-transform hover:-translate-y-0.5">
      {children}
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 5l7 7-7 7" stroke="#07101F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
    </a>
  )
}

export function GhostButton({ children, href = '#work' }: PropsWithChildren<{ href?: string }>) {
  return (
    <a href={href} className="btn-ghost inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M8 5v14l11-7-11-7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
      {children}
    </a>
  )
}
