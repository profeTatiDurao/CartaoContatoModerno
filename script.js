function abrirServicos(){
  document.getElementById("inicio").classList.remove("ativa");
  document.getElementById("servicos").classList.add("ativa");
}

function voltarInicio(){
  document.getElementById("servicos").classList.remove("ativa");
  document.getElementById("inicio").classList.add("ativa");
}