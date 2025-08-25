async function buscarDolar() {
    try {
      let res = await fetch("https://economia.awesomeapi.com.br/json/last/USD-BRL");
      let data = await res.json();
      let dolar = data.USDBRL;
  
      document.getElementById("resultado").innerText =
        "Cotação Atual: R$ " + dolar.bid + "\n" +
        "Maior valor do dia: R$ " + dolar.high + "\n" +
        "Menor valor do dia: R$ " + dolar.low;
    } catch (e) {
      document.getElementById("resultado").innerText = "Erro ao buscar cotação.";
    }
  }
  buscarDolar();
  