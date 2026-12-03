/**
 * O que é só deste site (o resto vem do kit em assets/):
 *  1. liga os botões de demonstração ao canal configurado em config.js. Sem canal, a página fica em
 *     prévia: os botões levam ao fim da página, o botão final fica indisponível e o aviso aparece
 *     junto das ações. Nenhum e-mail fictício é aberto;
 *  2. preenche o link canônico e o endereço absoluto da imagem de compartilhamento quando há domínio;
 *  3. amplia as capturas de tela num diálogo que abre e fecha pelo teclado e devolve o foco.
 */
const config = window.SUALOJA_SITE ?? {};

// 1. Canal de contato
const contato = config.contato ?? {};
const formulario = String(contato.formulario ?? '').trim();
const mensagem = contato.mensagem ?? '';
const whatsapp = String(contato.whatsapp ?? '').replace(/\D/g, '');
const email = String(contato.email ?? '').trim();
let destino = null;
if (formulario) destino = formulario;
else if (whatsapp) destino = `https://wa.me/${whatsapp}?text=${encodeURIComponent(mensagem)}`;
else if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) && !email.endsWith('.example')) {
  destino = `mailto:${email}?subject=${encodeURIComponent('Demonstração do SuaLojaAqui')}&body=${encodeURIComponent(mensagem)}`;
}
if (destino) {
  for (const link of document.querySelectorAll('[data-contato]')) {
    link.href = destino;
    link.removeAttribute('aria-disabled');
    link.removeAttribute('role');
    if (formulario || whatsapp) {
      link.target = '_blank';
      link.rel = 'noopener';
    }
  }
  document.querySelectorAll('[data-previa]').forEach((el) => el.remove());
} else {
  document.documentElement.dataset.previa = '';
}

// 2. Domínio
if (config.dominio) {
  const url = config.dominio.replace(/\/$/, '') + '/';
  const canonical = Object.assign(document.createElement('link'), { rel: 'canonical', href: url });
  const og = Object.assign(document.createElement('meta'), { content: url });
  og.setAttribute('property', 'og:url');
  document.head.append(canonical, og);
  const image = document.querySelector('meta[property="og:image"]');
  if (image && !/^https?:/.test(image.content)) image.content = new URL(image.content, url).href;
}

// 3. Ampliar as telas
const dialog = document.querySelector('#ampliar');
const tela = dialog?.querySelector('.ampliar__tela');
let volta = null;
document.addEventListener('click', (event) => {
  const botao = event.target.closest('[data-ampliar]');
  if (!botao || !dialog) return;
  volta = botao;
  // a imagem só existe enquanto o diálogo está aberto (nenhuma imagem vazia na página)
  const imagem = Object.assign(new Image(Number(botao.dataset.w), Number(botao.dataset.h)), {
    src: botao.dataset.ampliar,
    alt: botao.querySelector('img')?.alt ?? '',
  });
  tela.replaceChildren(imagem);
  dialog.showModal();
});
dialog?.addEventListener('click', (event) => {
  // toque ou clique fora da imagem (no fundo escuro) fecha
  if (event.target === dialog) dialog.close();
});
dialog?.addEventListener('close', () => {
  tela.replaceChildren();
  volta?.focus();
  volta = null;
});
