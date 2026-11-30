import { sobMedida } from "@/data/sob-medida";

export type GalleryItem = { src: string; poster?: string; captions?: string; alt: string; categoria: "Fabricação"; equipamento: string; local?: string; cliente?: string; tipo: "foto" | "video"; data?: string };
export const categorias = ["Todos", "Fabricação"] as const;
const fotos = [
  "Vista lateral de caminhão combinado azul em área externa", "Caminhão combinado azul fotografado em pátio", "Caminhão combinado azul em vista lateral", "Caminhão combinado azul em ângulo frontal", "Caminhão combinado vermelho estacionado junto à fábrica", "Caminhão combinado vermelho em vista lateral", "Caminhão combinado vermelho visto pela traseira", "Caminhão combinado vermelho em ângulo frontal", "Equipamento combinado fotografado em área externa", "Equipamento combinado em vista lateral", "Caminhão combinado em pátio externo", "Caminhão combinado fotografado de perto", "Caminhão combinado azul em vista frontal", "Caminhão combinado azul em vista lateral", "Caminhão combinado azul em área aberta",
  "Caminhão de sucção e hidrojateamento preto em vista lateral", "Caminhão branco com equipamento de sucção em vista frontal", "Caminhão combinado branco com tanque e mangueira em vista lateral", "Caminhão combinado branco com tanque de sucção visto pela traseira", "Caminhão combinado branco estacionado junto à fábrica", "Caminhão combinado roxo ao lado da identificação Golden-Vac", "Caminhão combinado roxo fotografado pela traseira", "Caminhão combinado roxo com tanque e mangueiras em vista lateral", "Caminhão combinado roxo junto à placa Golden-Vac", "Caminhão combinado amarelo com grafismo nas cores do Brasil em vista lateral", "Caminhão combinado amarelo decorado em área externa", "Detalhe da traseira do caminhão com grafismo brasileiro", "Caminhão combinado decorado com grafismo brasileiro em vista lateral",
];
export const galeria: GalleryItem[] = [
  ...fotos.map((alt,index)=>({src:`/galeria/optimized/trabalho-${String(index+1).padStart(2,"0")}-1920.webp`,alt,categoria:"Fabricação" as const,equipamento:"Equipamento Golden-Vac",tipo:"foto" as const})),
  {src:"/galeria/video-1.mp4",poster:"/galeria/optimized/trabalho-02-1920.webp",alt:"Vídeo de equipamento Golden-Vac",categoria:"Fabricação",equipamento:"Equipamento Golden-Vac",tipo:"video"},
  {src:"/galeria/video-2.mp4",poster:"/galeria/optimized/trabalho-05-1920.webp",alt:"Vídeo de equipamento Golden-Vac",categoria:"Fabricação",equipamento:"Equipamento Golden-Vac",tipo:"video"},
  {src:"/galeria/video-3.mp4",poster:"/galeria/optimized/trabalho-09-1920.webp",alt:"Vídeo de equipamento Golden-Vac",categoria:"Fabricação",equipamento:"Equipamento Golden-Vac",tipo:"video"},
  {src:sobMedida.video,poster:sobMedida.poster,captions:sobMedida.captions,alt:"Projeto sob medida Golden-Vac, com engenharia dedicada",categoria:"Fabricação",equipamento:"Projeto sob medida",tipo:"video"},
];
