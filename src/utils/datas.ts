/** Converte uma data ISO (aaaa-mm-dd) para o formato brasileiro dd/mm/aaaa. */
export function formatarData(iso: string): string {
  const [ano, mes, dia] = iso.split('-')
  if (!ano || !mes || !dia) return iso
  return `${dia}/${mes}/${ano}`
}

/** Data de acesso no formato dd/mm/aaaa, calculada no navegador do visitante. */
export function dataDeHoje(): string {
  const hoje = new Date()
  const dia = String(hoje.getDate()).padStart(2, '0')
  const mes = String(hoje.getMonth() + 1).padStart(2, '0')
  return `${dia}/${mes}/${hoje.getFullYear()}`
}
