# Hipnoterapia

Site de consultoria de hipnose: serviços, vídeos, depoimentos, dúvidas frequentes e agendamento por WhatsApp.

## Estrutura

- `index.html`: o site inteiro (HTML, CSS e JavaScript em um único arquivo).
- `.nojekyll`: faz o GitHub Pages servir o arquivo como está.

## Como personalizar

Abra `index.html` e procure o bloco `<script>` no final do arquivo:

- `WHATSAPP`: número com DDI e DDD, sem espaços (exemplo: `5542999999999`).
- `VIDEOS`: preencha o campo `id` com o código do vídeo do YouTube (a parte depois de `v=` no link).

No corpo da página, troque os textos marcados como exemplo: nome, cidade, números, depoimentos e a foto no bloco `.portrait`.

## Publicar no GitHub Pages

1. No repositório, abra Settings, depois Pages.
2. Em Source, escolha Deploy from a branch, branch `main`, pasta `/ (root)`.
3. Salve. O endereço será `https://renannvolff.github.io/Hipnoterapia/`.
