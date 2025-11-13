const turboNafta = 1.66;
const turboAlcohol = 1.19;
const turboMetanol = 0.79;
const AspiradoNafta = 1.99;
const AspiradoAlcohol = 1.42;
const AspiradoMetanol = 0.95;

document.getElementById('opcion').addEventListener('change', mostrarCampos);

    function mostrarCampos() {
        const opcion = document.getElementById('opcion').value;
        const inputFields = document.getElementById('input-fields');
        inputFields.innerHTML = '';

        if (opcion == '1') {
            inputFields.innerHTML = `
                <label for="inyLBH">Ingrese el caudal de inyectores en lb/h:</label>
                <input type="number" id="inyLBH">
                <label for="cantidadInyectores">Ingrese la cantidad de Inyectores:</label>
                <input type="number" id="cantidadInyectores">
                <label for="tipoMotor">Seleccione el tipo de motor:</label>
                <select id="tipoMotor">
                    <option value="1">Aspirado Nafta</option>
                    <option value="2">Aspirado Alcohol</option>
                    <option value="3">Aspirado Metanol</option>
                    <option value="4">Turbo Nafta</option>
                    <option value="5">Turbo Alcohol</option>
                    <option value="6">Turbo Metanol</option>
                </select>
                <label for="porcentajeInyectores">Seleccione el porcentaje de uso de Inyectores:</label>
                <select id="porcentajeInyectores">
                    <option value="0.8">80% de uso (recomendado)</option>
                    <option value="0.9">90% de uso</option>
                    <option value="1">100% de uso</option>
                </select>
            `;
        } else if (opcion == '2') {
            inputFields.innerHTML = `
                <label for="potenciaMotor">Ingrese la potencia del motor:</label>
                <input type="number" id="potenciaMotor">
                <label for="cantidadInyectores">Ingrese la cantidad de Inyectores:</label>
                <input type="number" id="cantidadInyectores">
                <label for="tipoMotor">Seleccione el tipo de motor:</label>
                <select id="tipoMotor">
                    <option value="1">Aspirado Nafta</option>
                    <option value="2">Aspirado Alcohol</option>
                    <option value="3">Aspirado Metanol</option>
                    <option value="4">Turbo Nafta</option>
                    <option value="5">Turbo Alcohol</option>
                    <option value="6">Turbo Metanol</option>
                </select>
                <label for="porcentajeInyectores">Seleccione el porcentaje de uso de Inyectores:</label>
                <select id="porcentajeInyectores">
                    <option value="0.8">80% de uso (recomendado)</option>
                    <option value="0.9">90% de uso</option>
                    <option value="1">100% de uso</option>
                </select>
            `;
        }
    }

    function calcular() {
        const opcion = document.getElementById('opcion').value;
        const result = document.getElementById('result');
        let tipoMotor, valorMotor, porcentajeInyectores, usoInyector, cantidadInyectores, potenciaMotor, inyLBH, inyCCM;

        if (opcion == '1') {
            inyLBH = parseFloat(document.getElementById('inyLBH').value);
            cantidadInyectores = parseInt(document.getElementById('cantidadInyectores').value);
            tipoMotor = parseInt(document.getElementById('tipoMotor').value);
            porcentajeInyectores = parseFloat(document.getElementById('porcentajeInyectores').value);
            
            valorMotor = obtenerValorMotor(tipoMotor);
            usoInyector = porcentajeInyectores * cantidadInyectores;

            potenciaMotor = (inyLBH * usoInyector) * valorMotor;

            result.innerHTML = `---------------------------------<br>La potencia estimada es de: ${potenciaMotor.toFixed(2)}<br>---------------------------------`;
        } else if (opcion == '2') {
            potenciaMotor = parseFloat(document.getElementById('potenciaMotor').value);
            cantidadInyectores = parseInt(document.getElementById('cantidadInyectores').value);
            tipoMotor = parseInt(document.getElementById('tipoMotor').value);
            porcentajeInyectores = parseFloat(document.getElementById('porcentajeInyectores').value);
            
            valorMotor = obtenerValorMotor(tipoMotor);
            usoInyector = porcentajeInyectores * cantidadInyectores;

            inyLBH = (potenciaMotor / usoInyector) / valorMotor;
            inyCCM = ((potenciaMotor / usoInyector) / valorMotor) * 10.5;

            result.innerHTML = `----------------------------------------<br>Inyectores requeridos en lb/h: ${inyLBH.toFixed(2)}<br>--------------------------------------------<br>Inyectores requeridos en cc/m: ${inyCCM.toFixed(2)}<br>----------------------------------------`;
        }
    }

    function obtenerValorMotor(tipoMotor) {
        switch (tipoMotor) {
            case 1: return AspiradoNafta;
            case 2: return AspiradoAlcohol;
            case 3: return AspiradoMetanol;
            case 4: return turboNafta;
            case 5: return turboAlcohol;
            case 6: return turboMetanol;
        }
    }