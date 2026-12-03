/**
 * Dados comerciais do site, num lugar só. Edite aqui; a página não precisa ser mexida.
 *
 * Enquanto nenhum canal de contato estiver preenchido, o site fica em PRÉVIA: os botões
 * "Solicitar demonstração" levam ao fim da página, o botão final fica indisponível e o aviso
 * "o pedido de demonstração ainda não está disponível" aparece junto das ações. Nenhum e-mail é aberto.
 * Os quatro botões usam o formulário quando configurado, com WhatsApp e e-mail como alternativas.
 */
window.SUALOJA_SITE = {
  contato: {
    /** Link público do formulário de solicitação de demonstração. */
    formulario: 'https://forms.gle/1yj5tQWCMPXvfg3e9',
    /** WhatsApp com DDI e DDD, só números (ex.: '5571900000000'). Tem prioridade sobre o e-mail. */
    whatsapp: '',
    /** E-mail que recebe os pedidos de demonstração. */
    email: '',
    /** Texto que já vem escrito na mensagem. */
    mensagem: 'Olá! Quero uma demonstração do SuaLojaAqui para a minha loja.',
  },
  /** Endereço do site depois de publicado (ex.: 'https://www.exemplo.com.br'): preenche o link canônico e o og:url. */
  dominio: '',
};
