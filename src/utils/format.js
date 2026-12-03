// Funções e listas pequenas que várias telas usam.
// (Versão ampliada: tem tudo da anterior + itens novos.)

// 70.99 -> "R$ 70,99"
export function formatPrice(value) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
}

// "2026-09-07" -> "07/09/2026"
export function formatDate(iso) {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

// "Ryan Oliveira" -> "RO" (usado no avatar)
export function getInitials(name = "") {
  return name.split(" ").filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join("");
}

// Digitou 35999101653 -> "(35) 99910-1653"
export function maskPhone(value) {
  const d = value.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

// Data de "n dias atrás" no formato "2026-11-18"
export function daysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
}

// Estados brasileiros
export const UFS = ["AC","AL","AP","AM","BA","CE","DF","ES","GO","MA","MT","MS","MG","PA","PB","PR","PE","PI","RJ","RN","RS","RO","RR","SC","SP","SE","TO"];

// Texto bonito para cada status (o código usa minúsculas, a tela mostra isto)
export const STATUS_LABEL = {
  ativo: "Ativo", reservado: "Reservado", esgotado: "Esgotado",
  pendente: "Pendente", enviado: "Enviado", entregue: "Entregue", cancelado: "Cancelado",
  doada: "Doada", coleta: "Aguardando coleta", ativa: "Ativa", embreve: "Em breve",
};
