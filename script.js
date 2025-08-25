function mostrar(secao) {
  document.getElementById("home").classList.remove("ativo");
  document.getElementById("dolar").classList.remove("ativo");
  document.getElementById("cep").classList.remove("ativo");
  document.getElementById("clima").classList.remove("ativo");
  document.getElementById(secao).classList.add("ativo");

  if (secao === "dolar") buscarDolar();
}

async function buscarDolar() {
  let res = await fetch("https://economia.awesomeapi.com.br/json/last/USD-BRL");
  let data = await res.json();
  document.getElementById("resultadoDolar").innerText =
    "Dólar hoje: R$ " + data.USDBRL.bid;
}

async function buscarCep() {
  let cep = document.getElementById("cepInput").value;
  let res = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
  let data = await res.json();
  document.getElementById("resultadoCep").innerText =
    data.logradouro + ", " + data.bairro + ", " + data.localidade + " - " + data.uf;
}

async function buscarClima() {
  let cidade = document.getElementById("cidadeInput").value;
  let res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cidade}&units=metric&appid=64ed82577ced7f69cb1687f0ce536131&lang=pt_br`);
  let data = await res.json();
  document.getElementById("resultadoClima").innerText =
    "Temperatura: " + data.main.temp + "°C\n" +
    "Clima: " + data.weather[0].description;
}
