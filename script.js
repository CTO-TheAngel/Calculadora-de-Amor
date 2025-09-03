function calculateLove(){
    const name1 = document.getElementById("name1").value;
    const name2 = document.getElementById("name2").value;

    if(name1 && name2){
        const regexSoloLetras = /^[A-Za-zÁÉÍÚÓáéíóúÑñ\s]+$/;
        if(!regexSoloLetras.test(name1)){
            document.getElementById("result").style.color = "red";
            document.getElementById("result").textContent = " El primer nombre no debe contener caracteres especiales ni numeros";
            return;
        }
        if(!regexSoloLetras.test(name2)){
            document.getElementById("result").style.color = "red";
            document.getElementById("result").textContent = " El segundo nombre no debe contener caracteres especiales ni numeros";
            return;
        }
        const hash = (name1 + name2).split('').reduce((acc, char) => acc+char.charCodeAt(0), 0);
        let lovePorcentage = hash % 101;
        if(name1 == "Choco" && name2 == "Gibrian"){
            lovePorcentage = "99"
        }
        if(lovePorcentage >90){
            confetti({
                particleCount: 350,
                spread: 8000,
                origin: {y:0.4}
            });
        }
        document.getElementById("result").style.color = "green";
        document.getElementById("result").textContent = `Tienes un ${lovePorcentage}% de compatibilidad`;
    }else{
        let mensaje = "Por favor ingresa ambos nombre";
        if(!name1 && name2) mensaje = " El primer nombre esta vacio";
        if(!name2 && name1) mensaje = " El segundo nombre esta vacio";
        const regexNumeros = /[0-9]/;
        if(name1 && regexNumeros.test(name1)) mensaje+= " El primer nombre no debe contener numeros"
        if(name1 && regexNumeros.test(name2)) mensaje+= " El segundo nombre no debe contener numeros"
        document.getElementById("result").style.color = "red";
        document.getElementById("result").textContent = mensaje;
    }
}