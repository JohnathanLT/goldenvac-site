import type { Metadata } from "next";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: `Aviso de privacidade da ${site.legalName}.`,
  alternates: { canonical: `${site.url}/politica-de-privacidade/` },
};

export default function Privacy() {
  return <main className="min-h-screen bg-white pb-20 pt-32"><article className="container max-w-3xl"><p className="eyebrow">TRANSPARÊNCIA E PRIVACIDADE</p><h1 className="section-title">Política de Privacidade</h1><p className="mt-5 leading-7 text-[#65656a]">A {site.legalName}, inscrita no CNPJ {site.cnpj}, respeita a privacidade de quem entra em contato por este site. Este aviso explica quais informações são tratadas quando você solicita um orçamento ou conversa com nossa equipe.</p><h2 className="mt-9 font-display text-2xl font-bold">Dados que podemos receber</h2><p className="mt-2 leading-7 text-[#65656a]">Nome, empresa ou órgão, cidade e estado, telefone/WhatsApp, e-mail e informações que você incluir na mensagem. Esses dados são fornecidos diretamente por você no formulário ou nos canais de contato.</p><h2 className="mt-8 font-display text-2xl font-bold">Finalidade e compartilhamento</h2><p className="mt-2 leading-7 text-[#65656a]">Usamos os dados para responder à sua solicitação, preparar propostas e dar continuidade ao atendimento. As informações preenchidas no formulário são organizadas para envio pelo WhatsApp. Não vendemos seus dados. Eles podem ser compartilhados quando necessário para operar o atendimento ou cumprir obrigação legal.</p><h2 className="mt-8 font-display text-2xl font-bold">Seus direitos e contato</h2><p className="mt-2 leading-7 text-[#65656a]">Você pode solicitar confirmação, acesso, correção ou exclusão de dados pessoais, observadas as obrigações legais aplicáveis. Para exercer seus direitos ou tirar dúvidas sobre privacidade, escreva para {site.emails.map((email,index)=><span key={email.address}>{index>0&&" ou "}<a className="font-semibold text-[#775d0f] underline" href={`mailto:${email.address}`}>{email.address}</a></span>)} ou entre em contato pelos telefones indicados na seção de contato.</p><p className="mt-8 text-xs text-[#85858a]">Este aviso pode ser atualizado para refletir mudanças no atendimento ou na legislação.</p></article></main>;
}
