# Hipnoterapia

Site de consultoria de hipnose: serviços, vídeos, depoimentos, dúvidas frequentes e agendamento por WhatsApp. Site estático, sem build: basta publicar os arquivos.

## Estrutura

```
index.html            Só a marcação (textos e seções)
css/
  tokens.css          Cores, fontes e medidas (identidade visual)
  base.css            Reset, tipografia, botões, utilitários
  layout.css          Cabeçalho, topo, sobre, contato, rodapé
  components.css      Cards, passos, vídeos, FAQ, formulário
js/
  config.js           ★ DADOS DO SITE: único arquivo a editar
  utils.js            Funções compartilhadas
  main.js             Liga os módulos
  modules/
    bind.js           Aplica os dados do config.js na página
    menu.js           Menu do celular
    effects.js        Progresso, aparecer ao rolar, brilho nos cards
    videos.js         Cartões de vídeo (player carrega só no clique)
    contact-form.js   Validação e link do WhatsApp
    breathing.js      Respiração guiada
    hero-canvas.js    Espiral e partículas do topo
    seo.js            Dados estruturados para o Google (só em produção)
assets/               favicon.svg, og-image.png (e a foto, quando houver)
robots.txt, sitemap.xml
```

Os scripts são comuns (sem módulos ES), então o site também abre com duplo clique em `index.html`, sem servidor.

## Colocar os dados reais

Edite **somente `js/config.js`**:

- `whatsapp`: com código do país e DDD, só números (ex.: `5542999999999`). Enquanto for o número de exemplo, o botão do WhatsApp fica desativado de propósito.
- `nome`, `marca`, `cidade`, `telefoneExibicao`, `atendimento`.
- `estatisticas`: os três números do topo.
- `redes`: links do Instagram e do YouTube (vazio esconde o botão).
- `videos`: cole o link do YouTube em `video`. Sem link, o cartão aparece como "em breve".
- `url`: endereço final do site.
- `modoExemplo`: mude para `false` quando tudo estiver preenchido. Isso esconde os avisos "de exemplo" e liga os dados estruturados do Google.

Textos fixos (serviços, passos, depoimentos, perguntas) ficam no `index.html`. Para a foto, veja o comentário na seção "Sobre".

## Antes de divulgar

1. Preencha o `config.js` e ponha `modoExemplo: false`.
2. Troque os depoimentos de exemplo por reais (com autorização).
3. Se usar domínio próprio, atualize o endereço em `index.html` (`canonical`, `og:url`, `og:image`), em `robots.txt`, em `sitemap.xml` e em `url` no `config.js`.
4. Gere de novo a imagem de compartilhamento `assets/og-image.png` (1200x630) com o nome real.

## Publicar no GitHub Pages

Settings, Pages, Deploy from a branch, branch `main`, pasta `/ (root)`. Endereço: `https://renannvolff.github.io/Hipnoterapia/`.

Domínio próprio: em Pages, campo Custom domain. No DNS, quatro registros A (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) e um CNAME de `www` para `renannvolff.github.io`.
