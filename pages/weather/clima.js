const botao = document.getElementById("botao");
const input = document.getElementById("cidade");
const mensagem = document.getElementById("mensagem");

botao.addEventListener("click", clicou);

input.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    clicou();
  }
});

async function clicou() {
  const cidade = input.value;

  if (cidade === "") {
    mensagem.textContent = "Digite uma cidade!";
    return;
  }

  mensagem.textContent = "Carregando...";

  // Insira sua chave da OpenWeatherMap aqui.
  const apiKey = "SUA_CHAVE_AQUI";

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${apiKey}&units=metric&lang=pt_br`;

  try {
    const resposta = await fetch(url);
    const dados = await resposta.json();
    console.log(dados);

    if (dados.cod === "404") {
      mensagem.textContent = "Cidade não encontrada!";
      return;
    }

    mensagem.innerHTML = `📍 ${dados.name} <br>
        ${dados.main.temp}°C <br>
        Sensação: ${dados.main.feels_like}°C <br>
        ${dados.weather[0].description}`;
  } catch (erro) {
    mensagem.textContent = "Erro ao buscar dados!";
    console.log(erro);
  }
}

function voltar() {
  window.history.back();
}
