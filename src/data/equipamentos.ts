export type Spec = { rotulo: string; valor: string };
export type Equipamento = { slug: string; nome: string; categoria: string; resumo: string; specs: Spec[]; fotos: string[]; destaque: boolean; aplicacoes: string[] };

export const equipamentos: Equipamento[] = [
  { slug: "combinado-vacall-12m3", nome: "Combinado Vacall 12 m³", categoria: "Combinado", resumo: "Sucção a vácuo e hidrojateamento integrados no mesmo equipamento.", specs: [{ rotulo: "Capacidade", valor: "12 m³" }, { rotulo: "Sistema", valor: "Sucção + hidrojateamento" }], fotos: ["/galeria/optimized/trabalho-02-1920.webp", "/galeria/optimized/trabalho-03-1920.webp", "/galeria/optimized/trabalho-05-1920.webp"], destaque: true, aplicacoes: [] },
  { slug: "sistema-succao-vacuo", nome: "Equipamento de sucção a vácuo", categoria: "Sucção a vácuo", resumo: "Sistema de vácuo para sucção e transporte de resíduos líquidos.", specs: [], fotos: ["/galeria/optimized/trabalho-09-1920.webp", "/galeria/optimized/trabalho-10-1920.webp", "/galeria/optimized/trabalho-11-1920.webp"], destaque: true, aplicacoes: [] },
  { slug: "hidrojateador", nome: "Hidrojateador", categoria: "Hidrojateamento", resumo: "Equipamento de alta pressão para limpeza e desobstrução de redes.", specs: [], fotos: ["/galeria/optimized/trabalho-13-1920.webp", "/galeria/optimized/trabalho-14-1920.webp", "/galeria/optimized/trabalho-15-1920.webp"], destaque: true, aplicacoes: [] },
];
