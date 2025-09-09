
function somar(){
    n1 = document.getElementById("num1").value;
    n2 = document.getElementById("num2").value;
    result = Number(n1) + Number(n2);
    document.getElementById("resultado").innerHTML = result;
    }
function subtrair(){
    n1 = document.getElementById("num1").value;
    n2 = document.getElementById("num2").value;
    result = Number(n1) - Number(n2);
    document.getElementById("resultado").innerHTML = result;
    }
function multiplicar(){
    n1 = document.getElementById("num1").value;
    n2 = document.getElementById("num2").value;
    result = Number(n1) * Number(n2);
    document.getElementById("resultado").innerHTML = result;
    }     
function dividir(){
    n1 = document.getElementById("num1").value;
    n2 = document.getElementById("num2").value;
    result = Number(n1) / Number(n2);
    document.getElementById("resultado").innerHTML = result;
    }

function exponencial(){
    n1 = document.getElementById("num1").value;
    n2 = document.getElementById("num2").value;
    result = Math.pow(Number(n1), Number(n2));
    document.getElementById("resultado").innerHTML = result;
    }