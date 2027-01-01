(function () {
  "use strict";
  function iniciar() {
    if (!window.ZB || !window.ZB.estado || document.getElementById("wa-shortcuts")) return;
    function el(tag, props, text) {
      var node = document.createElement(tag);
      Object.keys(props || {}).forEach(function (key) { node[key] = props[key]; });
      if (text !== undefined) node.textContent = text;
      return node;
    }
    var botao = el("button", { id: "wa-shortcuts", type: "button" }, "WhatsApp");
    botao.setAttribute("aria-label", "Preparar mensagem para WhatsApp");
    botao.style.cssText = "position:fixed;right:18px;bottom:18px;z-index:999;background:#128c7e;color:white;border:0;border-radius:24px;padding:13px 18px;font:600 15px system-ui;box-shadow:0 3px 12px #0003;cursor:pointer";
    var dialogo = el("dialog", {});
    dialogo.setAttribute("aria-labelledby", "wa-title");
    dialogo.style.cssText = "width:min(92vw,540px);max-height:88vh;overflow:auto;border:0;border-radius:16px;padding:22px;box-shadow:0 12px 50px #0005;color:#17352f";
    var titulo = el("h2", { id: "wa-title", style: "margin:0 0 8px" }, "Preparar mensagem");
    var ajuda = el("p", { style: "margin:0 0 16px;color:#52645f" }, "Escolha o paciente e o assunto. Confira ou edite o texto antes de abrir o WhatsApp.");
    function campo(rotulo, controle) {
      var label = el("label", { style: "display:block;margin:14px 0 6px;font-weight:600" }, rotulo);
      label.appendChild(controle);
      return label;
    }
    var estilo = "box-sizing:border-box;width:100%;padding:11px;border:1px solid #b9cbc6;border-radius:8px;background:white;color:#17352f;font:inherit";
    var paciente = el("select", { style: estilo, "aria-label": "Escolha o paciente" });
    var assunto = el("select", { style: estilo, "aria-label": "Escolha o assunto" });
    [["pagamento","Lembrar sobre pagamento"],["consulta","Agendar consulta"],["pilates","Agendar pilates"]].forEach(function (item) {
      assunto.appendChild(el("option", { value: item[0] }, item[1]));
    });
    var mensagem = el("textarea", { rows: 6, style: estilo + ";resize:vertical", "aria-label": "Mensagem para revisar e editar" });
    var fechar = el("button", { type: "button", style: "padding:10px 14px;border:1px solid #b9cbc6;border-radius:8px;background:white;cursor:pointer" }, "Cancelar");
    var abrir = el("button", { type: "button", style: "padding:10px 14px;border:0;border-radius:8px;background:#128c7e;color:white;font-weight:600;cursor:pointer" }, "Abrir WhatsApp");
    var acoes = el("div", { style: "display:flex;justify-content:flex-end;gap:10px;margin-top:18px" });
    acoes.append(fechar, abrir);
    dialogo.append(titulo, ajuda, campo("Paciente", paciente), campo("Assunto", assunto), campo("Mensagem (editável)", mensagem), acoes);
    document.body.append(botao, dialogo);
    function pacientesComTelefone() {
      return (window.ZB.estado().dados.pacientes || []).filter(function (p) { return p.telefone; });
    }
    function textoPronto(p, tipo) {
      if (tipo === "pagamento") return "Olá, " + p.nome + "! Tudo bem? Estamos entrando em contato para lembrar sobre um pagamento pendente referente aos atendimentos no Espaço Movimente-Se. Quando puder, poderia verificar? Se já realizou o pagamento, por favor desconsidere esta mensagem. Ficamos à disposição.";
      if (tipo === "pilates") return "Olá, " + p.nome + "! Tudo bem? Gostaríamos de combinar seu horário de pilates no Espaço Movimente-Se. Qual dia e horário ficam melhores para você?";
      return "Olá, " + p.nome + "! Tudo bem? Gostaríamos de combinar seu horário de consulta no Espaço Movimente-Se. Qual dia e horário ficam melhores para você?";
    }
    function atualizarMensagem() {
      var p = pacientesComTelefone().find(function (item) { return item._id === paciente.value; });
      if (p) mensagem.value = textoPronto(p, assunto.value);
    }
    botao.addEventListener("click", function () {
      var ps = pacientesComTelefone();
      paciente.replaceChildren();
      ps.forEach(function (p) { paciente.appendChild(el("option", { value: p._id }, p.nome + " · " + p.telefone)); });
      if (!ps.length) { alert("Cadastre um paciente com telefone/WhatsApp antes de preparar a mensagem."); return; }
      atualizarMensagem();
      dialogo.showModal();
    });
    paciente.addEventListener("change", atualizarMensagem);
    assunto.addEventListener("change", atualizarMensagem);
    fechar.addEventListener("click", function () { dialogo.close(); });
    abrir.addEventListener("click", function () {
      var p = pacientesComTelefone().find(function (item) { return item._id === paciente.value; });
      if (!p) return;
      var numero = String(p.telefone).replace(/\D/g, "");
      if (numero.length < 10) { alert("Confira o telefone/WhatsApp deste paciente no cadastro."); return; }
      if (numero.length <= 11) numero = "55" + numero;
      window.open("https://wa.me/" + numero + "?text=" + encodeURIComponent(mensagem.value), "_blank", "noopener,noreferrer");
      dialogo.close();
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(iniciar, 100); });
  else setTimeout(iniciar, 100);
})();