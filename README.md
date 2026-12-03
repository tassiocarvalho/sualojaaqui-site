# SuaLojaAqui — site comercial

**[Acesse o site do SuaLojaAqui](https://tassiocarvalho.github.io/sualojaaqui-site/)**

Página de apresentação do SuaLojaAqui, um PDV não fiscal com estoque, compras e financeiro para comércios de balcão.

O site é estático. Para visualizar localmente, execute `python -m http.server 4173 --bind 127.0.0.1` nesta pasta e abra `http://127.0.0.1:4173/`.

Em uma hospedagem estática, use a raiz deste repositório como diretório de saída. O site dispensa etapa de compilação.

O contato comercial e o domínio ficam em `config.js`. A demonstração permanece em prévia enquanto o canal de contato estiver vazio. Quando o domínio estiver definido, atualize também as URLs de compartilhamento no `<head>` do `index.html`.
