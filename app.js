const indigenousLanguages = [
  "Español",
  "Akateko",
  "Amuzgo",
  "Awakateko",
  "Ayapaneco",
  "Cora",
  "Cucapá",
  "Cuicateco",
  "Chatino",
  "Chichimeco jonaz",
  "Chinanteco",
  "Chocholteco",
  "Chontal de Oaxaca",
  "Chontal de Tabasco",
  "Chuj",
  "Ch'ol",
  "Guarijío",
  "Huasteco",
  "Huave",
  "Huichol",
  "Ixcateco",
  "Ixil",
  "Jakalteko",
  "Kaqchikel",
  "Kickapoo",
  "K'iche'",
  "Kiliwa",
  "Kumiai",
  "Ku'ahl",
  "Lacandón",
  "Mam",
  "Matlatzinca",
  "Maya yucateco",
  "Mayo",
  "Mazahua",
  "Mazateco",
  "Mixe",
  "Mixteco",
  "Mocho'",
  "Náhuatl",
  "Oluteco",
  "Otomí",
  "Paipai",
  "Pame",
  "Pápago",
  "Pima",
  "Popoloca",
  "Popoluca de la Sierra",
  "Q'anjob'al",
  "Q'eqchí'",
  "Sayulteco",
  "Seri",
  "Tarahumara",
  "Tarasco / Purépecha",
  "Teko",
  "Tepehua",
  "Tepehuano del norte",
  "Tepehuano del sur",
  "Texistepequeño",
  "Tlahuica",
  "Tlapaneco",
  "Tojolabal",
  "Totonaco",
  "Triqui",
  "Tseltal",
  "Tsotsil",
  "Yaqui",
  "Zapoteco",
  "Zoque"
];

const uiText = {
  es: {
    tagline: "Tejiendo futuro, cultivando historia.",
    welcomePrefix: "Bienvenido a",
    safeAccess: "Acceso seguro",
    loginTitle: "Entrar a mi cuenta",
    loginHelp: "Diseñado con botones grandes, textos claros y pasos sencillos.",
    roleLabel: "Tipo de usuario",
    beneficiary: "Agricultor",
    government: "Artesanos",
    technician: "Panel administrativo",
    profileShort: "Perfil",
    phoneLabel: "Teléfono o folio",
    passwordLabel: "Contraseña",
    loginButton: "Iniciar sesión",
    helpButton: "Necesito ayuda para entrar",
    languageLabel: "Idioma de la aplicación",
    languageShort: "Idioma",
    logout: "Salir"
  },
  simple: {
    tagline: "Kuxtal Maya acompaña tu trabajo del campo.",
    welcomePrefix: "Bienvenido a",
    safeAccess: "Entrada fácil",
    loginTitle: "Entrar",
    loginHelp: "Use botones grandes. Lea un paso a la vez.",
    roleLabel: "¿Quién usa la app?",
    beneficiary: "Agricultor",
    government: "Artesanos",
    technician: "Administración",
    profileShort: "Perfil",
    phoneLabel: "Teléfono o folio",
    passwordLabel: "Clave",
    loginButton: "Entrar ahora",
    helpButton: "Pedir ayuda",
    languageLabel: "Idioma",
    languageShort: "Idioma",
    logout: "Salir"
  }
};

const roleData = {
  beneficiary: {
    screenTitle: "Panel del agricultor",
    roleName: "Agricultor",
    heroTitle: "Tu producción agrícola, organizada en un solo lugar",
    heroText: "Consulta apoyos, registra tus cultivos y avances, y recibe avisos útiles para planear tu trabajo.",
    weatherIcon: "☀",
    weatherHeading: "Clima en tu parcela",
    weatherText: "Calor alto · lluvia baja",
    metrics: [
      ["Apoyo activo", "$4,800", "semilla y fertilizante"],
      ["Trámite", "82%", "avance verificado"],
      ["Visitas evitadas", "3", "sin ir a oficina"]
    ],
    listKicker: "Qué hacer hoy",
    listTitle: "Pendientes del agricultor",
    mapTitle: "Parcela registrada",
    marketKicker: "Historial de apoyos",
    actionKicker: "Acción rápida",
    actionTitle: "Actualizar avance",
    actionButton: "Guardar evidencia",
    rangeLabel: "Avance",
    tasks: [
      ["urgent", "1", "Confirmar entrega de semillas", "Sube una foto o marca que ya recibiste el apoyo.", "Confirmar"],
      ["warning", "2", "Registrar avance de siembra", "Indica cuánta superficie ya fue sembrada.", "Registrar"],
      ["normal", "3", "Solicitar asesoría", "Pide revisión si hay sequía, plaga o baja producción.", "Solicitar"]
    ],
    market: [
      ["Semillas", "Entregado", "folio KX-2048"],
      ["Fertilizante", "Pendiente", "programado viernes"],
      ["Asesoría", "Aprobada", "técnico asignado"]
    ],
    servicesKicker: "Herramientas para el agricultor",
    servicesTitle: "Menos filas, menos traslados, más claridad",
    services: [
      ["Sin vueltas", "Consulta trámites y apoyos desde la tablet."],
      ["Evidencia simple", "Fotos y ubicación evitan papeles repetidos."],
      ["Avisos útiles", "Alertas de sequía, plaga o entrega de apoyo."]
    ]
  },
  government: {
    screenTitle: "Panel de artesanos",
    roleName: "Artesanos de madera",
    heroTitle: "Del trabajo en madera a piezas listas para compartir",
    heroText: "Organiza tus artesanías, registra materiales de origen responsable, controla pedidos y muestra el valor de cada pieza.",
    weatherIcon: "✦",
    weatherHeading: "Taller y pedidos",
    weatherText: "Taller activo · pedidos al día",
    metrics: [
      ["Piezas registradas", "128", "en el catálogo del taller"],
      ["Pedidos activos", "24", "en producción o entrega"],
      ["Madera responsable", "92%", "material trazable"]
    ],
    listKicker: "Trabajo del taller",
    listTitle: "Pedidos y producción",
    mapTitle: "Origen de materiales",
    marketKicker: "Catálogo y ventas",
    actionKicker: "Acción del taller",
    actionTitle: "Actualizar producción",
    actionButton: "Guardar pieza",
    rangeLabel: "Producción",
    tasks: [
      ["urgent", "1", "Terminar pedido de tallado", "Entrega acordada para esta semana.", "Ver pedido"],
      ["warning", "2", "Registrar nueva pieza", "Agrega medidas, madera y tiempo de elaboración.", "Registrar"],
      ["normal", "3", "Preparar fotos para catálogo", "Muestra detalles y acabado de la artesanía.", "Agregar fotos"]
    ],
    market: [
      ["Más vendido", "Cucharas", "madera certificada"],
      ["Pedidos", "24", "8 listos para entrega"],
      ["Precio promedio", "$680", "por pieza artesanal"]
    ],
    servicesKicker: "Oficio artesanal",
    servicesTitle: "Cada pieza cuenta la historia de su taller",
    services: [
      ["Piezas únicas", "Registra técnica, dimensiones y detalles de cada creación."],
      ["Material responsable", "Identifica el origen de la madera utilizada."],
      ["Venta organizada", "Da seguimiento a pedidos, precios y entregas."]
    ]
  },
  technician: {
    screenTitle: "Administración de paneles",
    roleName: "Panel administrativo",
    heroTitle: "Administra los paneles de Agricultor y Artesanos",
    heroText: "Revisa la información de ambos espacios y edita textos, indicadores y tareas de demostración desde esta vista.",
    weatherIcon: "⚙",
    weatherHeading: "Estado del sistema",
    weatherText: "Administración · cambios de demostración",
    metrics: [
      ["Paneles", "2", "Agricultor y Artesanos"],
      ["Indicadores", "6", "editables en esta demo"],
      ["Tareas", "6", "editables en esta demo"]
    ],
    listKicker: "Configuración",
    listTitle: "Editar contenido de paneles",
    mapTitle: "Vista previa de datos",
    marketKicker: "Administración de Agricultor y Artesanos",
    actionKicker: "Guardar cambios locales",
    actionTitle: "Porcentaje de avance",
    actionButton: "Aplicar cambios",
    rangeLabel: "Avance de configuración",
    tasks: [
      ["urgent", "A", "Editar panel Agricultor", "Actualiza título, descripción e indicadores del perfil.", "Editar"],
      ["warning", "B", "Editar panel Artesanos", "Actualiza catálogo, pedidos e información del taller.", "Editar"],
      ["normal", "C", "Revisar cambios", "Los datos se guardan localmente en este navegador.", "Revisar"]
    ],
    market: [
      ["Agricultor", "Panel", "cultivos, apoyos e indicadores"],
      ["Artesanos", "Panel", "piezas, materiales y pedidos"],
      ["Alcance", "Local", "configuración de demostración"]
    ],
    servicesKicker: "Herramientas administrativas",
    servicesTitle: "Ajusta el contenido de cada experiencia",
    services: [
      ["Agricultor", "Controla textos, metas y tareas del panel agrícola."],
      ["Artesanos", "Controla categorías, pedidos y datos del taller."],
      ["Cambios locales", "Esta demostración guarda los ajustes en el navegador."]
    ]
  }
};

const roleDataSimple = {
  beneficiary: {
    screenTitle: "Panel del agricultor",
    roleName: "Agricultor",
    heroTitle: "Vea su apoyo sin ir muchas veces a oficina",
    heroText: "Aquí puede revisar qué apoyo recibió, subir una foto y pedir ayuda para su siembra.",
    weatherIcon: "☀",
    weatherHeading: "Clima en su parcela",
    weatherText: "Hace calor · poca lluvia",
    metrics: [
      ["Apoyo", "$4,800", "semillas entregadas"],
      ["Trámite", "82%", "revisado"],
      ["Vueltas menos", "3", "sin ir a oficina"]
    ],
    listKicker: "Para hoy",
    listTitle: "Pasos importantes",
    mapTitle: "Mi parcela",
    marketKicker: "Mis apoyos",
    actionKicker: "Acción",
    actionTitle: "Cambiar avance",
    actionButton: "Guardar cambio",
    rangeLabel: "Cantidad",
    tasks: [
      ["urgent", "1", "Confirmar apoyo", "Marque si ya recibió semillas o material.", "Confirmar"],
      ["warning", "2", "Registrar siembra", "Diga cuánto terreno ya sembró.", "Registrar"],
      ["normal", "3", "Pedir ayuda", "Avise si hay sequía, plaga o problema.", "Pedir"]
    ],
    market: [
      ["Semillas", "Entregado", "folio KX-2048"],
      ["Fertilizante", "Pendiente", "viernes"],
      ["Asesoría", "Aprobada", "técnico asignado"]
    ],
    servicesKicker: "Más fácil",
    servicesTitle: "Menos vueltas para el agricultor",
    services: [
      ["Ver apoyo", "Revise su trámite en la tablet."],
      ["Subir foto", "Compruebe entrega sin tanto papel."],
      ["Recibir aviso", "Sepa cuándo llega el apoyo."]
    ]
  },
  government: {
    screenTitle: "Panel de artesanos",
    roleName: "Artesanos de madera",
    heroTitle: "Organice sus artesanías de madera y pedidos",
    heroText: "Registre piezas, materiales de origen responsable, pedidos y precios de su taller.",
    weatherIcon: "✦",
    weatherHeading: "Taller y pedidos",
    weatherText: "Taller activo · pedidos al día",
    metrics: [
      ["Beneficiados", "8,420", "actualizados"],
      ["Sequía", "18%", "zona con riesgo"],
      ["Avisos", "2", "listos para enviar"]
    ],
    listKicker: "Trabajo del taller",
    listTitle: "Pedidos y producción",
    mapTitle: "Origen de materiales",
    marketKicker: "Catálogo y ventas",
    actionKicker: "Acción del taller",
    actionTitle: "Actualizar producción",
    actionButton: "Guardar pieza",
    rangeLabel: "Producción",
    tasks: [
      ["urgent", "1", "Terminar pedido de tallado", "Entrega acordada para esta semana.", "Ver pedido"],
      ["warning", "2", "Registrar una pieza", "Agregue medidas, madera y tiempo de elaboración.", "Registrar"],
      ["normal", "3", "Preparar catálogo", "Muestre detalles y acabado de la artesanía.", "Agregar fotos"]
    ],
    market: [
      ["Piezas", "128", "en catálogo"],
      ["Pedidos", "24", "en producción o entrega"],
      ["Material", "92%", "madera trazable"]
    ],
    servicesKicker: "Oficio artesanal",
    servicesTitle: "Cada pieza cuenta la historia de su taller",
    services: [
      ["Piezas únicas", "Registre técnica, medidas y detalles de cada creación."],
      ["Material responsable", "Identifique el origen de la madera utilizada."],
      ["Venta organizada", "Dé seguimiento a pedidos, precios y entregas."]
    ]
  },
  technician: {
    screenTitle: "Administración de paneles",
    roleName: "Panel administrativo",
    heroTitle: "Administre los paneles de Agricultor y Artesanos",
    heroText: "Revise ambos espacios y edite textos e indicadores de demostración.",
    weatherIcon: "⚙",
    weatherHeading: "Estado del sistema",
    weatherText: "Administración · cambios locales",
    metrics: [
      ["Paneles", "2", "Agricultor y Artesanos"],
      ["Indicadores", "6", "editables"],
      ["Tareas", "6", "editables"]
    ],
    listKicker: "Configuración",
    listTitle: "Editar contenido de paneles",
    mapTitle: "Vista previa de datos",
    marketKicker: "Administración de Agricultor y Artesanos",
    actionKicker: "Guardar cambios locales",
    actionTitle: "Porcentaje de avance",
    actionButton: "Aplicar cambios",
    rangeLabel: "Avance de configuración",
    tasks: [
      ["urgent", "A", "Editar panel Agricultor", "Actualice título, descripción e indicadores.", "Editar"],
      ["warning", "B", "Editar panel Artesanos", "Actualice piezas, pedidos e información del taller.", "Editar"],
      ["normal", "C", "Revisar cambios", "Los datos se guardan en este navegador.", "Revisar"]
    ],
    market: [
      ["Agricultor", "Panel", "cultivos, apoyos e indicadores"],
      ["Artesanos", "Panel", "piezas, materiales y pedidos"],
      ["Alcance", "Local", "configuración de demostración"]
    ],
    servicesKicker: "Campo",
    servicesTitle: "Ajuste el contenido de cada experiencia",
    services: [
      ["Agricultor", "Ajuste textos, metas y tareas del panel agrícola."],
      ["Artesanos", "Ajuste categorías, pedidos y datos del taller."],
      ["Cambios locales", "La demo guarda ajustes en este navegador."]
    ]
  }
};

const portalContent = {
  beneficiary: {
    title: "Portal del Agricultor",
    description: "Un espacio para organizar el trabajo del campo: registrar cultivos y avances, consultar apoyos y recibir avisos útiles para la parcela.",
    topics: ["Cultivos y parcelas", "Apoyos y trámites", "Avisos y asesoría"]
  },
  government: {
    title: "Portal de Artesanos",
    description: "Un espacio para talleres que elaboran artesanías de madera: mostrar piezas, llevar pedidos, registrar materiales y compartir el valor de su oficio.",
    topics: ["Catálogo de piezas", "Materiales y origen", "Pedidos y ventas"]
  },
  technician: {
    title: "Panel administrativo",
    description: "Un espacio de administración para revisar y ajustar los contenidos, indicadores y tareas de los portales Agricultor y Artesanos.",
    topics: ["Editar Agricultor", "Editar Artesanos", "Revisar indicadores"]
  }
};

const elements = {
  loginView: document.querySelector("#loginView"),
  dashboardView: document.querySelector("#dashboardView"),
  loginRoleLabel: document.querySelector("#loginRoleLabel"),
  portalLoginSummary: document.querySelector("#portalLoginSummary"),
  loginRolePickerField: document.querySelector("#loginRolePickerField"),
  loginRolePicker: document.querySelector("#loginRolePicker"),
  loginPhone: document.querySelector("#loginPhone"),
  loginPassword: document.querySelector("#loginPassword"),
  confirmPasswordField: document.querySelector("#confirmPasswordField"),
  confirmPassword: document.querySelector("#confirmPassword"),
  registerButton: document.querySelector("#registerButton"),
  helpButton: document.querySelector("#helpButton"),
  loginMessage: document.querySelector("#loginMessage"),
  portalTitle: document.querySelector("#portalTitle"),
  portalDescription: document.querySelector("#portalDescription"),
  portalTopics: document.querySelector("#portalTopics"),
  serviceList: document.querySelector("#serviceList"),
  roleSelect: document.querySelector("#roleSelect"),
  loginButton: document.querySelector("#loginButton"),
  logoutButton: document.querySelector("#logoutButton"),
  languageSelect: document.querySelector("#languageSelect"),
  dashboardLanguage: document.querySelector("#dashboardLanguage"),
  languageNote: document.querySelector("#languageNote"),
  adminEditor: document.querySelector("#adminEditor"),
  adminTarget: document.querySelector("#adminTarget"),
  adminHeroTitle: document.querySelector("#adminHeroTitle"),
  adminHeroText: document.querySelector("#adminHeroText"),
  adminMetricA: document.querySelector("#adminMetricA"),
  adminMetricB: document.querySelector("#adminMetricB"),
  adminMetricC: document.querySelector("#adminMetricC"),
  adminSave: document.querySelector("#adminSave"),
  adminStatus: document.querySelector("#adminStatus"),
  workPanel: document.querySelector("#workPanel"),
  screenTitle: document.querySelector("#screenTitle"),
  roleName: document.querySelector("#roleName"),
  heroTitle: document.querySelector("#heroTitle"),
  heroText: document.querySelector("#heroText"),
  weatherText: document.querySelector("#weatherText"),
  weatherIcon: document.querySelector("#weatherIcon"),
  weatherHeading: document.querySelector("#weatherHeading"),
  listKicker: document.querySelector("#listKicker"),
  listTitle: document.querySelector("#listTitle"),
  mapTitle: document.querySelector("#mapTitle"),
  servicesKicker: document.querySelector("#servicesKicker"),
  servicesTitle: document.querySelector("#servicesTitle"),
  marketKicker: document.querySelector("#marketKicker"),
  actionKicker: document.querySelector("#actionKicker"),
  actionTitle: document.querySelector("#actionTitle"),
  actionButton: document.querySelector("#mainAction"),
  rangeLabel: document.querySelector("#rangeLabel"),
  taskList: document.querySelector("#taskList"),
  marketList: document.querySelector("#marketList"),
  waterRange: document.querySelector("#waterRange"),
  waterValue: document.querySelector("#waterValue"),
  dashboard: document.querySelector("#dashboardView")
};

const metricNodes = [
  [document.querySelector("#metricAName"), document.querySelector("#metricAValue"), document.querySelector("#metricADetail")],
  [document.querySelector("#metricBName"), document.querySelector("#metricBValue"), document.querySelector("#metricBDetail")],
  [document.querySelector("#metricCName"), document.querySelector("#metricCValue"), document.querySelector("#metricCDetail")]
];

let currentRole = "beneficiary";

function fillLanguageSelect(select) {
  select.innerHTML = indigenousLanguages.map((language, index) => {
    const value = index === 0 ? "Español" : language;
    return `<option value="${value}">${language}</option>`;
  }).join("");
}

function currentUiDictionary() {
  const selected = elements.languageSelect.value;
  return selected === "Español" ? uiText.es : uiText.simple;
}

function currentRoleDictionary() {
  const selected = elements.languageSelect.value;
  const dictionary = selected === "Español" ? roleData : roleDataSimple;
  const saved = JSON.parse(localStorage.getItem("kuxtalPanelEdits") || "{}");
  return Object.fromEntries(Object.entries(dictionary).map(([role, data]) => [
    role,
    saved[role] ? {
      ...data,
      heroTitle: saved[role].heroTitle ?? data.heroTitle,
      heroText: saved[role].heroText ?? data.heroText,
      metrics: data.metrics.map((metric, index) => [saved[role].metrics?.[index] ?? metric[0], metric[1], metric[2]])
    } : data
  ]));
}

function applyStaticLanguage() {
  const dictionary = currentUiDictionary();
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (dictionary[key]) {
      node.textContent = dictionary[key];
    }
  });

  const selected = elements.languageSelect.value;
  const note = selected === "Español"
    ? "Selecciona un idioma para cambiar los textos disponibles de la interfaz."
    : `${selected} seleccionado. En este prototipo, algunos textos siguen en español y requieren traducción validada.`;
  elements.languageNote.textContent = note;
}

function syncLanguage(value) {
  elements.languageSelect.value = value;
  elements.dashboardLanguage.value = value;
  applyStaticLanguage();
  renderRole(currentRole);
}

function renderRole(role) {
  currentRole = role;
  const data = currentRoleDictionary()[role];
  elements.dashboard.classList.toggle("citizen-mode", Boolean(data.citizenOnly));
  elements.roleSelect.value = role;
  elements.screenTitle.textContent = data.screenTitle;
  elements.roleName.textContent = data.roleName;
  if (elements.dashboard.dataset.role !== role) {
    const metrics = document.querySelector("#portalMetrics");
    const work = document.querySelector("#portalWork");
    const records = document.querySelector("#portalRecords");
    const services = document.querySelector("#communityRow");
    const overview = document.querySelector(".portal-overview");
    const status = document.querySelector(".status-band");
    const order = {
      beneficiary: [overview, status, metrics, work, records, services],
      government: [overview, metrics, work, records, status, services],
      technician: [overview, elements.adminEditor, metrics, records, status, services]
    };
    document.querySelector("#portalContent").append(...order[role]);
    const navigation = {
      beneficiary: [["portalOverview", "Inicio"], ["portalMetrics", "Indicadores"], ["portalWork", "Tareas y parcelas"], ["portalRecords", "Historial de apoyos"]],
      government: [["portalOverview", "Inicio"], ["portalMetrics", "Indicadores"], ["portalWork", "Pedidos y producción"], ["portalRecords", "Registros del taller"]],
      technician: [["portalOverview", "Inicio"], ["adminEditor", "Editar portales"], ["portalMetrics", "Indicadores"], ["portalRecords", "Registros"]]
    };
    const links = navigation[role].map(([id, label]) => {
      const link = document.createElement("a");
      link.href = "#" + id;
      link.textContent = label;
      return link;
    });
    document.querySelector("#portalNav").replaceChildren(...links);
    elements.dashboard.dataset.role = role;
  }
  const portal = portalContent[role];
  elements.portalTitle.textContent = portal.title;
  elements.portalDescription.textContent = portal.description;
  elements.portalTopics.innerHTML = portal.topics.map((topic) => `<span>${topic}</span>`).join("");
  elements.portalLoginSummary.textContent = portal.description;
  elements.heroTitle.textContent = data.heroTitle;
  elements.heroText.textContent = data.heroText;
  elements.weatherText.textContent = data.weatherText;
  elements.weatherIcon.textContent = data.weatherIcon;
  elements.weatherHeading.textContent = data.weatherHeading;
  elements.listKicker.textContent = data.listKicker;
  elements.listTitle.textContent = data.listTitle;
  elements.mapTitle.textContent = data.mapTitle;
  elements.servicesKicker.textContent = data.servicesKicker;
  elements.servicesTitle.textContent = data.servicesTitle;
  elements.marketKicker.textContent = data.marketKicker;
  elements.actionKicker.textContent = data.actionKicker;
  elements.actionTitle.textContent = data.actionTitle;
  elements.actionButton.textContent = data.actionButton;
  elements.rangeLabel.textContent = data.rangeLabel;
  elements.adminEditor.hidden = role !== "technician";
  elements.workPanel.hidden = role === "technician";

  data.metrics.forEach((metric, index) => {
    metricNodes[index][0].textContent = metric[0];
    metricNodes[index][1].textContent = metric[1];
    metricNodes[index][2].textContent = metric[2];
  });

  elements.taskList.innerHTML = data.tasks.map(([tone, number, title, detail, action]) => `
    <article class="task ${tone}">
      <span class="task-icon">${number}</span>
      <div>
        <strong>${title}</strong>
        <span>${detail}</span>
      </div>
      <button type="button">${action}</button>
    </article>
  `).join("");

  elements.serviceList.innerHTML = data.services.map(([title, detail]) => `
    <article class="service-card">
      <div><strong>${title}</strong><p>${detail}</p></div>
    </article>
  `).join("");

  elements.marketList.innerHTML = data.market.map(([label, value, detail]) => `
    <article class="market-item">
      <span>${label}</span>
      <strong>${value}</strong>
      <p>${detail}</p>
    </article>
  `).join("");


}

fillLanguageSelect(elements.languageSelect);
fillLanguageSelect(elements.dashboardLanguage);
syncLanguage("Español");
const allowedRoles = new Set(["beneficiary", "government", "technician"]);
const roleFromUrl = new URLSearchParams(window.location.search).get("perfil");
const selectedRole = allowedRoles.has(roleFromUrl) ? roleFromUrl : null;
const roleLabels = {
  beneficiary: "Agricultor",
  government: "Artesanos",
  technician: "Panel administrativo"
};

let activeRole = selectedRole || elements.loginRolePicker.value;
let registering = false;
elements.loginRolePickerField.hidden = Boolean(selectedRole);
elements.loginRolePicker.value = activeRole;
elements.loginRoleLabel.textContent = roleLabels[activeRole];
elements.loginView.classList.add("active");
elements.dashboardView.classList.remove("active");
elements.roleSelect.disabled = Boolean(selectedRole);
renderRole(activeRole);

function showLoginMessage(message, kind = "info") {
  elements.loginMessage.textContent = message;
  elements.loginMessage.dataset.kind = kind;
}

function setRegisterMode(enabled) {
  registering = enabled;
  elements.confirmPasswordField.hidden = !enabled;
  elements.confirmPassword.required = enabled;
  elements.loginPassword.autocomplete = enabled ? "new-password" : "current-password";
  elements.loginButton.textContent = enabled ? "Crear cuenta e ingresar" : (elements.languageSelect.value === "Español" ? "Iniciar sesión" : "Entrar ahora");
  elements.registerButton.textContent = enabled ? "Ya tengo cuenta: iniciar sesión" : "Crear cuenta para este portal";
  showLoginMessage("");
}

function hexToBytes(hex) {
  return new Uint8Array(hex.match(/.{1,2}/g).map((part) => Number.parseInt(part, 16)));
}

async function passwordDigest(password, saltHex) {
  if (!globalThis.crypto?.subtle) {
    throw new Error("Este navegador no permite guardar cuentas locales. Abre el prototipo en Chrome o Edge actualizado.");
  }
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const digest = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: hexToBytes(saltHex), iterations: 120000, hash: "SHA-256" }, key, 256);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function readAccounts() {
  try {
    return JSON.parse(localStorage.getItem("kuxtalAccounts") || "[]");
  } catch {
    return [];
  }
}

async function submitAccount() {
  const identifier = elements.loginPhone.value.trim().toLowerCase();
  const password = elements.loginPassword.value;
  if (!identifier || !password) {
    showLoginMessage("Escribe tu teléfono o folio y tu contraseña para continuar.", "error");
    return;
  }
  if (password.length < 6) {
    showLoginMessage("La contraseña debe tener al menos 6 caracteres.", "error");
    return;
  }

  try {
    const accounts = readAccounts();
    const accountIndex = accounts.findIndex((account) => account.role === activeRole && account.identifier === identifier);

    if (registering) {
      if (password !== elements.confirmPassword.value) {
        showLoginMessage("Las contraseñas no coinciden.", "error");
        return;
      }
      if (accountIndex !== -1) {
        showLoginMessage("Ya existe una cuenta para ese teléfono o folio en este portal. Inicia sesión.", "error");
        return;
      }
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const saltHex = Array.from(salt, (byte) => byte.toString(16).padStart(2, "0")).join("");
      const digest = await passwordDigest(password, saltHex);
      accounts.push({ role: activeRole, identifier, salt: saltHex, digest });
      localStorage.setItem("kuxtalAccounts", JSON.stringify(accounts));
    } else {
      const account = accounts[accountIndex];
      const digest = account ? await passwordDigest(password, account.salt) : "";
      if (!account || account.digest !== digest) {
        showLoginMessage("No encontramos esa cuenta o la contraseña no coincide. Puedes crear una cuenta para este portal.", "error");
        return;
      }
    }

    showLoginMessage("");
    elements.loginView.classList.remove("active");
    elements.dashboardView.classList.add("active");
    renderRole(activeRole);
  } catch (error) {
    showLoginMessage(error.message || "No fue posible completar el acceso.", "error");
  }
}

elements.loginRolePicker.addEventListener("change", (event) => {
  activeRole = event.target.value;
  elements.loginRoleLabel.textContent = roleLabels[activeRole];
  elements.roleSelect.value = activeRole;
  renderRole(activeRole);
  showLoginMessage("");
});

elements.registerButton.addEventListener("click", () => setRegisterMode(!registering));
elements.loginButton.addEventListener("click", submitAccount);
elements.helpButton.addEventListener("click", () => showLoginMessage("Para recuperar el acceso, contacta a la persona administradora de Kuxtal Maya. La recuperación automática aún no está configurada.", "info"));
[elements.loginPhone, elements.loginPassword, elements.confirmPassword].forEach((field) => {
  field.addEventListener("keydown", (event) => {
    if (event.key === "Enter") submitAccount();
  });
});

function loadAdminFields() {
  const target = elements.adminTarget.value;
  const saved = JSON.parse(localStorage.getItem("kuxtalPanelEdits") || "{}");
  const data = (elements.languageSelect.value === "Español" ? roleData : roleDataSimple)[target];
  const edit = saved[target] || {};
  elements.adminHeroTitle.value = edit.heroTitle ?? data.heroTitle;
  elements.adminHeroText.value = edit.heroText ?? data.heroText;
  elements.adminMetricA.value = edit.metrics?.[0] ?? data.metrics[0][0];
  elements.adminMetricB.value = edit.metrics?.[1] ?? data.metrics[1][0];
  elements.adminMetricC.value = edit.metrics?.[2] ?? data.metrics[2][0];
}

elements.adminTarget.addEventListener("change", loadAdminFields);
elements.adminSave.addEventListener("click", () => {
  const saved = JSON.parse(localStorage.getItem("kuxtalPanelEdits") || "{}");
  saved[elements.adminTarget.value] = {
    heroTitle: elements.adminHeroTitle.value.trim(),
    heroText: elements.adminHeroText.value.trim(),
    metrics: [elements.adminMetricA.value.trim(), elements.adminMetricB.value.trim(), elements.adminMetricC.value.trim()]
  };
  localStorage.setItem("kuxtalPanelEdits", JSON.stringify(saved));
  elements.adminStatus.textContent = `Cambios de ${elements.adminTarget.value === "beneficiary" ? "Agricultor" : "Artesanos"} guardados en este navegador.`;
  renderRole(currentRole);
});
loadAdminFields();

elements.logoutButton.addEventListener("click", () => {
  elements.dashboardView.classList.remove("active");
  elements.loginView.classList.add("active");
  elements.loginPassword.value = "";
  elements.confirmPassword.value = "";
  setRegisterMode(false);
});

elements.roleSelect.addEventListener("change", (event) => {
  if (!selectedRole) {
    activeRole = event.target.value;
    elements.loginRolePicker.value = activeRole;
    elements.loginRoleLabel.textContent = roleLabels[activeRole];
    renderRole(activeRole);
  }
});

document.querySelector("#refreshButton").addEventListener("click", () => renderRole(currentRole));

elements.waterRange.addEventListener("input", (event) => {
  elements.waterValue.textContent = `${event.target.value}%`;
});

elements.languageSelect.addEventListener("change", (event) => syncLanguage(event.target.value));
elements.dashboardLanguage.addEventListener("change", (event) => syncLanguage(event.target.value));
