# Golden-Vac Equipamentos

Site institucional em Next.js, exportado como arquivos estáticos para hospedagem Apache/cPanel. O domínio configurado é `https://goldenvacequipamentos.com.br`.

## Preparar e gerar o site

Requer Node.js 22 ou superior e pnpm 11.25.0. Na pasta do projeto:

```powershell
pnpm install
pnpm dev
pnpm build
```

O build cria `out/`, já pronto para hospedagem. Envie **o conteúdo** dessa pasta para a pasta pública do domínio no cPanel (normalmente `public_html/`). O arquivo `out/.htaccess` força HTTPS, configura a página 404 e ativa cache para imagens, vídeo, CSS e JavaScript. Não é necessário manter um servidor Node.js na hospedagem.

O workflow do GitHub Actions roda o build e disponibiliza `out/` como artefato chamado `goldenvac-hostgator`; ele não publica o site no GitHub Pages.

## Imagens e vídeos

- As 28 fotos originais estão em `public/galeria/`; o build cria versões WebP responsivas em `public/galeria/optimized/` e exclui os JPEG/PNG originais de `out/`.
- Para adicionar fotos, coloque os arquivos em `public/galeria/` e cadastre-os em `src/data/galeria.ts`.
- O vídeo “Projetos sob medida” e seu poster e legendas ficam em `public/video/`. Os textos da seção estão em `src/data/sob-medida.ts`.
- O arquivo de legendas contém sete blocos distribuídos proporcionalmente ao longo de 29 segundos. Para ajustar a sincronização, edite os tempos de entrada e saída no arquivo `public/video/sob-medida.vtt`, usando o áudio como referência e mantendo no máximo duas linhas por bloco.

Para recomprimir um vídeo vertical para H.264, 720p, com áudio AAC a 96 kb/s e início rápido pela web, ajustando a saída para ficar abaixo de 2 MB:

```powershell
ffmpeg -i entrada.mp4 -vf "scale=720:1280:force_original_aspect_ratio=decrease,pad=720:1280:(ow-iw)/2:(oh-ih)/2,format=yuv420p" -c:v libx264 -preset veryfast -crf 28 -c:a aac -b:a 96k -movflags +faststart saida.mp4
```

Se o áudio não for necessário, troque `-c:a aac -b:a 96k` por `-an`. Confira o tamanho do arquivo gerado; se ainda passar de 2 MB, aumente o CRF gradualmente. Para gerar poster WebP a partir do primeiro segundo:

```powershell
ffmpeg -ss 1 -i saida.mp4 -frames:v 1 -c:v libwebp -quality 76 poster.webp
```

## Dados do site

- **Contatos e localização:** `src/config/site.ts`.
- **Equipamentos e especificações confirmadas:** `src/data/equipamentos.ts`.
- **Serviços, etapas e FAQ:** `src/data/site-content.ts`.
- **Itens da galeria:** `src/data/galeria.ts`.
- **Política de privacidade:** `src/app/politica-de-privacidade/page.tsx`.

O formulário organiza os dados e os inclui na mensagem enviada pelo WhatsApp. O campo “Aplicação principal” é opcional.

## Publicar no cPanel

1. Rode `pnpm build` ou baixe o artefato `goldenvac-hostgator` no GitHub Actions.
2. Para criar um ZIP com `index.html` e `.htaccess` diretamente na raiz do arquivo, use no PowerShell:

   ```powershell
   $paths = Get-ChildItem -Force out | Select-Object -ExpandProperty FullName
   Compress-Archive -Path $paths -DestinationPath goldenvac-hostgator.zip -Force
   ```

3. Envie o conteúdo do ZIP para a raiz pública do domínio no Gerenciador de Arquivos do cPanel.
4. No painel HostGator, confirme o apontamento DNS do domínio e ative o certificado SSL. Depois, confira a página inicial, os três equipamentos, a política de privacidade e `https://goldenvacequipamentos.com.br/sitemap.xml`.

## Estrutura principal

```text
src/app/                 páginas, metadados, sitemap e robots
src/components/          seções, navegação, galeria e formulário
src/config/site.ts       contatos, domínio e localização
src/data/                conteúdo das seções, equipamentos e galeria
public/                  marca, fotos, vídeos, legendas e .htaccess
scripts/                 conversão de imagens e limpeza da exportação
```
