import $ from "jquery";
import "../scss/styles.scss";

$(function () {
    const $dias = $("#dias");
    const $horas = $("#horas");
    const $minutos = $("#minutos");
    const $segundos = $("#segundos");

    const dataPrimeiroJogo = new Date("2026-06-13T19:00:00-03:00");

    function atualizarContagem() {
        const agora = new Date();
        const diferenca = dataPrimeiroJogo.getTime() - agora.getTime();

        if (!$dias.length || !$horas.length || !$minutos.length || !$segundos.length) return;

        if (diferenca <= 0) {
            $dias.text("0");
            $horas.text("00");
            $minutos.text("00");
            $segundos.text("00");
            return;
        }

        const totalSegundos = Math.floor(diferenca / 1000);
        const diasRestantes = Math.floor(totalSegundos / 86400);
        const horasRestantes = Math.floor((totalSegundos % 86400) / 3600);
        const minutosRestantes = Math.floor((totalSegundos % 3600) / 60);
        const segundosRestantes = totalSegundos % 60;

        $dias.text(String(diasRestantes));
        $horas.text(String(horasRestantes).padStart(2, "0"));
        $minutos.text(String(minutosRestantes).padStart(2, "0"));
        $segundos.text(String(segundosRestantes).padStart(2, "0"));
    }

    atualizarContagem();
    setInterval(atualizarContagem, 1000);

    let ativo = false;
    const $botao = $("#btn-campeao");
    const $mensagem = $("#mensagem");

    if ($botao.length && $mensagem.length) {
        $mensagem.hide();

        $botao.on("click", function () {
            ativo = !ativo;

            if (ativo) {
                $mensagem
                    .text("🇧🇷 BRASIL CAMPEÃO 🇧🇷")
                    .stop(true, true)
                    .fadeIn(400);
            } else {
                $mensagem
                    .stop(true, true)
                    .fadeOut(300, function () {
                        $(this).text("");
                    });
            }
        });
    }

    $(".card-jogo, .grupo-card").on("mouseenter", function () {
        $(this).stop(true).animate({ opacity: 0.88 }, 150);
    }).on("mouseleave", function () {
        $(this).stop(true).animate({ opacity: 1 }, 150);
    });
});
