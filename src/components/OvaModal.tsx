import { useEffect, useRef, useState } from 'react'
import { Calendar, Check, Copy, ExternalLink, GraduationCap, X } from 'lucide-react'
import type { Ova } from '../data/ovas'
import { portal, referenciaOva } from '../portal.config'
import { dataDeHoje } from '../utils/datas'
import { GitHubIcon } from './ui'

type Props = { ova: Ova | null; onClose: () => void }

export function OvaModal({ ova, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const [copiado, setCopiado] = useState(false)

  useEffect(() => {
    if (!ova) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [ova, onClose])

  if (!ova) return null

  const referencia = referenciaOva(ova)

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(referencia)
    } catch {
      const area = document.createElement('textarea')
      area.value = referencia
      document.body.appendChild(area)
      area.select()
      document.execCommand('copy')
      document.body.removeChild(area)
    }
    setCopiado(true)
    window.setTimeout(() => setCopiado(false), 2000)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ova-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 bg-gradient-to-r from-brand-50 to-fuchsia-50 px-5 py-4 sm:px-7">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-brand-600 to-fuchsia-500 text-xs font-black text-white">
                {String(ova.numero).padStart(2, '0')}
              </span>
              <span className="chip bg-white text-brand-700">{ova.categoria}</span>
            </div>
            <h2 id="ova-title" className="mt-2 text-xl font-black leading-tight text-slate-900 sm:text-2xl">
              {ova.titulo}
            </h2>
            <p className="mt-1 text-sm text-slate-600">{ova.subtitulo}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="rounded-xl p-2 text-slate-500 transition hover:bg-white hover:text-slate-900"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-5 px-5 py-5 text-sm sm:px-7">
          <dl className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-slate-50 p-3">
              <dt className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Disciplina</dt>
              <dd className="mt-1 font-semibold text-slate-800">{ova.disciplina}</dd>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <dt className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Bloco temático</dt>
              <dd className="mt-1 font-semibold text-slate-800">{ova.bloco}</dd>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <dt className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Autor</dt>
              <dd className="mt-1 font-semibold text-slate-800">
                {portal.autor.nome} — {portal.autor.cargo}
                <br />
                {portal.autor.instituicao} — {portal.autor.campus}
              </dd>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <dt className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide text-slate-500">
                <Calendar size={12} aria-hidden="true" /> Publicado em
              </dt>
              <dd className="mt-1 font-semibold text-slate-800">{ova.dataPublicacao.slice(0, 4)}</dd>
            </div>
          </dl>

          <div>
            <h3 className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
              <GraduationCap size={16} className="text-brand-600" aria-hidden="true" /> Descrição
            </h3>
            <p className="mt-1 leading-relaxed text-slate-700">{ova.descricao}</p>
          </div>

          <div className="rounded-xl border border-brand-100 bg-brand-50/60 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-extrabold text-slate-900">Como citar este OVA</h3>
              <button
                type="button"
                onClick={copiar}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-extrabold transition ${
                  copiado
                    ? 'border-emerald-300 bg-white text-emerald-700'
                    : 'border-brand-200 bg-white text-brand-700 hover:bg-brand-100'
                }`}
              >
                {copiado ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                {copiado ? 'Copiado' : 'Copiar referência'}
              </button>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-700">{referencia}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            <a
              href={ova.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2 text-sm font-extrabold text-white transition hover:bg-brand-700"
            >
              Abrir OVA <ExternalLink size={14} aria-hidden="true" />
            </a>
            <a
              href={ova.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-bold text-white transition hover:bg-slate-800"
            >
              <GitHubIcon size={16} /> Repositório no GitHub
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
