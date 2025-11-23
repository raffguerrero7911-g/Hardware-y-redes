// --- Banco de preguntas para Cuestionario Interactivo ---
const bancoPreguntas = [
  {q:"¿Cuál es el cerebro del computador?", opts:["RAM","CPU","GPU","SSD"], ans:1},
  {q:"¿Qué dispositivo conecta redes entre sí?", opts:["Hub","Switch","Router","Repetidor"], ans:2},
  {q:"¿Qué cable es típico de una red LAN?", opts:["HDMI","UTP","USB","Coaxial"], ans:1},
  {q:"¿Cuál almacena datos permanentemente?", opts:["RAM","CPU","HDD/SSD","Fuente"], ans:2},
  {q:"¿Quién suministra energía al PC?", opts:["GPU","Fuente de poder","Router","RAM"], ans:1},
  {q:"Dispositivo que conecta varios equipos en una LAN", opts:["Switch","Modem","CPU","UTP"], ans:0},
  {q:"Componente que procesa gráficos", opts:["GPU","Router","Fuente","RAM"], ans:0},
  {q:"¿Qué protocolo asigna IP automáticamente?", opts:["DNS","DHCP","HTTP","FTP"], ans:1},
  {q:"¿Qué dispositivo convierte señales digitales en analógicas?", opts:["Switch","Modem","Router","Repetidor"], ans:1},
  {q:"¿En qué unidad se mide la frecuencia de un procesador?", opts:["GHz","GB","Mbps","RPM"], ans:0}
];

// --- Contenido Modal para Información Detallada ---
const contenidoDetallado = {
  virtualizacion: {
    titulo: 'Virtualización (VMs)', 
    descripcion: 'La **virtualización** permite ejecutar múltiples sistemas operativos aislados (Máquinas Virtuales) sobre un único hardware físico (host). Esto optimiza recursos, facilita pruebas de software y crea entornos de desarrollo seguros. Los hipervisores como VMware, Hyper-V y VirtualBox son herramientas clave.',
    enlaces: [{titulo: 'Guía de VMware', url: '#'}, {titulo: 'Conceptos de Hyper-V', url: '#'}]
  },
  cloud: {
    titulo: 'Computación en la Nube',
    descripcion: 'La **Computación en la Nube** (Cloud Computing) es la entrega de servicios de computación a través de Internet, incluyendo servidores, almacenamiento, bases de datos, redes, software y análisis. Los modelos principales son IaaS, PaaS y SaaS. Reduce los costos de infraestructura local.',
    enlaces: [{titulo: 'Introducción a AWS', url: '#'}, {titulo: 'Modelos de la Nube', url: '#'}]
  },
  ipv6: {
    titulo: 'Fundamentos de IPv6',
    descripcion: '**IPv6** es la versión más reciente del Protocolo de Internet, diseñado para reemplazar a IPv4, principalmente porque este último agotó su espacio de direcciones. IPv6 utiliza direcciones de 128 bits, permitiendo una cantidad prácticamente ilimitada de dispositivos conectados directamente a Internet.',
    enlaces: [{titulo: 'Estructura de IPv6', url: '#'}, {titulo: 'Ventajas sobre IPv4', url: '#'}]
  },
  iot: {
    titulo: 'Internet de las Cosas (IoT)',
    descripcion: 'El **Internet de las Cosas** describe la red de objetos físicos equipados con sensores, software y otras tecnologías para conectarse e intercambiar datos con otros dispositivos y sistemas a través de Internet. Ejemplos incluyen termostatos inteligentes y dispositivos portátiles (wearables).',
    enlaces: [{titulo: 'Protocolos comunes de IoT', url: '#'}, {titulo: 'Seguridad en IoT', url: '#'}]
  }
};

const contenidoModal = {
  cpu: {t:'CPU — Unidad Central de Procesamiento', txt:'La **CPU** es el cerebro del computador. Ejecuta las instrucciones de los programas y coordina todas las operaciones. Su rendimiento se mide por la **frecuencia** (GHz), el número de **núcleos** y la **memoria caché.'},
  ram: {t:'Memoria RAM — Almacenamiento Volátil', txt:'La **RAM** (Random Access Memory) es la memoria de trabajo del sistema. Almacena temporalmente los datos y programas que se están ejecutando activamente. Es una memoria **volátil**, lo que significa que su contenido se borra al apagar el PC.'},
  almacenamiento: {t:'Almacenamiento — Persistencia de Datos', txt:'El almacenamiento se refiere a donde los datos se guardan de forma **permanente**. Incluye **HDD**, **SSD** y **NVMe**. La elección afecta directamente los tiempos de arranque y carga.'},
  gpu: {t:'GPU — Unidad de Procesamiento Gráfico', txt:'La **GPU** es esencial para renderizar imágenes, videos y animaciones 3D. Originalmente diseñada para gráficos, hoy también se usa en **cálculo paralelo** (GPGPU) para IA y minería.'},
  placa: {t:'Placa Madre (Motherboard) — El Centro de Conexión', txt:'La **Placa Madre** es la tarjeta de circuito impreso principal que conecta todos los componentes críticos del sistema: la CPU, la RAM, las tarjetas de expansión y los dispositivos de almacenamiento. Contiene el chipset que administra el flujo de datos.'},
  fuente: {t:'Fuente de Poder (PSU) — Conversión de Energía', txt:'La **Fuente de Poder** convierte la corriente alterna (AC) del enchufe de pared en corriente continua (DC) de bajo voltaje, la cual es requerida por los componentes internos de la computadora. Su eficiencia se mide por certificaciones como 80 Plus.'},
  redes: {t:'Dispositivos de Red (Switch, Router, Hub)', txt:'Los dispositivos de red gestionan y dirigen el tráfico de datos. Un **Switch** conecta dispositivos dentro de una LAN, un **Router** conecta redes diferentes, y un **Hub** es un repetidor simple y obsoleto.'},
  topologias: {t:'Topologías de Red (Bus, Estrella, Anillo)', txt:'La topología describe la disposición física o lógica de los dispositivos en una red. Las topologías comunes incluyen **Estrella**, **Anillo** y **Malla**.'},
  protocolos: {t:'Protocolos de Red (TCP/IP, HTTP, DNS)', txt:'Un protocolo es un conjunto de reglas que gobierna la comunicación de datos. **TCP/IP** es el protocolo fundamental de Internet. **HTTP** se usa para transferir páginas web, y **DNS** traduce nombres de dominio a direcciones IP.'},
  seguridad: {t:'Seguridad Informática (Firewall, Cifrado)', txt:'La seguridad informática se enfoca en proteger sistemas y datos. Un **Firewall** filtra el tráfico de red. El **Cifrado** codifica datos para proteger su confidencialidad.'},
  perifericos: {t:'Periféricos e I/O (Input/Output)', txt:'Los periféricos son dispositivos auxiliares que permiten la entrada (**Input**) y salida (**Output**) de información al computador. Incluye teclado, monitor, impresora, etc.'}
};

// --- Variables de Estado ---
let preguntasSeleccionadas = [];
let indicePreguntaActual = 0;
let nombreEstudiante = "";
let aciertos = 0;

// --- DOM elements ---
const modal = document.getElementById('modal');
const modalTitulo = document.getElementById('modalTitulo');
const modalTexto = document.getElementById('modalTexto');
const areaPreguntas = document.getElementById('areaPreguntas');
const inicioDiv = document.getElementById('inicio');
const resultadoDiv = document.getElementById('resultado');
const modalPresentacion = document.getElementById('modalPresentacion');
const cerrarPresentacion = document.getElementById('cerrarPresentacion');

// --- CUESTIONARIO ---
function iniciarCuestionario(modoPreview = false){
    nombreEstudiante = document.getElementById('nombre').value.trim();
    if(!modoPreview && nombreEstudiante.length < 3){
        alert("Por favor, ingresa tu nombre para iniciar el cuestionario.");
        return;
    }

    preguntasSeleccionadas = modoPreview ? [bancoPreguntas[0], bancoPreguntas[1]] : shuffleArray([...bancoPreguntas]).slice(0,10);
    indicePreguntaActual = 0;
    aciertos = 0;
    inicioDiv.style.display = 'none';
    resultadoDiv.style.display = 'none';
    areaPreguntas.style.display = 'block';
    mostrarPregunta();
}

function mostrarPregunta(){
    if(indicePreguntaActual >= preguntasSeleccionadas.length){
        finalizarCuestionario();
        return;
    }
    const p = preguntasSeleccionadas[indicePreguntaActual];
    let html = `
        <div class="pregunta">
            <h3>Pregunta ${indicePreguntaActual+1} de ${preguntasSeleccionadas.length}:</h3>
            <p style="font-size:1.1rem;font-weight:600;">${p.q}</p>
            <div id="opciones-${indicePreguntaActual}" style="padding:10px;border:1px solid #ddd;border-radius:8px;">
                ${p.opts.map((opt,i)=>`
                    <div class="opcion" style="margin:8px 0;background:#fff;padding:6px 10px;border-radius:4px;border:1px solid #eee;">
                        <input type="radio" name="p${indicePreguntaActual}" id="op${indicePreguntaActual}-${i}" value="${i}">
                        <label for="op${indicePreguntaActual}-${i}" style="color:#333;font-weight:500;">${opt}</label>
                    </div>`).join('')}
            </div>
            <div style="margin-top:15px;">
                <button class="boton primary" onclick="responderPregunta(${indicePreguntaActual},${p.ans})">Siguiente</button>
            </div>
        </div>
    `;
    areaPreguntas.innerHTML = html;
}

function responderPregunta(index,respuestaCorrecta){
    const radios = document.getElementsByName(`p${index}`);
    let respuestaSeleccionada = -1;
    for(let i=0;i<radios.length;i++){
        if(radios[i].checked){respuestaSeleccionada=parseInt(radios[i].value);break;}
    }
    if(respuestaSeleccionada===-1){alert("Por favor, selecciona una opción antes de continuar.");return;}
    preguntasSeleccionadas[index].respuestaUsuario = respuestaSeleccionada;
    if(respuestaSeleccionada === respuestaCorrecta){aciertos++;}
    indicePreguntaActual++;
    mostrarPregunta();
}

function finalizarCuestionario(){
    areaPreguntas.style.display='none';
    resultadoDiv.style.display='block';
    const porcentaje = (aciertos/preguntasSeleccionadas.length)*100;
    const nombre = nombreEstudiante.length>0 ? nombreEstudiante:"Estudiante Anónimo";

    let detalleHTML = preguntasSeleccionadas.map((p,i)=>{
        const esCorrecta = p.respuestaUsuario === p.ans;
        const icono = esCorrecta ? '✅' : '❌';
        const respuestaDada = p.opts[p.respuestaUsuario];
        const respuestaCorrectaTexto = p.opts[p.ans];
        return `
            <p><strong>${i+1}. ${p.q}</strong> ${icono}</p>
            <div class="detalle" style="margin-left:15px;font-size:0.9em;margin-bottom:10px;">
                <p style="color:${esCorrecta?'green':'red'}">Tu respuesta: ${respuestaDada}</p>
                ${!esCorrecta?`<p style="color:green">Respuesta correcta: ${respuestaCorrectaTexto}</p>`:''}
            </div>
        `;
    }).join('');

    resultadoDiv.innerHTML = `
        <div class="resultadoCard">
            <h3>Resultados del Cuestionario</h3>
            <p><strong>Estudiante:</strong> ${nombre}</p>
            <p><strong>Puntuación Final:</strong> ${aciertos} / ${preguntasSeleccionadas.length}</p>
            <p><strong>Porcentaje:</strong> ${porcentaje.toFixed(1)}%</p>
            <hr>
            <h4>Detalle de Respuestas:</h4>
            ${detalleHTML}
            <button class="boton primary" style="margin-top:15px;" onclick="resetCuestionario()">Volver a Iniciar</button>
        </div>
    `;
}

function resetCuestionario(){
    inicioDiv.style.display='block';
    resultadoDiv.style.display='none';
    document.getElementById('nombre').value="";
}

// Fisher-Yates shuffle
function shuffleArray(array){
    for(let i=array.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i+1));
        [array[i],array[j]]=[array[j],array[i]];
    }
    return array;
}

document.getElementById('btnStart').addEventListener('click',()=>iniciarCuestionario(false));
document.getElementById('btnPreview').addEventListener('click',()=>iniciarCuestionario(true));

// --- MODAL CONTENIDO ---
function openModal(key){
    const data = contenidoModal[key];
    modalTitulo.innerHTML=data.t;
    modalTexto.innerHTML=data.txt;
    modal.style.display='flex';
    document.body.style.overflow='hidden';
}
function closeModal(){ modal.style.display='none'; document.body.style.overflow='auto'; }
window.onclick=function(event){if(event.target==modal)closeModal();}
document.querySelectorAll('.apartado').forEach(apartado=>{
    apartado.addEventListener('click',function(){ openModal(this.getAttribute('data-key')); });
});
document.querySelectorAll('.recurso-item').forEach(item=>{
    item.addEventListener('click',function(e){
        e.preventDefault();
        mostrarDetalleRecurso(this.getAttribute('data-topic'));
        document.querySelectorAll('.recurso-item').forEach(i=>i.classList.remove('active'));
        this.classList.add('active');
    });
});
function mostrarDetalleRecurso(topic){
    const data = contenidoDetallado[topic];
    const detalleDiv = document.getElementById('detalle-recurso');
    let html=`
        <h3>${data.titulo}</h3>
        <p>${data.descripcion}</p>
        <h4>Enlaces de Interés:</h4>
        <ul>
            ${data.enlaces.map(link=>`<li><a href="${link.url}" target="_blank">${link.titulo} ↗</a></li>`).join('')}
        </ul>
    `;
    detalleDiv.innerHTML=html;
}
document.addEventListener('DOMContentLoaded',()=>{
    mostrarDetalleRecurso('virtualizacion');
    document.querySelector('.recurso-item').classList.add('active');
});

// --- JUEGOS ---
function checkGame(gameNum,answer=null){
    if(gameNum===1){
        const input=document.getElementById('juego1-input').value.toUpperCase().trim();
        const resultado=document.getElementById('juego1-resultado');
        const palabraCorrecta="CPU";
        if(input===palabraCorrecta){resultado.innerHTML='<span style="color:green;">¡Correcto! El cerebro del computador es la CPU.</span>';}
        else{resultado.innerHTML='<span style="color:red;">Incorrecto. Intenta de nuevo. Pista: Es una sigla de tres letras.</span>';}
    } else if(gameNum===2){
        const list=document.getElementById('juego2-lista');
        const resultado=document.getElementById('juego2-resultado');
        const items=Array.from(list.children);
        const ordenActual=items.map(item=>item.getAttribute('data-id'));
        const ordenCorrecto=["ram","ssd","hdd"];
        let esCorrecto=true;
        for(let i=0;i<items.length;i++){if(ordenActual[i]!==ordenCorrecto[i]){esCorrecto=false;break;}}
        if(esCorrecto){resultado.innerHTML='<span style="color:green;">¡Orden correcto! (RAM -> SSD -> HDD).</span>';}
        else{resultado.innerHTML='<span style="color:red;">Orden incorrecto. Recuerda ordenar de más rápido a más lento.</span>';}
    } else if(gameNum===3){
        const resultado=document.getElementById('juego3-resultado');
        const respuestaCorrecta='true';
        if(answer===respuestaCorrecta){resultado.innerHTML='<span style="color:green;">¡Correcto! Un firewall protege filtrando el tráfico.</span>';}
        else{resultado.innerHTML='<span style="color:red;">Incorrecto. Un firewall sí protege.</span>';}
    }
}
document.addEventListener('DOMContentLoaded',()=>{
    const sortableList=document.getElementById('juego2-lista');
    if(sortableList && typeof Sortable!=='undefined'){new Sortable(sortableList,{animation:150,ghostClass:'sortable-ghost',handle:'li'});}
});

// --- CHATBOT ---
const botonChat=document.getElementById('botonChat');
const chatVentana=document.getElementById('chatVentana');
const chatInput=document.getElementById('chat-input');
const chatSend=document.getElementById('chat-send');
const chatBody=document.getElementById('chat-body');

botonChat.addEventListener('click',()=>{
    chatVentana.style.display = chatVentana.style.display==='flex' ? 'none':'flex';
    if(chatVentana.style.display==='flex' && chatBody.children.length===0){
        addMessage("Hola! Soy el asistente técnico. Pregúntame sobre hardware o redes (CPU, RAM, Router, Firewall, etc.)",'bot');
    }
});
chatSend.addEventListener('click',sendMessage);
chatInput.addEventListener('keypress',(e)=>{if(e.key==='Enter')sendMessage();});
function sendMessage(){
    const message=chatInput.value.trim();
    if(message==="")return;
    addMessage(message,'user'); chatInput.value="";
    setTimeout(()=>{respondToUser(message);},1000);
}
function addMessage(text,sender){
    const msgDiv=document.createElement('div');
    msgDiv.classList.add('chat-bubble',sender);
    msgDiv.textContent=text;
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop=chatBody.scrollHeight;
}
function respondToUser(userMessage){
    const lowerCaseMsg=userMessage.toLowerCase();
    let response="Lo siento, no tengo información específica sobre ese término.";
    if(lowerCaseMsg.includes("cpu")||lowerCaseMsg.includes("procesador")){response="La CPU es el cerebro del PC. Ejecuta las instrucciones y coordina todas las operaciones. Su velocidad se mide en GHz.";}
    else if(lowerCaseMsg.includes("ram")||lowerCaseMsg.includes("memoria")){response="La RAM es la memoria de trabajo temporal. Almacena los datos de los programas que estás usando actualmente. Es volátil, se borra al apagar.";}
    else if(lowerCaseMsg.includes("gpu")){response="La GPU procesa gráficos, videos y cálculos paralelos. Es vital para juegos y renderizado.";}
    else if(lowerCaseMsg.includes("router")){response="El router conecta diferentes redes y direcciona paquetes de datos a sus destinos.";}
    else if(lowerCaseMsg.includes("firewall")){response="Un firewall protege tu red filtrando el tráfico entrante y saliente.";}
    addMessage(response,'bot');
}

// --- MODAL PRESENTACIÓN INICIAL ---
window.addEventListener('load',()=>{ modalPresentacion.style.display='flex'; });
cerrarPresentacion.addEventListener('click',()=>{ modalPresentacion.style.display='none'; });
window.addEventListener('click',(e)=>{ if(e.target===modalPresentacion){ modalPresentacion.style.display='none'; }});
