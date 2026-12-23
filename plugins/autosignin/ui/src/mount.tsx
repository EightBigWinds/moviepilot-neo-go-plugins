import React from 'react'
import { createRoot } from 'react-dom/client'
import AutoSignInPanel from './index'
import {
  Check, KeyRound, ChevronDown, ChevronRight, RefreshCw, Play, ShieldAlert, AlertTriangle,
  CheckCircle2, XCircle, Settings, Plus, Trash2, Clock, RotateCcw, Info, AlertCircle, Search, Minus,
} from 'lucide-react'

const cx = (...parts: any[]) => parts.filter(Boolean).join(' ')

function Surface({ padding = 'md', interactive = false, recessed = false, className = '', children, ...rest }: any) {
  const pad = padding === 'none' ? 'p-0' : padding === 'sm' ? 'p-4' : padding === 'md' ? 'p-4 sm:p-5' : 'p-5 sm:p-6'
  const t = recessed
    ? 'rounded-[10px] bg-[var(--surface-recessed)] border border-transparent'
    : 'rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] [box-shadow:var(--card-shadow)]'
  return <div className={cx(t, pad, interactive && 'mp-card-interactive', className)} {...rest}>{children}</div>
}

function Button({ variant = 'secondary', size = 'md', loading, className = '', children, disabled, ...rest }: any) {
  const variants: any = {
    primary: 'bg-[var(--accent-primary)] text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] border border-transparent [box-shadow:var(--primary-btn-shadow)]',
    tonal: 'bg-[var(--accent-soft)] text-[var(--accent-text)] hover:bg-[var(--accent-primary)]/22 border border-transparent',
    secondary: 'bg-[var(--tile-bg)] text-[var(--fg-primary)] hover:bg-[var(--tile-hover-bg)] border border-transparent',
    outline: 'bg-transparent text-[var(--fg-primary)] hover:bg-[var(--tile-bg)] border border-[var(--border-strong)]',
    ghost: 'bg-transparent text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] hover:bg-[var(--tile-bg)] border border-transparent',
    danger: 'bg-[var(--status-err-soft)] text-[var(--status-err)] hover:bg-[var(--status-err-solid)] hover:text-white border border-transparent',
  }
  const sizes: any = { xs: 'h-6.5 px-2 text-xs rounded-md', sm: 'h-8 px-2.5 text-xs', md: 'h-8.5 px-3 text-[13px]', lg: 'h-10 px-4 text-sm', icon: 'mp-touch-target h-8 w-8 p-0', 'icon-sm': 'mp-touch-target h-7 w-7 p-0 rounded-md', 'icon-xs': 'mp-touch-target h-6 w-6 p-0 rounded-md' }
  return (
    <button
      type="button"
      disabled={disabled || loading}
      className={cx('inline-flex items-center justify-center gap-1.5 rounded-lg font-medium whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] duration-150 active:scale-[0.98] select-none cursor-pointer disabled:pointer-events-none disabled:bg-[var(--bg-disabled)] disabled:text-[var(--fg-disabled)] disabled:border-transparent disabled:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]', variants[variant] || variants.secondary, sizes[size] || sizes.md, className)}
      {...rest}
    >
      {children}
    </button>
  )
}

function Badge({ tone = 'neutral', className = '', children, ...rest }: any) {
  const tones: any = {
    neutral: 'bg-[var(--tile-bg)] text-[var(--fg-secondary)]', accent: 'bg-[var(--accent-soft)] text-[var(--accent-text)]',
    info: 'bg-[var(--status-info-soft)] text-[var(--status-info)]', violet: 'bg-[var(--tone-violet-soft)] text-[var(--tone-violet)]',
    ok: 'bg-[var(--status-ok-soft)] text-[var(--status-ok)]', warn: 'bg-[var(--status-warn-soft)] text-[var(--status-warn)]',
    err: 'bg-[var(--status-err-soft)] text-[var(--status-err)]',
  }
  return <span className={cx('inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 mp-text-ui font-medium tabular-nums', tones[tone] || tones.neutral, className)} {...rest}>{children}</span>
}

function Input({ className = '', ...rest }: any) {
  return <input className={cx('h-8.5 w-full rounded-lg bg-[var(--field-bg)] hover:bg-[var(--field-hover-bg)] [box-shadow:var(--field-inset-shadow)] px-2.5 text-[13px] text-[var(--fg-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-hairline)] focus:border-[var(--accent-primary)] focus:bg-[var(--bg-surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]/30 transition-[background-color,border-color,box-shadow] duration-150 disabled:opacity-50', className)} {...rest} />
}

function SearchInput({ value, onValueChange, placeholder, size = 'md', className = '', ...rest }: any) {
  return (
    <div className={cx('relative flex items-center', className)}>
      <Search className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-[var(--fg-muted)]" />
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e: any) => onValueChange && onValueChange(e.target.value)}
        className={cx('w-full rounded-lg bg-[var(--field-bg)] hover:bg-[var(--field-hover-bg)] [box-shadow:var(--field-inset-shadow)] pl-8 text-[13px] text-[var(--fg-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-hairline)] focus:border-[var(--accent-primary)] focus:bg-[var(--bg-surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]/30 transition-[background-color,border-color,box-shadow] duration-150', size === 'sm' ? 'h-8 text-xs' : 'h-8.5', 'pr-2.5')}
        {...rest}
      />
    </div>
  )
}

function Textarea({ className = '', ...rest }: any) {
  return <textarea className={cx('w-full resize-y rounded-lg bg-[var(--field-bg)] hover:bg-[var(--field-hover-bg)] [box-shadow:var(--field-inset-shadow)] px-2.5 py-2 text-[13px] text-[var(--fg-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-hairline)] focus:border-[var(--accent-primary)] focus:bg-[var(--bg-surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]/30 transition-[background-color,border-color,box-shadow] duration-150 disabled:opacity-50', className)} {...rest} />
}
function Label({ className = '', children, ...rest }: any) { return <label className={cx('block text-xs font-medium text-[var(--fg-secondary)] mb-1.5', className)} {...rest}>{children}</label> }

function Switch({ checked, onCheckedChange, disabled, className = '' }: any) {
  return (
    <button type="button" role="switch" aria-checked={!!checked} disabled={disabled} onClick={() => onCheckedChange && onCheckedChange(!checked)}
      className={cx('peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border border-transparent transition-[background-color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.2,0,0,1)] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50', checked ? 'bg-[var(--accent-primary)]' : 'bg-[var(--mp-switch-off-bg)]', className)}>
      <span className={cx('pointer-events-none block h-3.5 w-3.5 rounded-full bg-white transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)]', checked ? 'translate-x-[19px]' : 'translate-x-[3px]')} />
    </button>
  )
}

function Select({ value, onValueChange, options = [], placeholder, size = 'md', className = '', disabled, id, 'aria-label': ariaLabel }: any) {
  return (
    <div className={cx('relative', className)}>
      <select id={id} aria-label={ariaLabel} value={value == null ? '' : value} disabled={disabled}
        onChange={(e: any) => onValueChange && onValueChange(e.target.value)}
        className={cx('w-full appearance-none rounded-lg bg-[var(--field-bg)] hover:bg-[var(--field-hover-bg)] [box-shadow:var(--field-inset-shadow)] pl-2.5 pr-8 text-[var(--fg-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-hairline)] focus:border-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]/30 transition-[background-color,border-color,box-shadow] duration-150 disabled:opacity-50 cursor-pointer', size === 'sm' ? 'h-8 text-xs' : 'h-8.5 text-[13px]')}>
        {placeholder != null && <option value="">{placeholder}</option>}
        {options.map((o: any) => <option key={String(o.value)} value={o.value} disabled={o.disabled}>{o.label}</option>)}
      </select>
      <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[var(--fg-muted)]" />
    </div>
  )
}
function NumberInput({ value, onValueChange, min, max, step = 1, className = '' }: any) {
  const n = Number(value)
  const valid = Number.isFinite(n) ? n : undefined
  const set = (v: number) => {
    if (typeof min === 'number' && v < min) v = min
    if (typeof max === 'number' && v > max) v = max
    onValueChange && onValueChange(v)
  }
  return (
    <div className={cx('mp-number-input group flex w-full min-w-[96px] items-center overflow-hidden rounded-lg bg-[var(--field-bg)] hover:bg-[var(--field-hover-bg)] [box-shadow:var(--field-inset-shadow)] border border-[var(--border-subtle)] hover:border-[var(--border-hairline)] focus-within:border-[var(--accent-primary)] focus-within:bg-[var(--bg-surface)] focus-within:ring-2 focus-within:ring-[var(--accent-primary)]/30 transition-colors duration-150 h-9 sm:h-8.5', className)}>
      <input value={value == null ? '' : String(value)} inputMode="numeric" onChange={(e: any) => { const p = Number(e.target.value); if (Number.isFinite(p)) set(p) }}
        className="h-full min-h-[36px] sm:min-h-0 min-w-0 flex-1 bg-transparent px-2.5 text-[13px] tabular-nums text-[var(--fg-primary)] outline-none" />
      <div className="mp-number-input-stack flex flex-row items-stretch h-full shrink-0 border-l border-[var(--mp-hairline)]">
        <button type="button" tabIndex={-1} aria-label="减少" onClick={() => set((valid ?? 0) - step)}
          className="h-full w-[25px] min-w-[24px] shrink-0 inline-flex items-center justify-center border-r border-[var(--mp-hairline)] text-[var(--fg-muted)] hover:text-[var(--fg-primary)] hover:bg-[var(--tile-hover-bg)] transition-colors cursor-pointer">
          <Minus className="h-3 w-3" />
        </button>
        <button type="button" tabIndex={-1} aria-label="增加" onClick={() => set((valid ?? 0) + step)}
          className="h-full w-[25px] min-w-[24px] shrink-0 inline-flex items-center justify-center text-[var(--fg-muted)] hover:text-[var(--fg-primary)] hover:bg-[var(--tile-hover-bg)] transition-colors cursor-pointer">
          <Plus className="h-3 w-3" />
        </button>
      </div>
    </div>
  )
}

function InlineNote({ tone = 'info', icon, className = '', children, ...rest }: any) {
  const tones: any = {
    info: 'bg-[var(--status-info-soft)] text-[var(--status-info)]', ok: 'bg-[var(--status-ok-soft)] text-[var(--status-ok)]',
    warn: 'bg-[var(--status-warn-soft)] text-[var(--status-warn)]', err: 'bg-[var(--status-err-soft)] text-[var(--status-err)]',
    neutral: 'bg-[var(--surface-recessed)] text-[var(--fg-secondary)]',
  }
  const icons: any = { info: Info, ok: CheckCircle2, warn: AlertTriangle, err: AlertCircle, neutral: Info }
  const Ico = icons[tone] || Info
  return <div className={cx('flex items-start gap-2 rounded-[9px] px-3 py-2 text-xs leading-5', tones[tone] || tones.info, className)} {...rest}>{icon ?? <Ico className="h-3.5 w-3.5 shrink-0 mt-0.5" />}<div className="min-w-0 flex-1">{children}</div></div>
}

function EmptyState({ icon, title, description, action, className = '' }: any) {
  return <div className={cx('flex flex-col items-center justify-center text-center py-10 px-4', className)}>{icon && <div className="mb-2.5 text-[var(--fg-muted)] opacity-80">{icon}</div>}<p className="text-[13px] font-medium text-[var(--fg-primary)]">{title}</p>{description && <p className="mt-1 text-xs text-[var(--fg-muted)] max-w-md leading-5">{description}</p>}{action && <div className="mt-4">{action}</div>}</div>
}
function Skeleton({ className = '' }: any) { return <div className={cx('animate-pulse rounded-lg bg-[var(--tile-bg)]', className)} /> }

function ConfirmDialog({ open, onOpenChange, title, description, confirmText = '确认', loading, onConfirm }: any) {
  if (!open) return null
  const overlayStyle = { position: 'fixed' as const, inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'color-mix(in srgb, var(--bg-canvas) 70%, transparent)', padding: 16 }
  return <div style={overlayStyle}>
    <div style={{ width: 360, background: 'var(--bg-elevated)', border: '1px solid var(--border-strong)', borderRadius: 12, padding: 16 }}>
      <div style={{ fontWeight: 600, marginBottom: 6 }}>{title}</div>
      <div style={{ fontSize: 12, color: 'var(--fg-secondary)', marginBottom: 12 }}>{description}</div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
        <button type="button" onClick={() => onOpenChange && onOpenChange(false)}>取消</button>
        <button type="button" disabled={loading} onClick={() => onConfirm && onConfirm()}>{confirmText}</button>
      </div>
    </div>
  </div>
}
const DangerConfirmDialog = ConfirmDialog

const ui: any = { Surface, Button, Badge, Input, SearchInput, NumberInput, Select, Textarea, Label, Switch, InlineNote, EmptyState, Skeleton, ConfirmDialog, DangerConfirmDialog }
const lucide: any = { Check, KeyRound, ChevronDown, ChevronRight, RefreshCw, Play, ShieldAlert, AlertTriangle, CheckCircle2, XCircle, Settings, Plus, Trash2, Clock, RotateCcw }

export function mount(container: HTMLElement, ctx: any) {
  const actionPath = (p: any): string => {
    const s = String(p || '')
    const marker = '/action/'
    const i = s.indexOf(marker)
    if (i >= 0) return '/' + s.slice(i + marker.length)
    return s.startsWith('/') ? s : '/' + s
  }
  const call = async (path: any, method = 'GET', body?: any) => {
    const init: any = { method }
    if (body !== undefined) { init.headers = { 'Content-Type': 'application/json' }; init.body = JSON.stringify(body) }
    const res = await ctx.fetch(actionPath(path), init)
    const text = await res.text()
    try { return JSON.parse(text) } catch { return { success: false, message: text } }
  }
  const api: any = { get: (p: any) => call(p, 'GET'), post: (p: any, b?: any) => call(p, 'POST', b) }
  const msg = (m: string, d?: string) => (d ? m + '：' + d : m)
  const toast: any = {
    success: (m: string, d?: string) => ctx.toast?.success?.(msg(m, d)),
    info: (m: string, d?: string) => ctx.toast?.info?.(msg(m, d)),
    warning: (m: string, d?: string) => (ctx.toast?.warning || ctx.toast?.info)?.(msg(m, d)),
    error: (m: string, d?: string) => ctx.toast?.error?.(msg(m, d)),
  }
  const sdk: any = { ui, api, toast, lucide }
  const root = createRoot(container)
  root.render(<AutoSignInPanel pluginId={ctx?.pluginId || 'AutoSignIn'} sdk={sdk} />)
  try {
    if (ctx?.theme) document.documentElement.dataset.theme = ctx.theme
    if (typeof ctx?.onThemeChange === 'function') ctx.onThemeChange((t: string) => { document.documentElement.dataset.theme = t })
  } catch {}
  return () => { root.unmount() }
}