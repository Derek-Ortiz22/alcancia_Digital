document.getElementById('billetes').addEventListener('submit', registrarDinero);
document.getElementById('btnRetirar').addEventListener('click', retirarDinero);

function registrarDinero(e){
    e.preventDefault();

const tipoBillete = document.getElementById('tipoBillete').value;
const cantidadBillete = document.getElementById('cantidadBillete').value;
const tipoMoneda = document.getElementById('tipoMoneda').value;
const cantidadMoneda = document.getElementById('cantidadMoneda').value;

const valorBillete = Number(tipoBillete.replace("$", ""));
const valorMoneda = tipoMoneda === "ninguna" ? 0 : Number(tipoMoneda.replace("$", ""));
const cantBillete = Number(cantidadBillete);
const cantMoneda = Number(cantidadMoneda);
const total = (valorBillete * cantBillete) + (valorMoneda * cantMoneda);

const dinero = {tipo: "ahorro", tipoBillete, cantidadBillete, tipoMoneda, cantidadMoneda, total};

let dineroT = JSON.parse(localStorage.getItem('dineroT')) || [];
    dineroT.push(dinero);

localStorage.setItem("dineroT", JSON.stringify(dineroT));

mostrarAhorro();
mostrarTotal();

}

function mostrarAhorro(){
    const lista = document.getElementById('listaAhorros');
    const dineroT = JSON.parse(localStorage.getItem ('dineroT')) || [];

    let tabla;
    tabla = `<table border ="1">
        <tr>
          <th>Tipo de Billete</th>
          <th>Cantidad de billetes</th>
          <th>Tipo de Moneda</th>
          <th>Cantidad de monedas</th>
          <th>Total</th>
        </tr>`;
        dineroT.forEach((u,index)=>{
            if (u.tipo === "retiro") return;
            
            tabla+=` <tr>
            <td>${u.tipoBillete}</td>
            <td>${u.cantidadBillete}</td>
            <td>${u.tipoMoneda}</td>
            <td>${u.cantidadMoneda}</td>
            <td>${u.total}</td>
        </tr>`;
        });
        tabla+=`</table>`
        lista.innerHTML=tabla;
}

function totalAhorro() {
    const dineroT = JSON.parse(localStorage.getItem('dineroT')) || [];
    let total = 0;

    dineroT.forEach(item => {
        if(item.tipo === "ahorro") total += item.total;
        if(item.tipo === "retiro") total -= item.total;
    });

    return total;
}

function mostrarTotal(){
    document.getElementById("totalAhorro").textContent = "$" + totalAhorro();
}

function retirarDinero(){
    let cantidad = Number(prompt("¿Cuánto deseas retirar?"));

    if(isNaN(cantidad) || cantidad <= 0){
        alert("Cantidad inválida.");
        return;
    }

    let saldoActual = totalAhorro();

    if(cantidad > saldoActual){
        alert("No tienes suficiente dinero. Saldo actual: $" + saldoActual);
        return;
    }

    const movimiento = {
        tipo: "retiro",
        total: cantidad
    };

    let dineroT = JSON.parse(localStorage.getItem('dineroT')) || [];
    dineroT.push(movimiento);

    localStorage.setItem("dineroT", JSON.stringify(dineroT));

    if (typeof mostrarAhorro === "function") mostrarAhorro();
    mostrarTotal();

    alert("Retiro exitoso. Nuevo saldo: $" + totalAhorro());
}