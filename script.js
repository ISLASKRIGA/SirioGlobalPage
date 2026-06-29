// === 1. Menú Móvil ===
const menuButton = document.querySelector('.menu-button');
const navLinks = document.querySelector('.nav-links');
menuButton?.addEventListener('click', () => {
  navLinks?.classList.toggle('open');
  menuButton.classList.toggle('active');
});

// === 2. Base de Datos de Casos de Éxito por Industria ===
const casesData = {
  financieros: [
    {
      title: "Crédito y banca",
      highlight: "Expediente único",
      desc: "Digitaliza solicitudes, identificaciones, contratos y anexos para acelerar validaciones y auditorías.",
      label: "Consulta segura",
      labelDesc: "Acceso por perfil, área y tipo documental para proteger información sensible.",
      actionText: "Ver solución"
    },
    {
      title: "Cumplimiento CNBV",
      highlight: "Auditoría en minutos",
      desc: "Búsquedas instantáneas por número de cliente, RFC o folio para responder a auditorías regulatorias sin demoras.",
      label: "Trazabilidad completa",
      labelDesc: "Bitácoras automáticas de quién consultó, qué descargó y cuándo lo hizo.",
      actionText: "Ver solución"
    },
    {
      title: "Mesa de Control",
      highlight: "Extracción OCR",
      desc: "Clasificación automática de comprobantes y extracción inteligente de datos de identidad mediante IA.",
      label: "Conexión API",
      labelDesc: "Integración directa con tu sistema de originación de crédito corporativo.",
      actionText: "Ver solución"
    }
  ],
  gobierno: [
    {
      title: "Archivo Histórico",
      highlight: "Preservación digital",
      desc: "Captura de acervos históricos con escáneres planetarios que protegen documentos antiguos o dañados.",
      label: "Catalogación",
      labelDesc: "Clasificación y metadatos estructurados bajo normas nacionales de archivos oficiales.",
      actionText: "Ver solución"
    },
    {
      title: "Servicios Ciudadanos",
      highlight: "Ventanilla única digital",
      desc: "Digitalización de actas, catastros y registros públicos para consulta en tiempo real de los operadores.",
      label: "Eficiencia de respuesta",
      labelDesc: "Reduce tiempos de espera en trámites presenciales de 5 días a solo 3 minutos.",
      actionText: "Ver solución"
    },
    {
      title: "Auditoría Pública",
      highlight: "Transparencia total",
      desc: "Resguardo físico centralizado y consulta digital ágil para auditorías federales, estatales y municipales.",
      label: "Validez Legal",
      labelDesc: "Soporte para documentos firmados digitalmente y copias certificadas electrónicas.",
      actionText: "Ver solución"
    }
  ],
  salud: [
    {
      title: "Salud y seguros",
      highlight: "Expediente clínico",
      desc: "Digitalización de expedientes médicos y consentimientos bajo estrictos estándares de privacidad de salud.",
      label: "Acceso médico",
      labelDesc: "Consulta digital segura para médicos autorizados desde cualquier terminal del hospital.",
      actionText: "Ver solución"
    },
    {
      title: "Aseguradoras",
      highlight: "Reclamaciones ágiles",
      desc: "Digitalización masiva de contratos de seguros, endosos y expedientes de siniestros para análisis de dictamen.",
      label: "Cuentas Médicas",
      labelDesc: "Clasificación automática de facturas y notas de hospital para reembolso inmediato.",
      actionText: "Ver solución"
    },
    {
      title: "Privacidad Médica",
      highlight: "Seguridad de Datos",
      desc: "Controles biométricos y permisos por rol para proteger la información sensible de los pacientes.",
      label: "Custodia física",
      labelDesc: "Resguardo físico de expedientes originales en bóvedas de alta seguridad con control de plagas.",
      actionText: "Ver solución"
    }
  ],
  legal: [
    {
      title: "Despachos y Litigio",
      highlight: "Expedientes judiciales",
      desc: "Organización y digitalización cronológica de juicios, notificaciones y amparos en un repositorio indexado.",
      label: "Búsqueda de texto",
      labelDesc: "Busca palabras clave específicas dentro de expedientes escaneados de miles de fojas mediante OCR.",
      actionText: "Ver solución"
    },
    {
      title: "Corporativo",
      highlight: "Poderes y actas",
      desc: "Repositorio unificado de actas constitutivas, poderes notariales, contratos vigentes y asambleas.",
      label: "Alertas de vigencia",
      labelDesc: "Notificaciones automáticas ante fechas de vencimiento de contratos o poderes.",
      actionText: "Ver solución"
    },
    {
      title: "Protocolo Notarial",
      highlight: "Fe pública digital",
      desc: "Digitalización de libros de protocolo y apéndices notariales con calidad de imagen certificada.",
      label: "Cadena de custodia",
      labelDesc: "Control riguroso en el traslado y manejo de libros notariales originales.",
      actionText: "Ver solución"
    }
  ],
  corporativo: [
    {
      title: "Finanzas y Compras",
      highlight: "Cuentas por pagar",
      desc: "Digitalización y lectura automatizada de facturas de proveedores y XMLs asociados para conciliación rápida.",
      label: "Auditorías Fiscales",
      labelDesc: "Expedientes de compras y pagos organizados por año fiscal listos para revisiones del SAT.",
      actionText: "Ver solución"
    },
    {
      title: "Recursos Humanos",
      highlight: "Expedientes de personal",
      desc: "Digitaliza contratos laborales, identificaciones, altas IMSS y evaluaciones de desempeño de tus empleados.",
      label: "Bajas de personal",
      labelDesc: "Custodia de expedientes de personal inactivo con acceso restringido para contingencias legales.",
      actionText: "Ver solución"
    },
    {
      title: "Operaciones y Logística",
      highlight: "Pruebas de entrega",
      desc: "Escaneo masivo y lectura de remisiones, cartas porte y acuses firmados para acelerar el ciclo de facturación.",
      label: "Archivo Muerto",
      labelDesc: "Depuración de archivos, ordenación lógica y destrucción triturada con certificado ecológico.",
      actionText: "Ver solución"
    }
  ]
};

// Filtrado de Industrias
const industryButtons = document.querySelectorAll('.tabs button');
const caseGrid = document.querySelector('.case-grid');

industryButtons.forEach((button) => {
  button.addEventListener('click', () => {
    // Quitar clase activa
    industryButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');

    // Mapeo de pestaña a key de base de datos
    const tabName = button.textContent.toLowerCase().trim();
    let key = 'financieros';
    if (tabName.includes('banca') || tabName.includes('financiero')) key = 'financieros';
    else if (tabName.includes('gobierno')) key = 'gobierno';
    else if (tabName.includes('salud')) key = 'salud';
    else if (tabName.includes('legal')) key = 'legal';
    else if (tabName.includes('corporativo') || tabName.includes('empresa')) key = 'corporativo';

    // Animación de transición en la cuadrícula
    caseGrid?.classList.add('fade-out');

    setTimeout(() => {
      if (caseGrid && casesData[key]) {
        caseGrid.innerHTML = '';
        casesData[key].forEach((c, idx) => {
          const article = document.createElement('article');
          article.className = 'case';
          
          // La tercera tarjeta usa estilos especiales (con imagen de fondo en Salud, o estilos visuales distintivos)
          if (idx === 2) {
            article.className = 'case photo';
            if (key === 'salud') {
              article.style.background = "linear-gradient(rgba(5,5,5,.14),rgba(5,5,5,.36)), url('images/case_salud.png') center/cover";
            } else {
              article.style.background = "linear-gradient(rgba(5,5,5,.14),rgba(5,5,5,.36)), url('images/hero_document_capture.png') center/cover";
            }
            article.style.color = "white";
          } else if (idx === 0 && key === 'financieros') {
            article.className = 'case lime';
          }

          article.innerHTML = `
            <h3>${c.title}</h3>
            <b>${c.highlight}</b>
            <p class="${idx === 2 ? 'photo-p' : ''}">${c.desc}</p>
            <b>${c.label}</b>
            <p class="${idx === 2 ? 'photo-p' : ''}">${c.labelDesc}</p>
            <a class="open-lead-trigger" style="cursor:pointer;">${c.actionText}</a>
          `;
          
          // Re-vincular los modales a los nuevos enlaces creados dinámicamente
          article.querySelector('.open-lead-trigger')?.addEventListener('click', (e) => {
            e.preventDefault();
            openLeadModal();
          });

          caseGrid.appendChild(article);
        });
      }
      caseGrid?.classList.remove('fade-out');
    }, 250);
  });
});

// === 3. Acordeón de Plataforma ===
const accordionButtons = document.querySelectorAll('.accordion button');
accordionButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const isActive = button.classList.contains('active');
    
    // Cerrar todos los acordeones
    accordionButtons.forEach((btn) => {
      btn.classList.remove('active');
      const icon = btn.querySelector('i');
      if (icon) icon.textContent = '+';
    });

    // Si no estaba activo, abrir el actual
    if (!isActive) {
      button.classList.add('active');
      const icon = button.querySelector('i');
      if (icon) icon.textContent = '-';
    }
  });
});

// === 4. Modal de Formulario de Cotización Multi-paso ===
const leadModal = document.getElementById('lead-modal');
const openLeadTriggers = document.querySelectorAll('.open-lead-trigger');
const closeLeadModalBtn = document.getElementById('close-lead-modal');
const leadForm = document.getElementById('lead-form');
const formStep1 = document.getElementById('form-step-1');
const formStep2 = document.getElementById('form-step-2');
const formSuccessPane = document.getElementById('form-success-pane');
const leadNextBtn = document.getElementById('lead-next-btn');
const leadPrevBtn = document.getElementById('lead-prev-btn');
const leadProgressBar = document.getElementById('lead-progress-bar');
const leadCloseSuccessBtn = document.getElementById('lead-close-success-btn');

function openLeadModal() {
  leadModal?.classList.add('open');
  resetLeadForm();
  document.body.style.overflow = 'hidden';
}

function closeLeadModal() {
  leadModal?.classList.remove('open');
  document.body.style.overflow = '';
}

openLeadTriggers.forEach((trigger) => {
  trigger.addEventListener('click', (e) => {
    e.preventDefault();
    openLeadModal();
  });
});

closeLeadModalBtn?.addEventListener('click', closeLeadModal);
leadCloseSuccessBtn?.addEventListener('click', closeLeadModal);

// Cerrar al hacer clic fuera del contenido
window.addEventListener('click', (e) => {
  if (e.target === leadModal) closeLeadModal();
});

leadNextBtn?.addEventListener('click', () => {
  // Validar campos de paso 1
  const service = document.getElementById('lead-service');
  const volume = document.getElementById('lead-volume');
  
  if (service && volume && service.value && volume.value) {
    formStep1.classList.remove('active');
    formStep2.classList.add('active');
    if (leadProgressBar) leadProgressBar.style.width = '66%';
  }
});

leadPrevBtn?.addEventListener('click', () => {
  formStep2.classList.remove('active');
  formStep1.classList.add('active');
  if (leadProgressBar) leadProgressBar.style.width = '33%';
});

leadForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  
  // Simulación de envío
  const submitBtn = leadForm.querySelector('button[type="submit"]');
  if (submitBtn) {
    submitBtn.textContent = 'Enviando...';
    submitBtn.disabled = true;
  }
  
  setTimeout(() => {
    formStep2.classList.remove('active');
    formSuccessPane.classList.add('active');
    if (leadProgressBar) leadProgressBar.style.width = '100%';
    if (submitBtn) {
      submitBtn.textContent = 'Enviar solicitud';
      submitBtn.disabled = false;
    }
  }, 1000);
});

function resetLeadForm() {
  leadForm?.reset();
  formStep1?.classList.add('active');
  formStep2?.classList.remove('active');
  formSuccessPane?.classList.remove('active');
  if (leadProgressBar) leadProgressBar.style.width = '33%';
}

// === 5. Modal de Flujo de Digitalización ===
const flowModal = document.getElementById('flow-modal');
const openFlowTriggers = document.querySelectorAll('.open-flow-trigger');
const closeFlowModalBtn = document.getElementById('close-flow-modal');
const flowSteps = document.querySelectorAll('.flow-step');
const stepDetailTitle = document.getElementById('step-detail-title');
const stepDetailText = document.getElementById('step-detail-text');

const flowStepDetails = {
  1: {
    title: "01. Recepción y Logística Segura",
    text: "Recolección programada en tus oficinas con unidades cerradas. Control de cadena de custodia mediante inventario físico detallado, actas de entrega/recepción firmadas y control riguroso de precintos de seguridad en cajas."
  },
  2: {
    title: "02. Preparación de Expedientes",
    text: "Personal especializado retira grapas, clips, desdobla hojas arrugadas y repara bordes dañados. Clasificación física del contenido por lotes de digitalización para asegurar el paso libre por los escáneres."
  },
  3: {
    title: "03. Captura Masiva de Alta Velocidad",
    text: "Procesamiento en escáneres industriales calibrados. Detección ultrasónica de doble alimentación para evitar hojas pegadas. Calidad de imagen óptima (contraste, balance de blancos y rotación automática)."
  },
  4: {
    title: "04. OCR e Indexación Inteligente",
    text: "Procesamiento de imágenes mediante motores de reconocimiento óptico de caracteres (OCR) para hacer el texto 100% buscable. Extracción y validación manual de metadatos críticos de indexación (nombres, fechas, folios)."
  },
  5: {
    title: "05. Resguardo Físico y Consulta Digital",
    text: "Carga de documentos digitales en tu repositorio o software de gestión documental con accesos cifrados. Reorganización de las cajas físicas para custodia segura en bóvedas o envío a destrucción certificada con triturado ecológico."
  }
};

function openFlowModal() {
  flowModal?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeFlowModal() {
  flowModal?.classList.remove('open');
  document.body.style.overflow = '';
}

openFlowTriggers.forEach((trigger) => {
  trigger.addEventListener('click', (e) => {
    e.preventDefault();
    openFlowModal();
  });
});

closeFlowModalBtn?.addEventListener('click', closeFlowModal);

flowModal?.addEventListener('click', (e) => {
  if (e.target === flowModal) closeFlowModal();
});

flowSteps.forEach((step) => {
  step.addEventListener('click', () => {
    flowSteps.forEach((s) => s.classList.remove('active'));
    step.classList.add('active');
    
    const stepNum = step.getAttribute('data-step');
    if (stepNum && flowStepDetails[stepNum]) {
      if (stepDetailTitle) stepDetailTitle.textContent = flowStepDetails[stepNum].title;
      if (stepDetailText) stepDetailText.textContent = flowStepDetails[stepNum].text;
    }
  });
});

// === 6. Cajón de Búsqueda Virtual ===
const searchDrawer = document.getElementById('search-drawer');
const searchButton = document.querySelector('.search-button');
const closeSearchBtn = document.getElementById('close-search');
const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');

const mockDocuments = [
  { name: "Contrato de Arrendamiento - Corporativo ABC.pdf", category: "Legal - Contratos", date: "15/03/2025" },
  { name: "Factura Proveedor #F-88902 - Finanzas Global.pdf", category: "Finanzas - Cuentas por Pagar", date: "28/05/2025" },
  { name: "Expediente Clínico - García Pérez Juan.pdf", category: "Salud - Expedientes", date: "10/01/2025" },
  { name: "Acta Constitutiva - Grupo Sirio S.A..pdf", category: "Legal - Corporativo", date: "03/12/2024" },
  { name: "Nómina Quincenal Mayo 2025 - Recursos Humanos.xlsx", category: "Recursos Humanos - Nóminas", date: "15/05/2025" },
  { name: "Póliza de Gastos Médicos Mayores - Aseguradora S.pdf", category: "Salud - Seguros", date: "22/02/2025" },
  { name: "Acuse de Entrega Carta Porte #CP-901.pdf", category: "Logística - Entregas", date: "09/06/2025" }
];

searchButton?.addEventListener('click', () => {
  searchDrawer?.classList.add('open');
  searchInput?.focus();
  renderSearchResults('');
});

closeSearchBtn?.addEventListener('click', () => {
  searchDrawer?.classList.remove('open');
  if (searchInput) searchInput.value = '';
});

searchInput?.addEventListener('input', (e) => {
  renderSearchResults(e.target.value);
});

function renderSearchResults(query) {
  if (!searchResults) return;
  searchResults.innerHTML = '';
  
  const cleanQuery = query.toLowerCase().trim();
  if (cleanQuery === '') {
    searchResults.innerHTML = '<div class="search-no-results">Escribe algo para simular la búsqueda en la base de datos indexada...</div>';
    return;
  }
  
  const filtered = mockDocuments.filter(doc => 
    doc.name.toLowerCase().includes(cleanQuery) || 
    doc.category.toLowerCase().includes(cleanQuery)
  );
  
  if (filtered.length === 0) {
    searchResults.innerHTML = '<div class="search-no-results">No se encontraron documentos digitalizados que coincidan con la búsqueda.</div>';
    return;
  }
  
  filtered.forEach(doc => {
    const item = document.createElement('div');
    item.className = 'search-item';
    item.innerHTML = `
      <h5>${doc.name}</h5>
      <p>${doc.category} • Indexado el ${doc.date}</p>
    `;
    item.addEventListener('click', () => {
      alert(`Simulación: Abriendo visor seguro para el archivo:\n"${doc.name}"\nCategoría: ${doc.category}`);
      searchDrawer?.classList.remove('open');
      if (searchInput) searchInput.value = '';
    });
    searchResults.appendChild(item);
  });
}

// === 7. Chatbot Inteligente (Sirio Chat) ===
const sirioChat = document.getElementById('sirio-chat');
const chatToggle = document.getElementById('chat-toggle');
const closeChatBtn = document.getElementById('close-chat');
const chatMessages = document.getElementById('chat-messages');
const chatInputForm = document.getElementById('chat-input-form');
const chatInput = document.getElementById('chat-input');
const quickReplyBtns = document.querySelectorAll('.quick-reply-btn');

chatToggle?.addEventListener('click', () => {
  sirioChat?.classList.toggle('open');
  scrollToBottom();
});

closeChatBtn?.addEventListener('click', () => {
  sirioChat?.classList.remove('open');
});

// Respuestas del bot basadas en palabras clave o intents
const botReplies = {
  cotizar: "Excelente decisión. Para cotizar la digitalización de tus archivos corporativos, te sugiero abrir nuestro cotizador digital dinámico para capturar las necesidades de tu proyecto. ¿Quieres que lo abra por ti?",
  cotizar_si: "¡Claro! Abriendo cotizador...",
  seguridad: "En Sirio Global, la seguridad es nuestra máxima prioridad. Contamos con una estricta **Cadena de Custodia** certificada, permisos de acceso cifrados por perfil de usuario y bitácoras automáticas de consulta. Además, nuestro personal está capacitado bajo políticas de confidencialidad NDA.",
  proceso: "Nuestro proceso tiene 5 fases: \n1. **Logística segura** (traslado y resguardo).\n2. **Preparación** (limpieza física y desengrapado).\n3. **Escaneo masivo** (captura industrial).\n4. **OCR e Indexación** (reconocimiento de texto y metadatos).\n5. **Entrega digital** y custodia o destrucción certificada.",
  defecto: "Entiendo. Sirio Global ofrece servicios integrales de digitalización de archivos, custodia física segura y software de gestión documental para empresas. ¿Te gustaría agendar una llamada con un asesor o cotizar un proyecto?"
};

chatInputForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = chatInput?.value.trim();
  if (!text) return;
  
  addMessage(text, 'user');
  if (chatInput) chatInput.value = '';
  
  // Procesar respuesta
  processBotResponse(text);
});

// Manejo de Quick Replies
quickReplyBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const intent = btn.getAttribute('data-intent');
    const text = btn.textContent;
    addMessage(text, 'user');
    
    // Ocultar replies rápidos tras la primera interacción
    const repliesContainer = document.querySelector('.chat-quick-replies');
    if (repliesContainer) repliesContainer.style.display = 'none';

    setTimeout(() => {
      showTypingIndicator();
      setTimeout(() => {
        removeTypingIndicator();
        if (intent && botReplies[intent]) {
          addMessage(botReplies[intent], 'bot');
          if (intent === 'cotizar') {
            addCustomCTA();
          }
        }
      }, 1000);
    }, 400);
  });
});

function processBotResponse(userText) {
  const cleanText = userText.toLowerCase();
  let reply = botReplies.defecto;
  let isCotizacion = false;
  
  if (cleanText.includes('cotiz') || cleanText.includes('preci') || cleanText.includes('cost') || cleanText.includes('cuanto')) {
    reply = botReplies.cotizar;
    isCotizacion = true;
  } else if (cleanText.includes('seguridad') || cleanText.includes('proteg') || cleanText.includes('privacid') || cleanText.includes('custodia')) {
    reply = botReplies.seguridad;
  } else if (cleanText.includes('digitali') || cleanText.includes('escan') || cleanText.includes('proceso') || cleanText.includes('como')) {
    reply = botReplies.proceso;
  }
  
  setTimeout(() => {
    showTypingIndicator();
    setTimeout(() => {
      removeTypingIndicator();
      addMessage(reply, 'bot');
      if (isCotizacion) {
        addCustomCTA();
      }
    }, 1000);
  }, 400);
}

function addMessage(text, sender) {
  if (!chatMessages) return;
  
  const msgDiv = document.createElement('div');
  msgDiv.className = `chat-message ${sender}`;
  
  // Formatear saltos de línea y negritas sencillas
  const formattedText = text
    .replace(/\n/g, '<br>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    
  msgDiv.innerHTML = `<p>${formattedText}</p>`;
  chatMessages.appendChild(msgDiv);
  scrollToBottom();
}

function addCustomCTA() {
  if (!chatMessages) return;
  
  const ctaDiv = document.createElement('div');
  ctaDiv.className = 'chat-message bot';
  ctaDiv.style.border = '1px solid var(--lime)';
  ctaDiv.innerHTML = `
    <p>Haz clic aquí para iniciar:</p>
    <button class="dark-button" id="chat-cta-btn" style="min-height:36px; padding:0 14px; font-size:12px; margin-top:8px; border:none; width:100%;">Abrir Cotizador</button>
  `;
  chatMessages.appendChild(ctaDiv);
  
  document.getElementById('chat-cta-btn')?.addEventListener('click', () => {
    sirioChat?.classList.remove('open');
    openLeadModal();
  });
  scrollToBottom();
}

function showTypingIndicator() {
  if (!chatMessages) return;
  const indicator = document.createElement('div');
  indicator.className = 'chat-message bot typing-indicator-msg';
  indicator.id = 'typing-indicator';
  indicator.innerHTML = '<p style="color:var(--muted)">Sirio está escribiendo...</p>';
  chatMessages.appendChild(indicator);
  scrollToBottom();
}

function removeTypingIndicator() {
  const indicator = document.getElementById('typing-indicator');
  indicator?.remove();
}

function scrollToBottom() {
  if (chatMessages) {
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }
}
