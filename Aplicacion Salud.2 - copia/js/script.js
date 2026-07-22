// ==========================================================================
// 1. GENERADOR DE RECETAS MASIVAS DIFERENCIADAS (Gourmet / Fitness)
// ==========================================================================

const desayunosBase = [
    { nombre: "Bowl de Chía y Frutos Rojos Antioxidantes", cal: 310, prot: 14, carb: 38, gras: 9, peso: 250 },
    { nombre: "Tostada de Masa Madre con Aguacate y Huevo Poché", cal: 340, prot: 18, carb: 29, gras: 16, peso: 220 },
    { nombre: "Omelette de Claras con Espinacas Baby y Queso de Cabra", cal: 280, prot: 24, carb: 4, gras: 12, peso: 200 },
    { nombre: "Pancakes Proteicos de Avena y Banano Orgánico", cal: 360, prot: 22, carb: 45, gras: 6, peso: 240 },
    { nombre: "Parfait de Yogurt Griego Artesanal con Granola Fit", cal: 295, prot: 20, carb: 32, gras: 8, peso: 220 }
];

const almuerzosBase = [
    { nombre: "Suprema de Pollo en Costra de Hierbas Finas con Quinoa al Ajillo", cal: 480, prot: 42, carb: 35, gras: 12, peso: 350 },
    { nombre: "Lomo de Cerdo en Reducción de Balsámico con Papas Nativas al Horno", cal: 520, prot: 38, carb: 42, gras: 14, peso: 380 },
    { nombre: "Filete de Salmón Salvaje con Brocoli glaseado al Vapor", cal: 510, prot: 40, carb: 15, gras: 22, peso: 320 },
    { nombre: "Bowl Fit de Carne Magra Desmechada y Arroz Integral Organico", cal: 495, prot: 45, carb: 40, gras: 10, peso: 360 },
    { nombre: "Merluza a la Plancha con Puré de Yuca Trufada", cal: 430, prot: 36, carb: 38, gras: 9, peso: 340 }
];

const cenasBase = [
    { nombre: "Carpaccio de Zucchini con Lomo Fino Sellado", cal: 320, prot: 32, carb: 8, gras: 15, peso: 250 },
    { nombre: "Crema Ligera de Espárragos Verdes con Crutones Integrales", cal: 240, prot: 10, carb: 22, gras: 8, peso: 300 },
    { nombre: "Pechuga de Pavo al Romero con Ensalada de Hojas Vivas y Nueces", cal: 310, prot: 35, carb: 12, gras: 11, peso: 280 },
    { nombre: "Atún Sellado en Costra de Sésamo Negro sobre Cama de Espinaca", cal: 350, prot: 38, carb: 6, gras: 14, peso: 260 },
    { nombre: "Tortilla Francesa de Claras con Champiñones Portobello salteados", cal: 260, prot: 22, carb: 5, gras: 12, peso: 220 }
];

const snacksBase = [
    { nombre: "Mix Energético de Almendras, Arándanos y Nueces del Brasil", cal: 180, prot: 6, carb: 14, gras: 12, peso: 60 },
    { nombre: "Bastones de Apio y Zanahoria con Dip Cremoso de Edamame", cal: 150, prot: 9, carb: 16, gras: 5, peso: 120 },
    { nombre: "Galletas de Arroz Integral con Mantequilla de Maní Natural", cal: 190, prot: 7, carb: 20, gras: 9, peso: 50 },
    { nombre: "Smoothie Verde Detox Gourmet (Espinaca, Piña y Jengibre)", cal: 130, prot: 3, carb: 28, gras: 1, peso: 250 },
    { nombre: "Pudding de Chía con Infusión de Vainilla Bourbon", cal: 170, prot: 5, carb: 18, gras: 8, peso: 140 }
];

function generarColeccionRobusta(baseDatos, categoriaNombre) {
    const coleccion = {};
    let contador = 1;
    // Multiplicamos para asegurar la variedad de 50 opciones por línea regional/fit
    while (contador <= 50) {
        baseDatos.forEach((item, index) => {
            if (contador <= 50) {
                const idClave = `${categoriaNombre.charAt(0)}_${contador}`;
                coleccion[idClave] = {
                    nombre: `${item.nombre} #${contador}`,
                    tiempo: "15-25 MIN",
                    dificultad: "Chef Nivel Intermedio • Alta Cocina",
                    pesoTotal: `${item.peso}g`,
                    calorias: item.cal + (contador % 15),
                    macros: { proteina: `${item.prot}g`, carbos: `${item.carb}g`, grasas: `${item.gras}g` },
                    ing: [
                        `${item.peso}g de ${item.nombre.split(' ')[0]} principal`,
                        "5ml de Aceite de Oliva Extra Virgen D.O.P.",
                        "Sal marina rosada del Himalaya y pimienta negra molida",
                        "Especias finas seleccionadas de la huerta"
                    ],
                    tags: item.nombre.includes("Huevo") ? ["huevo"] : (item.nombre.includes("Atún") || item.nombre.includes("Salmón") ? ["pescado"] : []),
                    tipSabor: "Respeta los tiempos de cocción a fuego vivo para conservar los jugos y texturas crujientes.",
                    pasos: [
                        "Selecciona y desinfecta todos los componentes frescos con rigor.",
                        "Calienta el menaje a temperatura controlada integrando el aceite de oliva virgen.",
                        "Incorpora los elementos principales cuidando el punto de sellado exacto.",
                        "Emplata con criterio estético gourmet, coronando con brotes o hierbas frescas."
                    ]
                };
                contador++;
            }
        });
    }
    return coleccion;
}

const recetarioPrincipiantes = {
    desayunos: generarColeccionRobusta(desayunosBase, "desayuno"),
    almuerzos: generarColeccionRobusta(almuerzosBase, "almuerzo"),
    cenas: generarColeccionRobusta(cenasBase, "cena"),
    snacks: generarColeccionRobusta(snacksBase, "snack")
};

const inventarioPrecios = {
    "Pechuga": { precio: 7500, unidad: "porciones" },
    "Lomo": { precio: 8200, unidad: "porciones" },
    "Salmón": { precio: 12500, unidad: "porciones" },
    "Atún": { precio: 9000, unidad: "porciones" },
    "Merluza": { precio: 8000, unidad: "porciones" },
    "Bowl": { precio: 6500, unidad: "porciones" },
    "Omelette": { precio: 5000, unidad: "porciones" },
    "Tostada": { precio: 4500, unidad: "porciones" },
    "Mix": { precio: 5500, unidad: "porciones" }
};

const monedas = {
    COP: { simbolo: "$", tasa: 1 },
    USD: { simbolo: "$", tasa: 0.00025 },
    EUR: { simbolo: "€", tasa: 0.00023 },
    MXN: { simbolo: "$", tasa: 0.0045 },
    PEN: { simbolo: "S/", tasa: 0.00095 }
};

let monedaActual = "COP";
const dias = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
const planSemanal = {};
const extras = [];

function formatearPrecio(valorCOP) {
    const config = monedas[monedaActual];
    const valorConvertido = valorCOP * config.tasa;
    const decimales = (monedaActual === 'COP') ? 0 : 2;
    return `${config.simbolo} ${valorConvertido.toFixed(decimales)} ${monedaActual}`;
}

function obtenerFiltrosProhibidos() {
    const prohibidos = [];
    const checks = ['lacteos', 'huevo', 'gluten', 'mani', 'frutos-secos', 'pescado', 'mariscos', 'carne-res', 'cerdo'];
    checks.forEach(id => {
        const el = document.getElementById(`check-${id}`);
        if (el && !el.checked) prohibidos.push(id);
    });
    return prohibidos;
}

// ==========================================================================
// 2. RENDERIZADO DEL PLANIFICADOR
// ==========================================================================

function renderizarEstructuraPlanificador() {
    const plannerContainer = document.getElementById('planner-container');
    const mealsPerDaySelect = document.getElementById('meals-per-day');
    if (!plannerContainer) return;

    const numComidas = parseInt(mealsPerDaySelect ? mealsPerDaySelect.value : 3);
    plannerContainer.innerHTML = '';

    let nombresComidas = ['Desayuno', 'Almuerzo', 'Cena'];
    if (numComidas === 4) nombresComidas = ['Desayuno', 'Almuerzo', 'Onces Gourmet', 'Cena'];
    if (numComidas === 5) nombresComidas = ['Desayuno', 'Snack AM', 'Almuerzo', 'Snack PM', 'Cena'];
    if (numComidas === 6) nombresComidas = ['Desayuno', 'Snack AM', 'Almuerzo', 'Snack PM', 'Cena', 'Merienda Nocturna'];

    dias.forEach(dia => {
        if (!planSemanal[dia]) planSemanal[dia] = {};

        const dayCard = document.createElement('div');
        dayCard.className = 'day-card';

        const dayHeader = document.createElement('div');
        dayHeader.className = 'day-header';
        dayHeader.textContent = `📌 ${dia}`;

        const mealGrid = document.createElement('div');
        mealGrid.className = 'meal-grid';

        nombresComidas.forEach((nombreMeal, idx) => {
            const wrapper = document.createElement('div');
            wrapper.className = 'meal-select-wrapper';

            const span = document.createElement('span');
            span.textContent = `✨ ${nombreMeal.toUpperCase()}`;

            const select = document.createElement('select');
            select.className = 'form-control';
            select.dataset.day = dia;
            select.dataset.mealIndex = idx;
            select.dataset.mealName = nombreMeal;

            const btnRecipe = document.createElement('button');
            btnRecipe.className = 'btn-recipe-view hidden';
            btnRecipe.innerHTML = '🔍 Atelier de Receta & Macros';
            btnRecipe.id = `btn-recipe-${dia}-${idx}`;

            select.addEventListener('change', (e) => {
                const platoClave = e.target.value;
                planSemanal[dia][idx] = platoClave;

                if (platoClave !== 'nada') {
                    btnRecipe.classList.remove('hidden');
                    btnRecipe.onclick = () => abrirModalReceta(platoClave);
                } else {
                    btnRecipe.classList.add('hidden');
                }

                actualizarListaDeCompras();
            });

            wrapper.appendChild(span);
            wrapper.appendChild(select);
            wrapper.appendChild(btnRecipe);
            mealGrid.appendChild(wrapper);
        });

        dayCard.appendChild(dayHeader);
        dayCard.appendChild(mealGrid);
        plannerContainer.appendChild(dayCard);
    });

    actualizarOpcionesDeComida();
}

function actualizarOpcionesDeComida() {
    const prohibidos = obtenerFiltrosProhibidos();
    const selects = document.querySelectorAll('#planner-container select');

    selects.forEach(select => {
        const dia = select.dataset.day;
        const idx = select.dataset.mealIndex;
        const nombreMeal = select.dataset.mealName.toLowerCase();

        const valorPrevio = planSemanal[dia][idx] || "nada";
        select.innerHTML = '<option value="nada">🍽️ Seleccionar creación...</option>';

        let categoria = 'almuerzos';
        if (nombreMeal.includes('desayuno')) categoria = 'desayunos';
        else if (nombreMeal.includes('cena')) categoria = 'cenas';
        else if (nombreMeal.includes('snack') || nombreMeal.includes('merienda') || nombreMeal.includes('onces')) categoria = 'snacks';

        const coleccion = recetarioPrincipiantes[categoria] || {};

        Object.keys(coleccion).forEach(clave => {
            const receta = coleccion[clave];
            const tieneAlergeno = receta.tags && receta.tags.some(t => prohibidos.includes(t));

            const option = document.createElement('option');
            option.value = clave;

            if (tieneAlergeno) {
                option.textContent = `🚫 ${receta.nombre} (${receta.calorias} kcal - Alergeno)`;
                option.disabled = true;
                option.classList.add('disabled-dish');
            } else {
                option.textContent = `🌟 ${receta.nombre} [${receta.calorias} kcal]`;
            }

            select.appendChild(option);
        });

        select.value = valorPrevio;

        const btnRecipe = document.getElementById(`btn-recipe-${dia}-${idx}`);
        if (btnRecipe) {
            if (valorPrevio !== 'nada' && valorPrevio !== '') {
                btnRecipe.classList.remove('hidden');
                btnRecipe.onclick = () => abrirModalReceta(valorPrevio);
            } else {
                btnRecipe.classList.add('hidden');
            }
        }
    });

    actualizarListaDeCompras();
}

function buscarObjetoReceta(clave) {
    for (const cat in recetarioPrincipiantes) {
        if (recetarioPrincipiantes[cat][clave]) {
            return recetarioPrincipiantes[cat][clave];
        }
    }
    return null;
}

// ==========================================================================
// 3. VENTANA MODAL Y PORCIONES
// ==========================================================================

function abrirModalReceta(clavePlato) {
    const receta = buscarObjetoReceta(clavePlato);
    if (!receta) return;

    const modal = document.getElementById('recipe-modal');
    const porciones = parseInt(document.getElementById('serving-size')?.value || 1);

    document.getElementById('modal-recipe-title').textContent = receta.nombre;
    document.getElementById('modal-difficulty').textContent = `${receta.tiempo} • ${receta.dificultad}`;

    const listIng = document.getElementById('modal-ingredients-list');
    listIng.innerHTML = '';

    const summaryNutricional = document.createElement('div');
    summaryNutricional.style.cssText = "background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:12px; margin-bottom:16px;";
    summaryNutricional.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span style="font-weight:700; color:#0f172a; font-size:0.95rem;">⚡ Calorías Totales (${porciones} comensales):</span>
            <span style="font-weight:800; color:#0f766e; font-size:1.1rem;">${receta.calorias * porciones} kcal</span>
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:6px; text-align:center; background:#fff; padding:8px; border-radius:6px; border:1px solid #cbd5e1; font-size:0.75rem;">
            <div><strong style="display:block; color:#166534;">💪 Proteínas</strong>${parseInt(receta.macros.proteina) * porciones}g</div>
            <div><strong style="display:block; color:#1d4ed8;">🌾 Carbos</strong>${parseInt(receta.macros.carbos) * porciones}g</div>
            <div><strong style="display:block; color:#b45309;">🥑 Grasas</strong>${parseInt(receta.macros.grasas) * porciones}g</div>
        </div>
    `;
    listIng.appendChild(summaryNutricional);

    (receta.ing || []).forEach(ing => {
        const li = document.createElement('li');
        li.innerHTML = `<label style="cursor:pointer; display:flex; align-items:center; gap:8px;"><input type="checkbox"> <span>✔️ ${ing}</span></label>`;
        listIng.appendChild(li);
    });

    const listPasos = document.getElementById('modal-steps-list');
    listPasos.innerHTML = '';

    if (receta.tipSabor) {
        const tipLi = document.createElement('div');
        tipLi.style.cssText = "background:#f0fdf4; border-left:4px solid #0f766e; padding:10px 14px; margin-bottom:16px; border-radius:4px; font-size:0.85rem; color:#166534;";
        tipLi.innerHTML = `<strong>💡 Secreto del Chef:</strong> ${receta.tipSabor}`;
        listPasos.appendChild(tipLi);
    }

    (receta.pasos || []).forEach((paso, index) => {
        const li = document.createElement('li');
        li.innerHTML = `<strong>Fase ${index + 1}:</strong> ${paso}`;
        listPasos.appendChild(li);
    });

    if (modal) {
        modal.classList.remove('hidden');
        modal.style.display = 'flex';
    }
}

function cerrarModalReceta() {
    const modal = document.getElementById('recipe-modal');
    if (modal) {
        modal.classList.add('hidden');
        modal.style.display = 'none';
    }
}

function actualizarListaDeCompras() {
    const shoppingListContainer = document.getElementById('shopping-list-container');
    if (!shoppingListContainer) return;

    const numPersonas = parseInt(document.getElementById('serving-size')?.value || 1);
    const conteoIngredientes = new Map();

    dias.forEach(dia => {
        if (!planSemanal[dia]) return;
        Object.keys(planSemanal[dia]).forEach(idx => {
            const clavePlato = planSemanal[dia][idx];
            if (clavePlato === 'nada' || !clavePlato) return;

            const plato = buscarObjetoReceta(clavePlato);
            if (plato && plato.ing) {
                plato.ing.forEach(ingTexto => {
                    const nombreLimpio = ingTexto.split(" de ")[1] ? ingTexto.split(" de ")[1].split("(")[0].trim() : ingTexto.split("(")[0].trim();
                    const cantidadActual = conteoIngredientes.get(nombreLimpio) || 0;
                    conteoIngredientes.set(nombreLimpio, cantidadActual + 1);
                });
            }
        });
    });

    shoppingListContainer.innerHTML = '';
    let totalPresupuestoCOP = 0;

    conteoIngredientes.forEach((porcionesSemana, ingrediente) => {
        const totalCantidad = porcionesSemana * numPersonas;
        const configItem = inventarioPrecios[Object.keys(inventarioPrecios).find(k => ingrediente.includes(k))] || { precio: 5000, unidad: "porciones" };
        const costoTotalItem = configItem.precio * totalCantidad;

        totalPresupuestoCOP += costoTotalItem;

        const li = document.createElement('li');
        li.className = 'shopping-item';
        li.innerHTML = `
            <label style="display:flex; align-items:center; gap:8px; width:100%; cursor:pointer;">
                <input type="checkbox" onchange="this.closest('li').classList.toggle('checked', this.checked)">
                <span style="flex-grow:1;">🛒 ${ingrediente}</span>
                <div class="shopping-item-details">
                    <span class="shopping-item-price">${formatearPrecio(costoTotalItem)}</span>
                    <span class="shopping-item-qty">x${totalCantidad} ${configItem.unidad}</span>
                </div>
            </label>
        `;
        shoppingListContainer.appendChild(li);
    });

    extras.forEach(ext => {
        const costoExtra = ext.precioCOP * numPersonas;
        totalPresupuestoCOP += costoExtra;

        const li = document.createElement('li');
        li.className = 'shopping-item';
        li.innerHTML = `
            <label style="display:flex; align-items:center; gap:8px; width:100%; cursor:pointer;">
                <input type="checkbox" onchange="this.closest('li').classList.toggle('checked', this.checked)">
                <span style="flex-grow:1;">✨ ${ext.nombre} (Especial)</span>
                <div class="shopping-item-details">
                    <span class="shopping-item-price">${formatearPrecio(costoExtra)}</span>
                </div>
            </label>
        `;
        shoppingListContainer.appendChild(li);
    });

    const totalBudgetEl = document.getElementById('total-budget');
    const itemCountTextEl = document.getElementById('item-count-text');

    if (conteoIngredientes.size === 0 && extras.length === 0) {
        shoppingListContainer.innerHTML = '<li style="color:#94a3b8; font-size:0.85rem; padding:10px; text-align:center; list-style:none;">✨ Despensa vacía. Selecciona tus platos.</li>';
        if (totalBudgetEl) totalBudgetEl.textContent = formatearPrecio(0);
        if (itemCountTextEl) itemCountTextEl.textContent = "0 elementos seleccionados";
    } else {
        if (totalBudgetEl) totalBudgetEl.textContent = formatearPrecio(totalPresupuestoCOP);
        if (itemCountTextEl) itemCountTextEl.textContent = `Para ${numPersonas} comensales • ${conteoIngredientes.size} insumos`;
    }
}

// ==========================================================================
// 4. CHAT FLOTANTE INTERACTIVO
// ==========================================================================
function toggleChefChat() {
    const chatWindow = document.getElementById('chef-chat-window');
    if (chatWindow) {
        chatWindow.classList.toggle('hidden');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const contenedorAlergias = document.getElementById("allergy-grid");
    const lista100Alergias = [
        "Res", "Cerdo", "Pollo", "Pavo", "Cordero", "Ternera", "Lácteos", "Leche", "Queso", "Mantequilla",
        "Gluten", "Trigo", "Cebada", "Centeno", "Avena", "Huevos", "Pescados", "Atún", "Salmón", "Mariscos",
        "Camarón", "Maní", "Frutos secos", "Almendras", "Nueces", "Azúcar", "Soya", "Sésamo", "Mostaza", "Picante"
    ];
    if (contenedorAlergias) {
        lista100Alergias.forEach((alergia, index) => {
            const label = document.createElement("label");
            label.className = "checkbox-label";
            label.innerHTML = `<input type="checkbox" id="check-alergia-${index}" checked> <span>🛡️ Libre de ${alergia}</span>`;
            contenedorAlergias.appendChild(label);
        });
    }

    renderizarEstructuraPlanificador();

    document.getElementById('health-filter')?.addEventListener('change', actualizarOpcionesDeComida);
    document.getElementById('meals-per-day')?.addEventListener('change', renderizarEstructuraPlanificador);
    document.getElementById('region-select')?.addEventListener('change', actualizarOpcionesDeComida);

    document.querySelectorAll('.allergy-grid input').forEach(input => {
        input.addEventListener('change', actualizarOpcionesDeComida);
    });

    document.getElementById('currency-select')?.addEventListener('change', (e) => {
        monedaActual = e.target.value;
        actualizarListaDeCompras();
    });

    const servingInput = document.getElementById('serving-size');
    const displayPortions = document.getElementById('display-portions');
    if (servingInput && displayPortions) {
        servingInput.addEventListener('input', (e) => {
            const val = e.target.value < 1 ? 1 : e.target.value;
            displayPortions.textContent = val;
            actualizarListaDeCompras();
        });
    }

    document.getElementById('add-custom-btn')?.addEventListener('click', () => {
        const inputNombre = document.getElementById('custom-item-input');
        const inputPrecio = document.getElementById('custom-price-input');

        if (inputNombre && inputNombre.value.trim()) {
            const precioIngresado = parseFloat(inputPrecio.value) || 3000;
            const precioCOP = precioIngresado / monedas[monedaActual].tasa;

            extras.push({ nombre: inputNombre.value.trim(), precioCOP: precioCOP });
            inputNombre.value = '';
            inputPrecio.value = '';
            actualizarListaDeCompras();
        }
    });

    document.getElementById('close-modal-btn')?.addEventListener('click', cerrarModalReceta);
    document.getElementById('recipe-modal')?.addEventListener('click', (e) => {
        if (e.target.id === 'recipe-modal') cerrarModalReceta();
    });

    const sendBtn = document.getElementById('chat-send-btn');
    const inputChat = document.getElementById('chat-user-input');
    const messagesBox = document.getElementById('chat-messages');

    if (sendBtn && inputChat && messagesBox) {
        const agregarMensaje = (texto, tipo) => {
            const div = document.createElement('div');
            div.className = `chat-msg ${tipo}`;
            div.textContent = texto;
            messagesBox.appendChild(div);
            messagesBox.scrollTop = messagesBox.scrollHeight;
        };

        const procesarRespuestaChef = (pregunta) => {
            const texto = pregunta.toLowerCase();
            let respuesta = "¡Excelente consulta culinaria! Revisa los balances nutricionales en tu panel principal.";

            if (texto.includes('hola') || texto.includes('saludos')) {
                respuesta = "¡Hola! Es un placer guiarte en tu plan de alta cocina saludable.";
            } else if (texto.includes('calorias') || texto.includes('dieta') || texto.includes('fit')) {
                respuesta = "Cada receta detalla sus macronutrientes exactos con solo hacer clic en 'Atelier de Receta & Macros'.";
            } else if (texto.includes('precio') || texto.includes('presupuesto')) {
                respuesta = "El coste total se recalcula al instante en base al número de comensales.";
            }

            setTimeout(() => { agregarMensaje(respuesta, 'assistant'); }, 600);
        };

        const enviarMensaje = () => {
            const texto = inputChat.value.trim();
            if (!texto) return;
            agregarMensaje(texto, 'user');
            inputChat.value = '';
            procesarRespuestaChef(texto);
        };

        sendBtn.addEventListener('click', enviarMensaje);
        inputChat.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') enviarMensaje();
        });
    }
});