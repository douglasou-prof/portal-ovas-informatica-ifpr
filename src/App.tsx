import { useMemo, useState } from 'react'
import {
  BookOpen,
  Calendar,
  ExternalLink,
  Filter,
  GraduationCap,
  Info,
  LayoutGrid,
  MapPin,
  Search,
  Quote,
  Sparkles,
  User,
  X,
  Check,
  Copy,
} from 'lucide-react'
import { GitHubIcon } from './components/ui'
import { OvaModal } from './components/OvaModal'
import { CATEGORIAS, OVAS, type Ova } from './data/ovas'
import { portal, referenciaColecao } from './portal.config'
import { dataDeHoje } from './utils/datas'

export default function App() {
  const [busca, setBusca] = useState('')
  const [categoria, setCategoria] = useState<(typeof CATEGORIAS)[number]>('Todos')
  const [ovaSelecionado, setOvaSelecionado] = useState<Ova | null>(null)
  const [copiado, setCopiado] = useState(false)

  const filtrados = useMemo(() => {
    const termo = busca.trim().toLowerCase()
    return OVAS.filter((ova) => {
      const pertenceCategoria = categoria === 'Todos' || ova.categoria === categoria
      if (!pertenceCategoria) return false
      if (!termo) return true
      const texto = `${ova.titulo} ${ova.subtitulo} ${ova.descricao} ${ova.disciplina} ${ova.categoria}`.toLowerCase()
      return texto.includes(termo)
    })
  }, [busca, categoria])

  const copiarReferencia = async () => {
    const texto = referenciaColecao()
    try {
      await navigator.clipboard.writeText(texto)
    } catch {
      const area = document.createElement('textarea')
      area.value = texto
      document.body.appendChild(area)
      area.select()
      document.execCommand('copy')
      document.body.removeChild(area)
    }
    setCopiado(true)
    window.setTimeout(() => setCopiado(false), 2000)
  }

  const limpar = () => {
    setBusca('')
    setCategoria('Todos')
  }

  return (
    <div className="flex min-h-screen flex-col bg-[radial-gradient(1200px_600px_at_10%_-10%,#e0e7ff_0%,transparent_55%),radial-gradient(900px_500px_at_100%_0%,#fae8ff_0%,transparent_50%)]">
      <header className="sticky top-0 z-30 border-b border-white/70 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-fuchsia-500 text-white shadow-lift">
            <LayoutGrid size={22} aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-brand-600">
              <GraduationCap size={13} aria-hidden="true" />
              IFPR · Cursos de Informática
            </p>
            <h1 className="truncate text-base font-extrabold leading-tight text-slate-900 sm:text-lg">
              {portal.titulo} — OVAs
            </h1>
          </div>
          <a
            href="#autor"
            className="inline-flex items-center gap-2 rounded-xl border border-brand-200 bg-white px-3 py-2 text-sm font-bold text-brand-700 shadow-sm transition hover:border-brand-300 hover:bg-brand-50"
          >
            <User size={18} aria-hidden="true" />
            <span className="hidden sm:inline">Autoria</span>
          </a>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
        <section className="rounded-3xl border border-white/70 bg-white/70 p-6 shadow-soft backdrop-blur sm:p-10">
          <span className="chip bg-brand-600 text-white">
            <Sparkles size={14} aria-hidden="true" /> IFPR · Campus Assis Chateaubriand · {portal.ano}
          </span>
          <h2 className="mt-4 max-w-3xl text-3xl font-black leading-tight text-slate-900 sm:text-5xl">
            {portal.titulo}
          </h2>
          <p className="mt-2 max-w-2xl text-base font-bold text-brand-700 sm:text-lg">{portal.subtitulo}</p>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">{portal.descricao}</p>

          <div className="mt-6 grid max-w-2xl grid-cols-3 gap-2 text-center sm:gap-3">
            <div className="rounded-2xl bg-brand-50 px-3 py-3">
              <p className="text-2xl font-black text-brand-700">{OVAS.length}</p>
              <p className="text-[11px] font-bold uppercase tracking-wide text-brand-700/70">OVAs publicados</p>
            </div>
            <div className="rounded-2xl bg-fuchsia-50 px-3 py-3">
              <p className="text-2xl font-black text-fuchsia-700">7</p>
              <p className="text-[11px] font-bold uppercase tracking-wide text-fuchsia-700/70">Áreas de conhecimento</p>
            </div>
            <div className="rounded-2xl bg-emerald-50 px-3 py-3">
              <p className="text-2xl font-black text-emerald-700">100%</p>
              <p className="text-[11px] font-bold uppercase tracking-wide text-emerald-700/70">Gratuito e aberto</p>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <label className="relative flex-1">
              <span className="sr-only">Buscar OVA por título, descrição ou disciplina</span>
              <Search
                size={18}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={busca}
                onChange={(event) => setBusca(event.target.value)}
                placeholder="Buscar por título, tema ou disciplina…"
                className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-10 text-sm font-semibold text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-200"
              />
              {busca ? (
                <button
                  type="button"
                  onClick={() => setBusca('')}
                  aria-label="Limpar busca"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              ) : null}
            </label>
          </div>
        </section>

        <section className="mt-6" aria-label="Filtros por disciplina">
          <div className="flex items-center gap-2 text-sm font-extrabold text-slate-700">
            <Filter size={16} className="text-brand-600" aria-hidden="true" /> Filtrar por disciplina
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {CATEGORIAS.map((item) => {
              const ativo = categoria === item
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategoria(item)}
                  aria-pressed={ativo}
                  className={`rounded-full px-3.5 py-2 text-xs font-extrabold transition ${
                    ativo
                      ? 'bg-brand-600 text-white shadow-lift'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700'
                  }`}
                >
                  {item}
                </button>
              )
            })}
          </div>
        </section>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-bold text-slate-600" aria-live="polite">
            {filtrados.length} {filtrados.length === 1 ? 'OVA encontrado' : 'OVAs encontrados'}
            {categoria !== 'Todos' ? ` em ${categoria}` : ''}
            {busca.trim() ? ` para “${busca.trim()}”` : ''}
          </p>
          {(busca || categoria !== 'Todos') && (
            <button
              type="button"
              onClick={limpar}
              className="inline-flex items-center gap-1 text-xs font-bold text-brand-700 hover:underline"
            >
              <X size={13} aria-hidden="true" /> Limpar filtros
            </button>
          )}
        </div>

        {filtrados.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white/70 p-10 text-center">
            <BookOpen size={32} className="mx-auto text-slate-300" aria-hidden="true" />
            <p className="mt-3 font-extrabold text-slate-700">Nenhum OVA encontrado</p>
            <p className="text-sm text-slate-500">Tente outra palavra-chave ou selecione “Todos”.</p>
            <button
              type="button"
              onClick={limpar}
              className="mt-4 rounded-xl bg-brand-600 px-4 py-2 text-sm font-extrabold text-white hover:bg-brand-700"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtrados.map((ova) => (
              <li key={ova.slug}>
                <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift">
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-600 to-fuchsia-500 text-sm font-black text-white">
                      {String(ova.numero).padStart(2, '0')}
                    </span>
                    <span className="chip bg-brand-50 text-brand-700">{ova.categoria}</span>
                  </div>

                  <h3 className="mt-3 text-base font-extrabold leading-snug text-slate-900">{ova.titulo}</h3>
                  <p className="mt-1 text-xs font-bold text-slate-500">{ova.disciplina}</p>
                  <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">{ova.descricao}</p>

                  <div className="mt-4 flex items-center gap-2">
                    <a
                      href={ova.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-brand-600 px-3 py-2 text-xs font-extrabold text-white transition hover:bg-brand-700"
                    >
                      Abrir OVA <ExternalLink size={13} aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setOvaSelecionado(ova)}
                      aria-label={`Sobre o OVA ${ova.numero}: ${ova.tituloCurto}`}
                      title="Sobre este OVA"
                      className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-3 py-2 text-slate-600 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                    >
                      <Info size={16} aria-hidden="true" />
                    </button>
                    <a
                      href={ova.repo}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Repositório do OVA ${ova.numero} no GitHub`}
                      className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-3 py-2 text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
                    >
                      <GitHubIcon size={16} />
                    </a>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}

        <section id="autor" className="mt-12 scroll-mt-24">
          <div className="overflow-hidden rounded-3xl border border-brand-100 bg-gradient-to-br from-brand-50 via-white to-fuchsia-50 p-6 shadow-soft sm:p-8">
            <span className="chip bg-white text-brand-700">
              <BookOpen size={14} aria-hidden="true" /> Identificação e finalidade
            </span>
            <h2 className="mt-3 text-2xl font-black text-slate-900">Sobre este laboratório digital</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
              Este portal reúne produções didático-tecnológicas individuais desenvolvidas como Objetos Virtuais
              de Aprendizagem (OVAs) para o Cursos de Informática do IFPR do IFPR. Cada
              OVA é um repositório e uma aplicação independente, com código aberto, que pode ser usado em sala de
              aula, em atividades extraclasse ou como material de estudo.
            </p>

            <dl className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-white/80 p-4">
                <dt className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Autor</dt>
                <dd className="mt-1 font-extrabold text-slate-900">
                  {portal.autor.nome} — {portal.autor.cargo}
                </dd>
                <dd className="flex items-center gap-1 text-sm text-slate-600">
                  <MapPin size={14} aria-hidden="true" /> {portal.autor.instituicao} — {portal.autor.campus}
                </dd>
              </div>
              <div className="rounded-2xl bg-white/80 p-4">
                <dt className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Publicação</dt>
                <dd className="mt-1 flex items-center gap-1 font-extrabold text-slate-900">
                  <Calendar size={14} aria-hidden="true" /> {portal.ano}
                </dd>
                <dd className="text-sm text-slate-600">
                  Produção didático-tecnológica individual
                </dd>
              </div>
              <div className="rounded-2xl bg-white/80 p-4">
                <dt className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Licenças</dt>
                <dd className="mt-1 font-extrabold text-slate-900">Conteúdo CC BY-NC-SA 4.0</dd>
                <dd className="text-sm text-slate-600">Código-fonte sob licença MIT</dd>
              </div>
              <div className="rounded-2xl bg-white/80 p-4">
                <dt className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Público-alvo</dt>
                <dd className="mt-1 font-extrabold text-slate-900">Estudantes de informática</dd>
                <dd className="text-sm text-slate-600">Cursos de informática do IFPR</dd>
              </div>
            </dl>

            <a
              href={portal.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-extrabold text-white transition hover:bg-slate-800"
            >
              <GitHubIcon size={16} /> Repositório deste portal
            </a>
          </div>
        </section>

        <section id="como-citar" className="mt-6 scroll-mt-24">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
            <span className="chip bg-slate-900 text-white">
              <Quote size={14} aria-hidden="true" /> Como citar
            </span>
            <h2 className="mt-3 text-2xl font-black text-slate-900">Como citar este laboratório</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
              Referência da coleção completa, no padrão ABNT. A data de acesso é preenchida no seu navegador, no dia
              da consulta; para citar um OVA específico, abra o cartão dele em “Sobre este OVA”.
            </p>
            <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm leading-relaxed text-slate-800">{referenciaColecao()}</p>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={copiarReferencia}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-extrabold transition ${
                  copiado
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                    : 'border-slate-300 bg-white text-slate-800 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700'
                }`}
              >
                {copiado ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                {copiado ? 'Referência copiada' : 'Copiar referência da coleção'}
              </button>
              <span className="text-xs text-slate-500">Acesso em {dataDeHoje()}</span>
            </div>
          </div>
        </section>
      </main>

      <OvaModal ova={ovaSelecionado} onClose={() => setOvaSelecionado(null)} />

      <footer className="sticky bottom-0 z-20 border-t border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-3 text-[11px] text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:text-xs">
          <p>
            <span className="font-extrabold text-slate-800">
              © {portal.ano} {portal.autor.nome}
            </span>{' '}
            · {portal.autor.cargo} · {portal.autor.instituicao} — {portal.autor.campus}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <span className="chip bg-emerald-50 text-emerald-700">Conteúdo CC BY-NC-SA 4.0</span>
            <span className="chip bg-sky-50 text-sky-700">Código MIT</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
