let quantidadeVitoria = 32
let quantidadeDerrota = 4

function calculadoraPartidas(){
  return quantidadeVitoria - quantidadeDerrota
}

let saldo = calculadoraPartidas()

if(saldo<=10){
  console.log("O Herói tem de saldo de " + saldo + " está no nível de Ferro")
}else if(saldo <=20){
  console.log("O Herói tem de saldo de " + saldo + " está no nível de Bronze")
}else if(saldo <=50){
  console.log("O Herói tem de saldo de " + saldo + " está no nível de Prata")
}else if(saldo <=80){
  console.log("O Herói tem de saldo de " + saldo + " está no nível de Ouro")
}else if(saldo <=90){
  console.log("O Herói tem de saldo de " + saldo + " está no nível de Diamante")
}else if(saldo <=100){
  console.log("O Herói tem de saldo de " + saldo + " está no nível de Lendário")
}else if(saldo >=101){
  console.log("O Herói tem de saldo de " + saldo + " está no nível de Imortal")
}
