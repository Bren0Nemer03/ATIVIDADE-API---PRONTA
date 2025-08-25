async function buscarClima() {
    let cidade = document.getElementById("cidade").value;
    let resultado = document.getElementById("resultado");
  
    if (!cidade) {
      resultado.innerText = "Digite o nome de uma cidade.";
      return;
    }
  
    try {
      let res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cidade}&units=metric&appid=64ed82577ced7f69cb1687f0ce536131&lang=pt_br`);
      let data = await res.json();
  
      if (data.cod !== 200) {
        resultado.innerText = "Cidade não encontrada.";
        return;
      }
  
      resultado.innerText =
        "Cidade: " + data.name + "\n" +
        "Temperatura: " + data.main.temp + "°C\n" +
        "Mínima: " + data.main.temp_min + "°C\n" +
        "Máxima: " + data.main.temp_max + "°C\n" +
        "Clima: " + data.weather[0].description;
    } catch (erro) {
      resultado.innerText = "Erro ao consultar API.";
    }
  }
  