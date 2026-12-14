// AJAX do DentalTech. Usa delegação de eventos, então funciona também
// com o conteúdo inserido depois. Sem JavaScript, o site continua normal.
(function() {
    "use strict";

    var main = document.querySelector("main.main");
    if (!main || !window.HTMLDialogElement) return;

    var headers = { "X-Requested-With": "XMLHttpRequest" };
    var modal = document.createElement("dialog");
    modal.className = "modal";
    modal.innerHTML = '<div class="modal-top"><h2></h2><button type="button" class="modal-close" aria-label="Fechar">&times;</button></div><div class="modal-body"></div>';
    document.body.appendChild(modal);
    var corpo = modal.querySelector(".modal-body");
    var pedido = 0; // ignora respostas antigas (ex.: busca enquanto digita)

    function ler(html) { return new DOMParser().parseFromString(html, "text/html"); }
    function falha() { window.alert("Não foi possível concluir a ação. Recarregue a página e tente novamente."); }

    // Busca uma página; sai para a navegação normal se não for uma tela interna
    function buscar(url) {
        return fetch(url, { headers: headers }).then(function(r) {
            var html = (r.headers.get("content-type") || "").indexOf("text/html") === 0;
            return r.text().then(function(texto) {
                var doc = html && ler(texto);
                if (!r.ok || !doc || !doc.querySelector("main.main")) {
                    window.location.assign(url);
                    return null;
                }
                return { doc: doc, url: r.url };
            });
        });
    }

    function trocarPagina(doc) {
        main.innerHTML = doc.querySelector("main.main").innerHTML;
        document.title = doc.title;
        window.iniciarPagina(main);
    }

    // historico: "push", "replace" ou nada
    function carregar(url, historico) {
        var atual = ++pedido;
        var foco = document.activeElement && document.activeElement.name;
        main.setAttribute("aria-busy", "true");
        return buscar(url).then(function(p) {
            if (!p || atual !== pedido) return;
            var busca = main.querySelector("input[type='search']");
            var digitado = busca && document.activeElement === busca ? busca.value : null;
            trocarPagina(p.doc);
            if (historico) history[historico + "State"](null, "", p.url);
            busca = main.querySelector("input[type='search']");
            if (digitado !== null && busca && busca.name === foco) {
                busca.value = digitado;
                busca.focus();
                busca.setSelectionRange(digitado.length, digitado.length);
            }
        }).catch(falha).finally(function() { main.removeAttribute("aria-busy"); });
    }

    // Coloca no modal o título, os avisos e o formulário da página recebida
    function preencherModal(doc, url) {
        var pagina = doc.querySelector("main.main");
        var form = pagina.querySelector("form[method='post']");
        if (!form) return false;
        if (!form.getAttribute("action")) form.setAttribute("action", url);
        modal.querySelector("h2").textContent = pagina.querySelector("h1").textContent.trim();
        corpo.innerHTML = "";
        pagina.querySelectorAll(".alert").forEach(function(a) { corpo.appendChild(a); });
        corpo.appendChild(form);
        window.iniciarPagina(corpo);
        if (!modal.open) modal.showModal();
        return true;
    }

    document.addEventListener("click", function(e) {
        if (e.target.closest(".modal-close") || e.target.closest(".modal .form-actions a")) {
            e.preventDefault();
            modal.close();
            return;
        }
        var link = e.target.closest("main.main a[href]");
        if (!link || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || link.target || link.hasAttribute("download")) return;

        if (/\/(novo|editar|excluir|aprovar)\/$/.test(link.pathname)) { // abre no modal
            e.preventDefault();
            buscar(link.href).then(function(p) {
                if (p && !preencherModal(p.doc, p.url)) window.location.assign(link.href);
            }).catch(falha);
        } else if (link.getAttribute("href").charAt(0) === "?" || link.closest(".pagination")) {
            e.preventDefault();
            carregar(link.href, "push");
        }
    });

    // Filtros e busca (GET)
    function urlDoFiltro(form, botao) {
        var url = new URL(form.getAttribute("action") || window.location.pathname, window.location.href);
        url.search = new URLSearchParams(new FormData(form, botao)).toString();
        return url.href;
    }

    var espera;
    document.addEventListener("input", function(e) {
        var form = e.target.closest("main.main form[method='get']");
        if (!form || e.target.type !== "search") return;
        clearTimeout(espera);
        espera = setTimeout(function() { carregar(urlDoFiltro(form), "replace"); }, 350);
    });

    document.addEventListener("submit", function(e) {
        var form = e.target;
        var noModal = modal.contains(form);
        if (e.defaultPrevented || (!noModal && !main.contains(form))) return;
        e.preventDefault();
        clearTimeout(espera);

        if (form.method !== "post") {
            carregar(urlDoFiltro(form, e.submitter), "push");
            return;
        }
        if (form.dataset.enviando) return; // evita duplo envio
        form.dataset.enviando = "1";
        var url = form.getAttribute("action") ? form.action : window.location.href;

        fetch(url, { method: "POST", headers: headers, body: new FormData(form, e.submitter) })
            .then(function(r) {
                if (r.status === 400) { // formulário com erros
                    return r.text().then(function(html) {
                        var doc = ler(html);
                        if (noModal) preencherModal(doc, url);
                        else trocarPagina(doc);
                    });
                }
                if (!r.ok) throw new Error(r.status);
                return r.json().then(function(resposta) {
                    if (modal.open) modal.close();
                    var destino = new URL(resposta.redirect, window.location.href);
                    // mesma tela: mantém os filtros e a página atual
                    if (destino.pathname === window.location.pathname) return carregar(window.location.href);
                    window.scrollTo(0, 0);
                    return carregar(destino.href, "push");
                });
            })
            .catch(falha)
            .finally(function() { delete form.dataset.enviando; });
    });

    window.addEventListener("popstate", function() { carregar(window.location.href); });
})();
