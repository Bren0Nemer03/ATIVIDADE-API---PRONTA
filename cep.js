async function buscarCep() {
    let cep = document.getElementById("cepInput").value;
    if (!cep) {
      document.getElementById("resultadoCep").innerText = "Digite um CEP válido!";
      return;
    }
    let res = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    let data = await res.json();
  
    if (data.erro) {
      document.getElementById("resultadoCep").innerText = "CEP não encontrado.";
    } else {
      document.getElementById("resultadoCep").innerText =
        data.logradouro + ", " + data.bairro + ", " + data.localidade + " - " + data.uf;
    }
  }
  