import { OVAS, type Ova } from './data/ovas'
import { dataDeHoje } from './utils/datas'

export const portal = {
  titulo: 'Laboratório Digital',
  subtitulo: 'Objetos Virtuais de Aprendizagem para os cursos de informática',
  descricao:
    `Coleção de ${OVAS.length} micro-aplicações web interativas desenvolvidas para uso em todos os cursos de informática do IFPR, Campus Assis Chateaubriand.`,
  autor: {
    nome: "Douglas Barbosa Sousa",
    cargo: "Docente EBTT",
    instituicao: "Instituto Federal do Paraná (IFPR)",
    campus: "Campus Assis Chateaubriand",
  },
  ano: 2026,
  repoUrl: 'https://github.com/douglasou-prof/portal-ovas-informatica-ifpr',
  urlPublicada: 'https://portal-ovas-informatica-ifpr.vercel.app',
}

/**
 * Referência ABNT da coleção. A data de acesso é calculada no navegador de quem cita,
 * conforme a orientação de não gravar uma data fixa.
 */
export function referenciaColecao(): string {
  return (
    'SOUSA, Douglas Barbosa. Laboratório Digital: objetos virtuais de aprendizagem para os cursos de informática. ' +
    `Assis Chateaubriand: Instituto Federal do Paraná, ${portal.ano}. ` +
    `Disponível em: ${portal.urlPublicada}/. Acesso em: ${dataDeHoje()}.`
  )
}

/** Referência ABNT de um OVA específico, montada a partir dos dados do catálogo. */
export function referenciaOva(ova: Ova): string {
  return (
    `SOUSA, Douglas Barbosa. ${ova.titulo} (OVA ${ova.numero}). ` +
    `Assis Chateaubriand: Instituto Federal do Paraná, ${portal.ano}. ` +
    `Disponível em: ${ova.url}. Acesso em: ${dataDeHoje()}.`
  )
}
