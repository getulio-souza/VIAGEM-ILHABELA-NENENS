// Altere esta data para o dia e horário da viagem.
// Formato: AAAA-MM-DDTHH:mm:ss-03:00 (horário de Brasília).
const DATA_DA_VIAGEM = "2027-01-04T08:00:00-03:00";
const elementos = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds"),
  date: document.getElementById("trip-date"),
};

const destino = new Date(DATA_DA_VIAGEM);

function atualizarContagem() {
  const agora = new Date();
  const diferenca = destino.getTime() - agora.getTime();

  if (Number.isNaN(destino.getTime())) {
    elementos.date.textContent = "Confira a data configurada no arquivo script.js.";
    return;
  }

  if (diferenca <= 0) {
    elementos.days.textContent = "0";
    elementos.hours.textContent = "00";
    elementos.minutes.textContent = "00";
    elementos.seconds.textContent = "00";
    elementos.date.textContent = "Chegou o nosso momento! Aproveite cada segundo! ❤️";
    return;
  }

  const segundosTotais = Math.floor(diferenca / 1000);
  const dias = Math.floor(segundosTotais / 86400);
  const horas = Math.floor((segundosTotais % 86400) / 3600);
  const minutos = Math.floor((segundosTotais % 3600) / 60);
  const segundos = segundosTotais % 60;

  elementos.days.textContent = dias;
  elementos.hours.textContent = String(horas).padStart(2, "0");
  elementos.minutes.textContent = String(minutos).padStart(2, "0");
  elementos.seconds.textContent = String(segundos).padStart(2, "0");

  elementos.date.textContent = `Nossa viagem: ${destino.toLocaleString("pt-BR", {
    dateStyle: "long",
    timeStyle: "short",
  })}`;
}

atualizarContagem();
setInterval(atualizarContagem, 1000);
