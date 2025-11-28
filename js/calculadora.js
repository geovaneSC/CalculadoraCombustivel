function cal(){
    let v = document.getElementById("valor");
    let p = document.getElementById("PLitro");
    let res = document.getElementById("res");

    let n1 = Number(v.value);  // valor que você vai pagar
    let n2 = Number(p.value);  // preço por litro

    if(n1 > 0 && n2 > 0){
        res.style.padding ='50px';
        res.style.borderRadius = '5px';
        res.style.backgroundColor = '#198754';
        res.style.color = 'white';
        res.style.boxShadow = '10px 5px 5px rgba(255, 255, 255, 1)';  
        let resultado = (n1 / n2).toFixed(2);
        res.textContent = `${resultado} litros`;
    } else {
        res.style.padding ='50px';
        res.style.borderRadius = '5px';
        res.style.backgroundColor = 'rgba(150, 0, 0, 1)';
        res.style.color = 'white';
        res.style.boxShadow = '10px 5px 5px rgb(214, 214, 214)';  
        res.textContent = "Preencha os dois valores!";
    }
}
