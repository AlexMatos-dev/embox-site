# EmBox Caixas — site institucional

Projeto inicial em Next.js + React + TypeScript + Tailwind CSS. Preparado para rodar localmente.

## Requisitos

- Node.js 20.9 ou superior (recomendado: versão LTS atual)
- npm

## Rodar no Windows

1. Extraia o ZIP.
2. Abra a pasta `embox-site` no VS Code.
3. No terminal, execute:

```bash
npm install
```

4. Copie `.env.example` para `.env.local`.
5. Abra `.env.local` e preencha o número oficial do WhatsApp, apenas com números e código do país. Exemplo de formato: `5575999999999`.
6. Inicie o projeto:

```bash
npm run dev
```

7. Acesse http://localhost:3000

Para gerar a versão de produção:

```bash
npm run build
npm run start
```

## Antes de publicar

- Substituir as ilustrações temporárias por fotos reais e aprovadas dos produtos EmBox.
- Inserir a logo oficial em SVG/PNG. O wordmark atual é provisório e apenas tipográfico.
- Confirmar telefone/WhatsApp, endereço completo, cobertura de entrega, materiais, formatos, pedido mínimo e condições comerciais.
- Revisar os textos institucionais com a empresa.
- Criar páginas completas para cada categoria de produto. As rotas já estão listadas no sitemap como plano de arquitetura, mas ainda não foram implementadas.
- Revisar URLs antigas do site e criar redirecionamentos 301 antes de trocar o site publicado.
- Configurar Google Search Console e Analytics.
- Validar title, descrição, canonical, dados estruturados e conteúdo com informações reais.

## Importante sobre as imagens

As caixas exibidas nesta primeira versão são ilustrações vetoriais genéricas criadas para compor o layout. Não representam modelos reais nem devem ser usadas como fotografia comercial. Coloque as fotos reais em `public/images/` e substitua os componentes de ilustração antes da publicação.

## Estrutura

- `src/app/page.tsx`: página inicial
- `src/app/globals.css`: identidade visual e responsividade
- `src/components/`: cabeçalho, rodapé e ilustrações
- `src/lib/site.ts`: dados básicos e link do WhatsApp
- `src/app/sitemap.ts` e `robots.ts`: base técnica de SEO

## Publicar no GitHub Pages

O workflow em `.github/workflows/deploy-pages.yml` publica automaticamente a pasta estática `out` quando há push na branch `main`. No repositório, habilite **Settings > Pages > Source: GitHub Actions**. O site será público, mesmo com o código-fonte privado; publicar Pages a partir de um repositório privado depende do plano GitHub da conta.

Para habilitar os links de WhatsApp, adicione o segredo `NEXT_PUBLIC_WHATSAPP_NUMBER` em **Settings > Secrets and variables > Actions** com o número comercial completo, apenas dígitos e código do país.
