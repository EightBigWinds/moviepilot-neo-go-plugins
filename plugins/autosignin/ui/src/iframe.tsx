import React from 'react'
import { createRoot } from 'react-dom/client'
import AutoSignInPanel from './index'
import {
  Check, KeyRound, ChevronDown, ChevronRight, RefreshCw, Play, ShieldAlert,
  AlertTriangle, CheckCircle2, XCircle, Settings, Plus, Trash2, Clock, RotateCcw,
} from 'lucide-react'

const cx = (...parts: any[]) => parts.filter(Boolean).join(' ')

function Surface({ padding = 'md', className = '', children, ...rest }: any) {
  const pad = padding === 'none' ? '' : padding === 'sm' ? 'p-2' : 'p-3'
  return <div className={cx('rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] [box-shadow:var(--card-shadow)]', pad, className)} {...rest}>{children}</div>
}
function Button({ variant = 'secondary', size = 'sm', loading, className = '', children, disabled, ...rest }: any) {
  const tone = variant === 'primary' ? 'bg-[var(--accent-primary)] text-white border-transparent'
    : variant === 'ghost' ? 'bg-transparent border-transparent'
    : variant === 'outline' ? 'bg-transparent border-[var(--border-strong)]'
    : 'bg-[var(--bg-elevated)] border-[var(--border-subtle)]'
  const sz = size === 'icon-xs' ? 'h-6 w-6' : size === 'xs' ? 'h-6 px-2' : 'h-7 px-2'
  return <button type="button" disabled={disabled || loading} className={cx('inline-flex items-center justify-center gap-1 rounded-lg border text-xs cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed', tone, sz, className)} {...rest}>{loading ? '…' : children}</button>
}
function Badge({ tone = 'neutral', children, className = '' }: any) {
  return <span className={cx('inline-flex items-center rounded-md border border-transparent px-1.5 py-0.5 text-[11px]', className)}>{children}</span>
}
function Input({ className = '', ...rest }: any) {
  return <input className={cx('h-8 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 text-xs text-[var(--fg-primary)] outline-none', className)} {...rest} />
}
function SearchInput({ value, onValueChange, placeholder, className = '' }: any) {
  return <input value={value || ''} placeholder={placeholder} onChange={(e: any) => onValueChange && onValueChange(e.target.value)} className={cx('h-8 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 text-xs text-[var(--fg-primary)] outline-none', className)} />
}
function NumberInput({ value, min = 0, max = 9999, onValueChange, className = '' }: any) {
  const set = (v: number) => onValueChange && onValueChange(Math.max(min, Math.min(max, v)))
  return <div className={cx('flex items-center gap-1', className)}>
    <button type="button" onClick={() => set(Number(value) - 1)} className="h-7 w-6 rounded border border-[var(--border-subtle)]">-</button>
    <input value={value} onChange={(e: any) => { const n = Number(e.target.value); if (!Number.isNaN(n)) set(n) }} className="h-7 w-14 rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-1 text-xs" />
    <button type="button" onClick={() => set(Number(value) + 1)} className="h-7 w-6 rounded border border-[var(--border-subtle)]">+</button>
  </div>
}
function Select({ value, onValueChange, options = [], className = '', placeholder }: any) {
  return <select value={value == null ? '' : value} onChange={(e: any) => onValueChange && onValueChange(e.target.value)} className={cx('h-8 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 text-xs text-[var(--fg-primary)] outline-none', className)}>
    {placeholder != null && <option value="">{placeholder}</option>}
    {options.map((o: any) => <option key={String(o.value)} value={o.value}>{o.label}</option>)}
  </select>
}
function Textarea({ className = '', ...rest }: any) {
  return <textarea className={cx('w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-1 text-xs text-[var(--fg-primary)] outline-none', className)} {...rest} />
}
function Label({ children, className = '', ...rest }: any) { return <label className={cx('block text-xs text-[var(--fg-secondary)] mb-1', className)} {...rest}>{children}</label> }
function Switch({ checked, onCheckedChange, disabled }: any) {
  return <button type="button" role="switch" aria-checked={!!checked} disabled={disabled} onClick={() => onCheckedChange && onCheckedChange(!checked)}
    className={cx('relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors cursor-pointer disabled:opacity-50', checked ? 'bg-[var(--accent-primary)] border-transparent' : 'bg-[var(--bg-elevated)] border-[var(--border-strong)]')}>
    <span className={cx('inline-block h-4 w-4 rounded-full bg-white transition-transform', checked ? 'translate-x-4' : 'translate-x-0.5')} />
  </button>
}
function InlineNote({ tone = 'neutral', icon, children }: any) {
  return <div className="flex items-start gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2 text-xs">{icon}{children}</div>
}
function EmptyState({ title, description }: any) {
  return <div className="p-6 text-center"><div className="text-sm">{title}</div><div className="text-xs text-[var(--fg-muted)] mt-1">{description}</div></div>
}
function Skeleton({ className = '' }: any) { return <div className={cx('animate-pulse rounded bg-[var(--bg-elevated)]', className)} /> }

function ConfirmDialog({ open, onOpenChange, title, description, confirmText = '确认', loading, onConfirm }: any) {
  if (!open) return null
  return <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,.45)', padding: 16 }}>
    <div style={{ width: 360, background: 'var(--bg-elevated, #1c1f27)', border: '1px solid var(--border-strong, #404556)', borderRadius: 12, padding: 16 }}>
      <div style={{ fontWeight: 600, marginBottom: 6 }}>{title}</div>
      <div style={{ fontSize: 12, color: 'var(--fg-secondary, #9096a4)', marginBottom: 12 }}>{description}</div>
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

const bridge: any = (window as any).mpPluginBridge
function actionPath(p: any): string {
  const s = String(p || '')
  const marker = '/action/'
  const i = s.indexOf(marker)
  if (i >= 0) return '/' + s.slice(i + marker.length)
  return s.startsWith('/') ? s : '/' + s
}
async function actionCall(path: any, method = 'GET', body?: any) {
  const init: any = { method }
  if (body !== undefined) { init.headers = { 'Content-Type': 'application/json' }; init.body = JSON.stringify(body) }
  const res = await bridge.fetch(actionPath(path), init)
  const text = await res.text()
  try { return JSON.parse(text) } catch { return { success: false, message: text } }
}
const api: any = {
  get: (p: any) => actionCall(p, 'GET'),
  post: (p: any, body?: any) => actionCall(p, 'POST', body),
}
const toast: any = {
  success: (m: string, d?: string) => bridge.toast.success(m, d),
  info: (m: string, d?: string) => bridge.toast.info(m, d),
  warning: (m: string, d?: string) => bridge.toast.warning(m, d),
  error: (m: string, d?: string) => bridge.toast.error(m, d),
}
const sdk: any = { ui, api, toast, lucide }

const el = document.getElementById('app')
if (el) createRoot(el).render(<AutoSignInPanel pluginId="AutoSignIn" sdk={sdk} />)
