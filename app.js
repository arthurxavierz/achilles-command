(() => {
  "use strict";

  const CFG = window.ACHILLES_CONFIG || {};
  const app = document.getElementById("app");
  const STORAGE_KEY = CFG.demoMode ? "achilles-command-demo-v1" : "achilles-command-cache-v1";
  const SESSION_KEY = "achilles-command-session";

  const icons = {
    dashboard: '<path d="M3 3h7v7H3zM14 3h7v4h-7zM14 11h7v10h-7zM3 14h7v7H3z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    message: '<path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    folder: '<path d="M3 4h6l2 3h10v13H3z"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',
    bolt: '<path d="m13 2-9 12h7l-1 8 9-12h-7z"/>',
    spark: '<path d="m12 3-1.7 4.3L6 9l4.3 1.7L12 15l1.7-4.3L18 9l-4.3-1.7Z"/><path d="m5 15-.8 2.2L2 18l2.2.8L5 21l.8-2.2L8 18l-2.2-.8Z"/><path d="m19 14-.8 2.2L16 17l2.2.8L19 20l.8-2.2L22 17l-2.2-.8Z"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V21H9.6v-.09a1.7 1.7 0 0 0-1.1-1.57 1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-.6-1 1.7 1.7 0 0 0-1.1-.4H3V9.6h.09A1.7 1.7 0 0 0 4.66 8.5a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-.6 1.7 1.7 0 0 0 .4-1.1V3h4v.09A1.7 1.7 0 0 0 15.5 4.66a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.4 9c.38.27.63.64.6 1.1V10h1v4h-.09A1.7 1.7 0 0 0 19.4 15Z"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 7-3 9h18c0-2-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    arrow: '<path d="m9 18 6-6-6-6"/>',
    trend: '<path d="m3 17 6-6 4 4 8-8"/><path d="M14 7h7v7"/>',
    money: '<circle cx="12" cy="12" r="9"/><path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8M12 6v12"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M3 12h18"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    external: '<path d="M15 3h6v6M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    play: '<path d="m8 5 11 7-11 7z"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    refresh: '<path d="M20 7h-6V1M4 17h6v6"/><path d="M20 7a9 9 0 0 0-15-3L2 7M4 17a9 9 0 0 0 15 3l3-3"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 15H6L5 6M10 11v5M14 11v5"/>',
    filter: '<path d="M4 5h16M7 12h10M10 19h4"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.1.1l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1"/><path d="M14 11a5 5 0 0 0-7.1-.1l-2 2A5 5 0 0 0 12 20l1.1-1.1"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    logout: '<path d="M10 17l5-5-5-5M15 12H3M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Z"/><path d="M9 3v15M15 6v15"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 20h16"/>',
    download: '<path d="M12 4v12M7 11l5 5 5-5"/><path d="M4 20h16"/>',
    lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>'
  };

  const icon = (name, size = 18) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.spark}</svg>`;
  const uid = (prefix = "id") => `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  const escapeHtml = (value = "") => String(value).replace(/[&<>'"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"})[c]);
  const money = value => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(Number(value || 0));
  const shortDate = value => new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short" }).format(new Date(value));
  // Data local, não UTC: à noite no Brasil o UTC já é o dia seguinte, e a
  // baixa de pagamento sairia com a data errada.
  const todayISO = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

  const seed = {
    leads: [
      { id:"lead_1", company:"Campbell Advocacia", contact:"Johnny Campbell", phone:"5534991112233", email:"johnny@campbell.com.br", service:"Landing page", source:"Instagram", stage:"proposal", score:91, value:1500, lastContact:"2026-07-29", nextAction:"Revisar proposta", notes:"Busca posicionamento digital e captação de contatos." },
      { id:"lead_2", company:"Avenida Veículos", contact:"Carlos Avenida", phone:"5534992020404", email:"", service:"Sistema de gestão", source:"Indicação", stage:"diagnosis", score:86, value:6800, lastContact:"2026-07-28", nextAction:"Validar escopo", notes:"CRM, estoque de veículos e painel operacional." },
      { id:"lead_3", company:"Clínica Aurora", contact:"Camila Souza", phone:"5534993131414", email:"camila@clinicaaurora.com", service:"Chatbot e agenda", source:"Site", stage:"new", score:74, value:2600, lastContact:"2026-07-29", nextAction:"Responder diagnóstico", notes:"Atendimento fora do horário e agendamento." },
      { id:"lead_4", company:"InfoTech Patrocínio", contact:"João Mendes", phone:"5534994242424", email:"contato@infotech.com", service:"SEO e site", source:"WhatsApp", stage:"negotiation", score:82, value:2300, lastContact:"2026-07-26", nextAction:"Follow-up comercial", notes:"Aguardando retorno sobre condição de pagamento." },
      { id:"lead_5", company:"Fazenda Boa Vista", contact:"Marcelo", phone:"5534995353535", email:"", service:"Sistema operacional", source:"Indicação", stage:"won", score:95, value:9200, lastContact:"2026-07-25", nextAction:"Iniciar onboarding", notes:"Gestão de estoque, frota e tarefas da equipe." },
      { id:"lead_6", company:"Vellure Perfumes", contact:"Mariana", phone:"5534996464646", email:"", service:"E-commerce", source:"Relacionamento", stage:"won", score:88, value:3100, lastContact:"2026-07-23", nextAction:"Acompanhar publicação", notes:"Projeto em etapa final de domínio e publicação." },
      { id:"lead_7", company:"Roberto Vida Nova", contact:"Roberto", phone:"5534997575757", email:"", service:"Site profissional", source:"Prospecção", stage:"lost", score:42, value:1499, lastContact:"2026-07-10", nextAction:"Retomar em 30 dias", notes:"Pausou investimento por prioridade financeira." },
      { id:"lead_8", company:"Victor Restaurante", contact:"Victor", phone:"5534998686868", email:"", service:"Cardápio digital", source:"Indicação", stage:"diagnosis", score:68, value:850, lastContact:"2026-07-29", nextAction:"Confirmar cardápio", notes:"Quer facilitar pedidos de marmitex no WhatsApp." }
    ],
    conversations: [
      { id:"conv_1", leadId:"lead_3", name:"Camila Souza", company:"Clínica Aurora", phone:"5534993131414", status:"bot", unread:2, lastAt:"21:18", summary:"Dúvida sobre atendimento automático e agenda.", messages:[
        { id:"m1", direction:"in", text:"Boa noite. Vocês fazem um robô que responde e já agenda a consulta?", time:"21:14" },
        { id:"m2", direction:"bot", text:"Fazemos sim. A solução pode responder dúvidas, coletar dados e encaminhar o agendamento. Posso entender como vocês organizam a agenda hoje?", time:"21:15" },
        { id:"m3", direction:"in", text:"Hoje é tudo pela recepção e pelo WhatsApp mesmo.", time:"21:18" }
      ]},
      { id:"conv_2", leadId:"lead_1", name:"Johnny Campbell", company:"Campbell Advocacia", phone:"5534991112233", status:"human", unread:0, lastAt:"17:42", summary:"Proposta pronta para revisão.", messages:[
        { id:"m4", direction:"in", text:"Pode me mandar os detalhes da página e o prazo?", time:"17:31" },
        { id:"m5", direction:"out", text:"Perfeito. Estruturei o projeto com apresentação do escritório, áreas de atuação e contato direto. Vou finalizar a proposta e te envio ainda hoje.", time:"17:42" }
      ]},
      { id:"conv_3", leadId:"lead_4", name:"João Mendes", company:"InfoTech Patrocínio", phone:"5534994242424", status:"paused", unread:0, lastAt:"seg", summary:"Cliente avaliando condição de pagamento.", messages:[
        { id:"m6", direction:"out", text:"João, deixei a proposta organizada com site, SEO inicial e suporte. Quando conseguir avaliar, me chama que ajustamos os próximos passos.", time:"seg" }
      ]}
    ],
    campaigns: [
      { id:"camp_1", name:"Retomada de propostas", status:"draft", audience:"Propostas sem resposta há 7 dias", message:"Olá, {{nome}}. Passei para saber se conseguiu avaliar a proposta que preparamos para a {{empresa}}. Posso esclarecer algum ponto?", total:8, sent:0, replies:0, createdAt:"2026-07-29" },
      { id:"camp_2", name:"Diagnóstico gratuito", status:"ready", audience:"Leads locais qualificados", message:"Olá, {{nome}}. Analisei a presença digital da {{empresa}} e identifiquei alguns pontos que podem melhorar conversão e atendimento. Posso te mostrar em uma conversa rápida?", total:14, sent:4, replies:2, createdAt:"2026-07-28" },
      { id:"camp_3", name:"Pós-entrega sites", status:"completed", audience:"Clientes com projeto concluído", message:"Olá, {{nome}}. Como foi a experiência após a publicação do projeto? Sua resposta ajuda a Achilles a melhorar cada entrega.", total:5, sent:5, replies:4, createdAt:"2026-07-22" }
    ],
    projects: [
      { id:"proj_1", client:"Vellure Perfumes", name:"Publicação do e-commerce", status:"review", progress:86, due:"2026-08-01", value:3100, description:"Revisão final, domínio, SSL e publicação." },
      { id:"proj_2", client:"Fazenda Boa Vista", name:"Sistema de gestão operacional", status:"planning", progress:18, due:"2026-09-15", value:9200, description:"Mapeamento dos módulos, perfis e banco de dados." },
      { id:"proj_3", client:"Achilles Media", name:"Achilles Command", status:"active", progress:44, due:"2026-08-18", value:0, description:"CRM, campanhas, automações e central de gestão." },
      { id:"proj_4", client:"Campbell Advocacia", name:"Landing page institucional", status:"waiting", progress:8, due:"2026-08-22", value:1500, description:"Aguardando aprovação da proposta e materiais." }
    ],
    proposals: [
      { id:"prop_1", leadId:"lead_1", client:"Campbell Advocacia", service:"Landing page", value:1500, status:"review", validUntil:"2026-08-05", createdAt:"2026-07-29" },
      { id:"prop_2", leadId:"lead_4", client:"InfoTech Patrocínio", service:"Site e SEO", value:2300, status:"sent", validUntil:"2026-08-02", createdAt:"2026-07-25" },
      { id:"prop_3", leadId:"lead_2", client:"Avenida Veículos", service:"Sistema de gestão", value:6800, status:"draft", validUntil:"2026-08-10", createdAt:"2026-07-28" }
    ],
    tasks: [
      { id:"task_1", title:"Revisar proposta Campbell", projectId:"proj_4", project:"Landing page institucional", assignee:"arthur", due:"2026-07-29", priority:"high", done:false },
      { id:"task_2", title:"Validar DNS da Vellure", projectId:"proj_1", project:"Publicação do e-commerce", assignee:"arthur", due:"2026-07-30", priority:"medium", done:false },
      { id:"task_3", title:"Mapear módulos da Fazenda Boa Vista", projectId:"proj_2", project:"Sistema de gestão operacional", assignee:"arthur", due:"2026-08-01", priority:"medium", done:false },
      { id:"task_4", title:"Publicar e-commerce da Vellure", projectId:"proj_1", project:"Publicação do e-commerce", assignee:"", due:"2026-08-01", priority:"high", done:false },
      { id:"task_5", title:"Preparar campanha de retomada", projectId:"proj_3", project:"Achilles Command", assignee:"arthur", due:"2026-07-29", priority:"low", done:true }
    ],
    team: [
      { id:"arthur", name:"Arthur", initials:"AX", role:"Direção" }
    ],
    automations: [
      { id:"auto_1", name:"Entrada de lead", description:"Valida, registra e classifica novos contatos.", active:true, executions:38, success:97, lastRun:"há 12 min", webhook:"lead-intake" },
      { id:"auto_2", name:"Qualificação comercial", description:"Analisa a necessidade e sugere a próxima pergunta.", active:true, executions:21, success:95, lastRun:"há 24 min", webhook:"lead-qualification" },
      { id:"auto_3", name:"Fila de mensagens", description:"Prepara campanhas para envio manual ou oficial.", active:true, executions:14, success:100, lastRun:"hoje, 18:20", webhook:"message-queue" },
      { id:"auto_4", name:"Follow-up programado", description:"Cria tarefas quando uma proposta fica sem resposta.", active:true, executions:46, success:98, lastRun:"hoje, 08:00", webhook:"follow-up" },
      { id:"auto_5", name:"Relatório gerencial", description:"Consolida indicadores e pontos de atenção.", active:false, executions:3, success:100, lastRun:"segunda, 08:00", webhook:"weekly-report" }
    ],
    services: [
      { id:"svc_1", name:"Landing page", basePrice:1500 },
      { id:"svc_2", name:"Site profissional", basePrice:2400 },
      { id:"svc_3", name:"Chatbot", basePrice:2800 },
      { id:"svc_4", name:"Sistema de gestão", basePrice:6500 },
      { id:"svc_5", name:"Automação de processo", basePrice:3200 }
    ],
    clients: [
      { id:"cli_1", company:"Vellure Perfumes", contact:"Mariana", phone:"5534996464646", service:"E-commerce", stage:"review", setupValue:3100, setupStatus:"partial", setupPaid:1550, monthlyValue:150, billingDay:10, closedAt:"2026-07-20", due:"2026-08-01", notes:"Falta apontar o domínio.", createdAt:"2026-07-20" },
      { id:"cli_2", company:"Fazenda Boa Vista", contact:"Marcelo", phone:"5534995353535", service:"Sistema de gestão", stage:"production", setupValue:9200, setupStatus:"pending", setupPaid:0, monthlyValue:450, billingDay:5, closedAt:"2026-07-25", due:"2026-09-15", notes:"", createdAt:"2026-07-25" }
    ],
    prospects: [],
    prospectLists: [],
    settings: {
      company:"Achilles Media",
      ownerName:"Arthur",
      notificationEmail:"contato@achillesmedia.com.br",
      whatsappNumber:"5541984991690",
      botName:"Assistente Achilles",
      businessHours:"Segunda a sexta, 8h às 18h",
      humanHandoff:"Quero falar com uma pessoa",
      assistantMode:"rules",
      supabaseConnected:false,
      aiConnected:false,
      officialWhatsappConnected:false,
      prospectingEngine:"native"
    },
    activities: [
      { id:"act_1", title:"Lead classificado", description:"Clínica Aurora recebeu score 74.", time:"há 12 min" },
      { id:"act_2", title:"Proposta atualizada", description:"Campbell Advocacia está pronta para revisão.", time:"há 1 h" },
      { id:"act_3", title:"Campanha preparada", description:"Retomada de propostas recebeu 8 contatos.", time:"há 3 h" },
      { id:"act_4", title:"Projeto avançou", description:"Vellure Perfumes chegou a 86%.", time:"ontem" }
    ]
  };

  let state = {
    route: "dashboard",
    loggedIn: sessionStorage.getItem(SESSION_KEY) === "1",
    mobileOpen: false,
    selectedConversation: "conv_1",
    inboxView: "list", // no mobile a lista e o chat dividem a mesma tela
    settingsTab: "general",
    data: loadData(),
    /* Quem está logado. Vem do Supabase Auth; em modo demonstração é o dono
       configurado. Todo cadastro e toda atividade carregam esse autor. */
    me: null,
    needsPassword: false,
    clientsView: { search: "", showCancelled: false },
    proposalsView: { showClosed: false, tab: "overview" },
    modal: null,
    assistantMessages: [],
    prospecting: { mode: "places", results: [], origin: null, query: "", city: "", state: "MG", country: "BR", radiusKm: 20, limit: 30, loading: false, view: "split", filters: { contact: [], fit: [] } },
    /* Extrator por CNAE. Vive separado de `prospecting` porque é uma etapa
       anterior: aqui se monta e revisa a prévia; só depois de importar é que
       as empresas entram na lista de captação e ganham abordagem. */
    extractor: {
      cnaes: [], states: ["MG"], cities: [],
      base: null, avisos: [],
      onlyActive: true, onlyWithPhone: true, onlyMobile: false, includeSide: false,
      foundedFrom: "", foundedTo: "", limit: 100,
      loading: false, results: [], selected: [], available: 0, searched: false,
      cnaeTerm: "", cnaeSuggestions: [], listName: ""
    }
  };

  let supabaseClient = null;
  if (!CFG.demoMode && CFG.supabaseUrl && CFG.supabaseAnonKey && window.supabase) {
    supabaseClient = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey);
  }

  async function internalApiHeaders() {
    const headers={"Content-Type":"application/json"};
    if(supabaseClient){
      try {
        const {data}=await supabaseClient.auth.getSession();
        if(data?.session?.access_token) headers.Authorization=`Bearer ${data.session.access_token}`;
      } catch {}
    }
    return headers;
  }

  function loadData() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const data = { ...structuredClone(seed), ...JSON.parse(stored) };
        if (!CFG.demoMode && !JSON.parse(stored).clients) data.clients = [];
        return data;
      }
      if (CFG.demoMode) return structuredClone(seed);
      return {
        leads: [], clients: [], prospects: [], prospectLists: [], conversations: [], campaigns: [], projects: [], proposals: [], tasks: [],
        automations: structuredClone(seed.automations), services: structuredClone(seed.services),
        settings: structuredClone(seed.settings), activities: []
      };
    } catch {
      return CFG.demoMode ? structuredClone(seed) : { leads: [], clients: [], prospects: [], prospectLists: [], conversations: [], campaigns: [], projects: [], proposals: [], tasks: [], automations: structuredClone(seed.automations), services: structuredClone(seed.services), settings: structuredClone(seed.settings), activities: [] };
    }
  }

  function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
  }

  /* Registra no feed "Atividade recente", que antes ficava congelado nos
     dados de exemplo porque nenhuma ação escrevia nele. */
  /* Agora também grava no banco com o autor, para saber quem cadastrou e
     quem mexeu em cada cliente. `entity`/`entityId` ligam a atividade ao
     registro, e é daí que sai o histórico de cada cliente. */
  function logActivity(title, description, entity = null, entityId = null) {
    if (!Array.isArray(state.data.activities)) state.data.activities = [];
    const me = currentUser();
    const act = {
      id: uid("act"), title, description,
      time: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
      at: new Date().toISOString(), createdAt: new Date().toISOString(),
      actorId: me.id, actorName: me.name, entity, entityId
    };
    state.data.activities.unshift(act);
    state.data.activities = state.data.activities.slice(0, 300);
    if (supabaseClient) {
      // insert, nunca upsert: o histórico não é reescrito.
      supabaseClient.from("activities").insert(toRemoteRecord(act, "activities"))
        .then(({ error }) => { if (error) console.warn("Falha ao registrar atividade", error); });
    }
    return act;
  }

  function currentUser() {
    if (state.me) return state.me;
    const name = state.data?.settings?.ownerName || "Arthur";
    return { id: "local", email: "", name, initials: initialsOf(name), role: "admin" };
  }

  function initialsOf(name = "") {
    const parts = String(name).trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "?";
    return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : (parts[0][1] || ""))).toUpperCase();
  }

  function nameFromEmail(email = "") {
    const local = String(email).split("@")[0] || "";
    return local ? local.charAt(0).toUpperCase() + local.slice(1) : "Usuário";
  }

  /* Lê o usuário da sessão e a equipe da organização. A equipe vira a lista
     de responsáveis (tarefas e clientes) e o nome de quem fez cada coisa. */
  async function loadIdentity() {
    if (!supabaseClient) return;
    try {
      const { data } = await supabaseClient.auth.getUser();
      const user = data?.user;
      if (!user) return;
      const { data: members } = await supabaseClient.from("organization_members").select("organization_id,user_id,role,email,display_name,created_at").order("created_at");
      const team = (members || []).map(m => {
        const name = m.display_name || nameFromEmail(m.email || (m.user_id === user.id ? user.email : ""));
        return { id: m.user_id, name, email: m.email || "", initials: initialsOf(name), role: m.role };
      });
      if (team.length) state.data.team = team;
      const mine = team.find(m => m.id === user.id);
      const name = mine?.name || user.user_metadata?.name || nameFromEmail(user.email);
      const orgId = (members || []).find(m => m.user_id === user.id)?.organization_id || null;
      state.me = { id: user.id, email: user.email, name, initials: initialsOf(name), role: mine?.role || "member", orgId };
    } catch (error) {
      console.warn("Falha ao ler o usuário", error);
    }
  }

  function personName(id, fallback = "") {
    if (!id) return fallback;
    if (state.me && state.me.id === id) return state.me.name;
    return memberName(id) || fallback;
  }

  /* No estado local a coleção é camelCase; no Postgres a tabela é snake_case.
     Só divergem quando o nome tem mais de uma palavra. */
  const REMOTE_TABLE = { prospectLists: "prospect_lists" };
  const camelToSnake = key => key.replace(/[A-Z]/g, c => "_" + c.toLowerCase());
  const snakeToCamel = key => key.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
  const remoteTable = name => REMOTE_TABLE[name] || name;

  async function syncRecord(table, record) {
    if (!supabaseClient) return;
    try {
      await supabaseClient.from(remoteTable(table)).upsert(toRemoteRecord(record, table));
    } catch (error) {
      console.warn("Falha ao sincronizar", table, error);
    }
  }

  async function removeRecord(table, id) {
    if (!supabaseClient) return;
    try {
      await supabaseClient.from(remoteTable(table)).delete().eq("id", id);
    } catch (error) {
      console.warn("Falha ao remover", table, error);
    }
  }

  async function loadRemoteData() {
    if (!supabaseClient) return;
    await loadIdentity();
    const tables = ["leads", "clients", "prospects", "prospectLists", "conversations", "campaigns", "projects", "proposals", "tasks", "automations", "services"];
    for (const table of tables) {
      const { data, error } = await supabaseClient.from(remoteTable(table)).select("*").order("created_at", { ascending: false });
      if (!error && Array.isArray(data)) state.data[table] = data.map(normalizeRemoteRecord);
    }
    const acts = await supabaseClient.from("activities").select("*").order("created_at", { ascending: false }).limit(300);
    if (!acts.error && Array.isArray(acts.data)) state.data.activities = acts.data.map(normalizeRemoteRecord).map(a => ({ ...a, at: a.at || a.createdAt }));
    saveData();
  }

  function toRemoteRecord(record, table) {
    const copy = { ...record };
    const mappings = {
      createdAt: "created_at", lastContact: "last_contact", nextAction: "next_action",
      leadId: "lead_id", validUntil: "valid_until", lastRun: "last_run", lastAt: "last_at", basePrice: "base_price",
      sourceId: "source_id", distanceKm: "distance_km", mapUrl: "map_url", googleUrl: "google_url",
      scoreBand: "score_band", scoreReasons: "score_reasons", lastEnrichedAt: "last_enriched_at", crmLeadId: "crm_lead_id",
      siteScore: "site_score", digitalScore: "digital_score", automationScore: "automation_score", recommendedService: "recommended_service",
      userRatingCount: "user_rating_count", businessStatus: "business_status", projectId: "project_id",
      approachMessage: "approach_message", approachNote: "approach_note", contactedAt: "contacted_at",
      cnaeCode: "cnae_code", foundedAt: "founded_at", phoneQuality: "phone_quality", legalName: "legal_name",
      listId: "list_id", listName: "list_name"
    };
    for (const [from, to] of Object.entries(mappings)) {
      if (Object.prototype.hasOwnProperty.call(copy, from)) { copy[to] = copy[from]; delete copy[from]; }
    }
    // Campos novos seguem a convenção sem precisar entrar na lista acima.
    for (const key of Object.keys(copy)) {
      if (/[A-Z]/.test(key)) { const snake = camelToSnake(key); if (!(snake in copy)) copy[snake] = copy[key]; delete copy[key]; }
    }

    // Só envia colunas que realmente existem no Supabase. Resultados da
    // captação carregam campos auxiliares (band, reasons, rawTags) usados
    // pela interface, mas eles não devem virar colunas acidentais no banco.
    const allowed = {
      leads:['id','organization_id','company','contact','phone','email','service','source','stage','score','value','last_contact','next_action','notes','created_at'],
      prospects:['id','organization_id','source','source_id','name','category','address','phone','whatsapp','email','website','instagram','facebook','latitude','longitude','distance_km','map_url','google_url','rating','user_rating_count','business_status','score','score_band','score_reasons','site_score','digital_score','automation_score','recommended_service','approach_message','approach_note','contacted_at','crm_lead_id','last_enriched_at','created_at','cnpj','cnae','cnae_code','founded_at','phone_quality','legal_name','city','state','list_id','list_name'],
      prospectLists:['id','organization_id','name','source','filters','total','created_at'],
      conversations:['id','organization_id','lead_id','name','company','phone','status','unread','last_at','summary','messages','created_at'],
      campaigns:['id','organization_id','name','status','audience','message','total','sent','replies','created_at'],
      projects:['id','organization_id','client','name','status','progress','due','value','description','created_at'],
      proposals:['id','organization_id','lead_id','client','service','value','status','valid_until','content','contact','phone','email','setup_installments','recurring_items','monthly_value','sent_at','client_id','notes','created_at'],
      tasks:['id','organization_id','title','project_id','project','assignee','due','priority','done','created_at'],
      automations:['id','organization_id','name','description','active','executions','success','last_run','webhook','created_at'],
      services:['id','organization_id','name','base_price','description','active','created_at'],
      clients:['id','organization_id','company','contact','phone','email','document','city','service','description','stage','setup_value','setup_status','setup_paid','setup_installments','recurring_items','vault','payments','monthly_value','billing_day','recurring_start','closed_at','due','delivered_at','site_url','owner','lead_id','proposal_id','notes','created_at'],
      activities:['id','organization_id','title','description','time_label','metadata','actor_name','entity','entity_id','created_at']
    };
    if (!allowed[table]) return copy;
    return Object.fromEntries(Object.entries(copy).filter(([key])=>allowed[table].includes(key)));
  }

  function normalizeRemoteRecord(row) {
    const copy = { ...row };
    if (row.created_at && !row.createdAt) copy.createdAt = row.created_at;
    if (row.last_contact && !row.lastContact) copy.lastContact = row.last_contact;
    if (row.next_action && !row.nextAction) copy.nextAction = row.next_action;
    if (row.lead_id && !row.leadId) copy.leadId = row.lead_id;
    if (row.valid_until && !row.validUntil) copy.validUntil = row.valid_until;
    if (row.last_run && !row.lastRun) copy.lastRun = row.last_run;
    if (row.last_at && !row.lastAt) copy.lastAt = row.last_at;
    if (row.base_price && !row.basePrice) copy.basePrice = row.base_price;
    if (row.source_id && !row.sourceId) copy.sourceId = row.source_id;
    if (row.distance_km != null && copy.distanceKm == null) copy.distanceKm = row.distance_km;
    if (row.map_url && !row.mapUrl) copy.mapUrl = row.map_url;
    if (row.google_url && !row.googleUrl) copy.googleUrl = row.google_url;
    if (row.score_band && !row.scoreBand) copy.scoreBand = row.score_band;
    if (row.score_reasons && !row.scoreReasons) copy.scoreReasons = row.score_reasons;
    if (row.site_score != null && copy.siteScore == null) copy.siteScore = row.site_score;
    if (row.digital_score != null && copy.digitalScore == null) copy.digitalScore = row.digital_score;
    if (row.automation_score != null && copy.automationScore == null) copy.automationScore = row.automation_score;
    if (row.recommended_service && !copy.recommendedService) copy.recommendedService = row.recommended_service;
    if (row.user_rating_count != null && copy.userRatingCount == null) copy.userRatingCount = row.user_rating_count;
    if (row.business_status && !copy.businessStatus) copy.businessStatus = row.business_status;
    if (row.approach_message && !copy.approachMessage) copy.approachMessage = row.approach_message;
    if (row.approach_note && !copy.approachNote) copy.approachNote = row.approach_note;
    if (row.contacted_at && !copy.contactedAt) copy.contactedAt = row.contacted_at;
    if (row.last_enriched_at && !row.lastEnrichedAt) copy.lastEnrichedAt = row.last_enriched_at;
    if (row.crm_lead_id && !row.crmLeadId) copy.crmLeadId = row.crm_lead_id;
    if (row.cnae_code && !copy.cnaeCode) copy.cnaeCode = row.cnae_code;
    if (row.founded_at && !copy.foundedAt) copy.foundedAt = row.founded_at;
    if (row.phone_quality && !copy.phoneQuality) copy.phoneQuality = row.phone_quality;
    if (row.legal_name && !copy.legalName) copy.legalName = row.legal_name;
    if (row.list_id && !copy.listId) copy.listId = row.list_id;
    if (row.list_name && !copy.listName) copy.listName = row.list_name;
    for (const [key, value] of Object.entries(row)) {
      if (key.includes("_")) { const camel = snakeToCamel(key); if (copy[camel] == null) copy[camel] = value; }
    }
    return copy;
  }

  const navSections = [
    { title:"Visão geral", items:[{id:"dashboard", label:"Dashboard", icon:"dashboard"}] },
    { title:"Comercial", items:[
      {id:"prospecting", label:"Captação", icon:"target"},
      {id:"proposals", label:"Propostas", icon:"file", badge:() => (state.data.proposals||[]).filter(p => p.status === "accepted" && !p.clientId).length}
    ]},
    { title:"Operação", items:[
      {id:"clients", label:"Clientes", icon:"briefcase", badge:() => (state.data.clients||[]).filter(c => clientIsLate(c)).length},
      {id:"projects", label:"Projetos", icon:"folder"},
      {id:"automations", label:"Integrações", icon:"bolt"},
      {id:"assistant", label:"Assistente", icon:"spark"}
    ]},
    { title:"Sistema", items:[{id:"settings", label:"Configurações", icon:"settings"}] }
  ];

  const routeInfo = {
    dashboard:["Centro de comando", "Visão geral"],
    prospecting:["Prospecção comercial", "Captação de leads"],
    leads:["Pipeline comercial", "CRM e leads"],
    messages:["Atendimento", "Conversas"],
    campaigns:["Comunicação", "Campanhas"],
    proposals:["Comercial", "Propostas enviadas"],
    clients:["Carteira", "Clientes fechados"],
    projects:["Entrega", "Projetos"],
    automations:["Infraestrutura", "Integrações"],
    assistant:["Inteligência aplicada", "Assistente"],
    settings:["Administração", "Configurações"]
  };

  function render() {
    if (state.needsPassword) return renderSetPassword();
    if (!state.loggedIn) return renderLogin();
    app.innerHTML = renderShell();
    bindShellEvents();
    renderCurrentPage();
    if (state.modal) renderModal();
  }

  function renderLogin() {
    app.innerHTML = `
      <main class="login-page">
        <section class="login-showcase">
          <div class="login-brand">
            <span class="brand-mark" role="img" aria-label="Achilles Media"></span>
            <span class="brand-rule" aria-hidden="true"></span>
            <span class="brand-sub">Command</span>
          </div>
          <div class="login-copy">
            <span class="eyebrow">Tecnologia para execução</span>
            <h1>Sua operação em um <span>único comando.</span></h1>
            <p>Captação, propostas, clientes, entregas e recebimentos em uma central privada da Achilles Media.</p>
          </div>
          <div class="login-proof">
            <div class="proof-item"><strong>1 painel</strong><span>Para toda a gestão</span></div>
            <div class="proof-item"><strong>Captação</strong><span>Motor nativo incluído</span></div>
            <div class="proof-item"><strong>R$ 0</strong><span>No modo inicial</span></div>
          </div>
        </section>
        <section class="login-panel">
          <form class="login-card" id="login-form">
            <h2>Acesse sua central</h2>
            <p>Ambiente privado para administrar a Achilles Media.</p>
            <div class="form-group">
              <label class="label" for="email">E-mail</label>
              <input class="input" id="email" name="email" type="email" autocomplete="username" value="${escapeHtml(localStorage.getItem("achilles-command-last-email") || "")}" required />
            </div>
            <div class="form-group">
              <label class="label" for="password">Senha</label>
              <input class="input" id="password" name="password" type="password" autocomplete="current-password" value="" required />
            </div>
            <button class="btn btn-primary btn-block" type="submit">${icon("lock")} Entrar no sistema</button>
            ${supabaseClient ? `<button class="btn btn-ghost btn-block btn-sm" type="button" data-action="forgot-password" style="margin-top:10px">Esqueci minha senha</button>` : ""}
            ${CFG.demoMode ? `<div class="demo-note"><strong>Modo de demonstração ativo.</strong> Os dados ficam salvos no navegador. O guia mostra como ativar Supabase Auth antes da publicação definitiva.</div>` : ""}
          </form>
        </section>
      </main>`;

    document.getElementById("login-form").addEventListener("submit", async event => {
      event.preventDefault();
      const email = event.target.email.value.trim();
      const password = event.target.password.value;
      if (supabaseClient) {
        const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
        if (error) return toast("Acesso não autorizado", error.message);
        try { localStorage.setItem("achilles-command-last-email", email); } catch {}
        await loadRemoteData();
      } else if (!email || !password) {
        return toast("Preencha os dados", "Informe e-mail e senha para continuar.");
      }
      state.loggedIn = true;
      sessionStorage.setItem(SESSION_KEY, "1");
      render();
    });

    document.querySelector('[data-action="forgot-password"]')?.addEventListener("click", async () => {
      const email = document.getElementById("email").value.trim();
      if (!email) return toast("Informe o e-mail", "Digite seu e-mail no campo acima e clique de novo.");
      const { error } = await supabaseClient.auth.resetPasswordForEmail(email, { redirectTo: location.origin + "/" });
      if (error) return toast("Não foi possível enviar", error.message);
      toast("Link enviado", `Se ${email} tiver acesso, chega um e-mail para criar a nova senha.`);
    });
  }

  /* Primeiro acesso (convite) e recuperação de senha. O Supabase devolve o
     usuário já autenticado pelo link, mas ainda sem senha definida. */
  function renderSetPassword() {
    const email = state.me?.email || "";
    app.innerHTML = `
      <main class="login-page">
        <section class="login-showcase">
          <div class="login-brand"><span class="brand-mark" role="img" aria-label="Achilles Media"></span><span class="brand-rule" aria-hidden="true"></span><span class="brand-sub">Command</span></div>
          <div class="login-copy"><span class="eyebrow">Primeiro acesso</span><h1>Crie sua <span>senha.</span></h1><p>Ela é sua e só você sabe. Depois disso, o acesso é com e-mail e senha.</p></div>
        </section>
        <section class="login-panel">
          <form class="login-card" id="password-form">
            <h2>Definir senha</h2>
            <p>${email ? escapeHtml(email) : "Escolha uma senha com pelo menos 8 caracteres."}</p>
            <div class="form-group"><label class="label" for="new-password">Nova senha</label><input class="input" id="new-password" name="password" type="password" autocomplete="new-password" minlength="8" required /></div>
            <div class="form-group"><label class="label" for="new-password-2">Repita a senha</label><input class="input" id="new-password-2" name="password2" type="password" autocomplete="new-password" minlength="8" required /></div>
            <button class="btn btn-primary btn-block" type="submit">${icon("lock")} Salvar e entrar</button>
          </form>
        </section>
      </main>`;
    document.getElementById("password-form").addEventListener("submit", async event => {
      event.preventDefault();
      const password = event.target.password.value;
      if (password.length < 8) return toast("Senha curta", "Use pelo menos 8 caracteres.");
      if (password !== event.target.password2.value) return toast("Senhas diferentes", "As duas senhas precisam ser iguais.");
      const { error } = await supabaseClient.auth.updateUser({ password });
      if (error) return toast("Não foi possível salvar", error.message);
      history.replaceState(null, "", location.pathname);
      state.needsPassword = false;
      await loadRemoteData();
      state.loggedIn = true;
      sessionStorage.setItem(SESSION_KEY, "1");
      logActivity("Primeiro acesso", `${currentUser().name} definiu a senha e entrou no sistema.`);
      render();
    });
  }

  function renderShell() {
    const [kicker, title] = routeInfo[state.route] || routeInfo.dashboard;
    return `
      <div class="mobile-overlay ${state.mobileOpen ? "show" : ""}" id="mobile-overlay"></div>
      <div class="app-shell">
        <aside class="sidebar ${state.mobileOpen ? "open" : ""}" id="sidebar">
          <div class="brand"><span class="brand-mark" role="img" aria-label="Achilles Media"></span><span class="brand-rule" aria-hidden="true"></span><span class="brand-sub">Command</span></div>
          ${navSections.map(section => `<div class="nav-title">${section.title}</div><nav class="nav-list">${section.items.map(item => `<button class="nav-item ${state.route===item.id?"active":""}" data-route="${item.id}">${icon(item.icon)}<span>${item.label}</span>${item.badge && item.badge() ? `<span class="nav-badge">${item.badge()}</span>` : ""}</button>`).join("")}</nav>`).join("")}
          <div class="sidebar-bottom">
            <div class="status-card"><div class="status-row"><strong>Modo gratuito</strong><span class="status-dot"></span></div><p>Webapp ativo. Captação já incluída; Supabase, Claude e WhatsApp oficial podem ser ativados por etapas.</p></div>
          </div>
        </aside>
        <main class="main">
          <header class="topbar">
            <div class="topbar-left">
              <button class="icon-btn mobile-menu" id="mobile-menu" aria-label="Abrir menu">${icon("menu")}</button>
              <div><div class="page-kicker">${kicker}</div><h1 class="page-title">${title}</h1></div>
            </div>
            <div class="top-actions">
              <button class="btn btn-secondary btn-sm quick-lead-btn" data-action="quick-lead" aria-label="Nova proposta">${icon("plus")}<span class="quick-lead-label"> Nova proposta</span></button>
              <button class="icon-btn" data-action="notifications" aria-label="Notificações">${icon("bell")}</button>
              <button class="avatar-btn" data-action="profile" title="${escapeHtml(currentUser().email || currentUser().name)}"><span class="avatar">${escapeHtml(currentUser().initials)}</span><span class="avatar-name">${escapeHtml(currentUser().name)}</span></button>
            </div>
          </header>
          <section class="content" id="page-content"></section>
        </main>
      </div>
      <div class="toast-stack" id="toast-stack"></div>`;
  }

  function bindShellEvents() {
    document.querySelectorAll("[data-route]").forEach(button => button.addEventListener("click", () => {
      state.route = button.dataset.route;
      state.mobileOpen = false;
      render();
    }));
    document.getElementById("mobile-menu")?.addEventListener("click", () => { state.mobileOpen = !state.mobileOpen; render(); });
    document.getElementById("mobile-overlay")?.addEventListener("click", () => { state.mobileOpen = false; render(); });
    document.querySelector('[data-action="quick-lead"]')?.addEventListener("click", () => openModal("proposal"));
    document.querySelector('[data-action="notifications"]')?.addEventListener("click", () => toast("Tudo sob controle", "Você possui 3 pontos para revisar hoje."));
    document.querySelector('[data-action="profile"]')?.addEventListener("click", () => {
      state.route = "settings"; state.settingsTab = "access"; render();
    });
  }

  function renderCurrentPage() {
    const content = document.getElementById("page-content");
    const pages = { dashboard:dashboardPage, clients:clientsPage, prospecting:prospectingPage, proposals:proposalsPage, projects:projectsPage, automations:automationsPage, assistant:assistantPage, settings:settingsPage };
    content.innerHTML = (pages[state.route] || dashboardPage)();
    bindPageEvents();
  }

  function metric(iconName, label, value, change, description, down=false) {
    return `<article class="card metric-card"><div class="metric-top"><span class="metric-icon">${icon(iconName)}</span><span class="metric-change ${down?"down":""}">${change}</span></div><div class="metric-value">${value}</div><div class="metric-label">${label} · ${description}</div></article>`;
  }

  function renderChart() {
    return `<div class="chart-wrap"><svg class="chart-svg" viewBox="0 0 720 220" preserveAspectRatio="none"><defs><linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9a241" stop-opacity=".26"/><stop offset="1" stop-color="#c9a241" stop-opacity="0"/></linearGradient></defs>${[30,75,120,165,210].map(y=>`<line x1="10" y1="${y}" x2="710" y2="${y}" class="chart-grid-line"/>`).join("")}<path class="chart-area" d="M20 180 C80 170,100 130,150 145 S240 105,280 115 S370 68,420 85 S510 42,560 67 S650 25,700 38 L700 210 L20 210 Z"/><path class="chart-line" d="M20 180 C80 170,100 130,150 145 S240 105,280 115 S370 68,420 85 S510 42,560 67 S650 25,700 38"/>${["Semana 1","Semana 2","Semana 3","Semana 4","Semana 5","Semana 6","Hoje"].map((l,i)=>`<text x="${20+i*113}" y="218" class="chart-label">${l}</text>`).join("")}</svg></div>`;
  }

  function pipelineSummary() {
    const stages = [{id:"new",label:"Novos"},{id:"diagnosis",label:"Diagnóstico"},{id:"proposal",label:"Proposta"},{id:"negotiation",label:"Negociação"},{id:"won",label:"Fechados"}];
    const max = Math.max(...stages.map(s=>state.data.leads.filter(l=>l.stage===s.id).length),1);
    return stages.map(s=>{const count=state.data.leads.filter(l=>l.stage===s.id).length; return `<div style="margin-top:14px"><div class="flex justify-between"><span style="font-size:11px">${s.label}</span><strong style="font-size:11px">${count}</strong></div><div class="progress" style="margin-top:7px"><span style="width:${count/max*100}%"></span></div></div>`}).join("");
  }

  function memberName(id) {
    const m = (state.data.team || []).find(x => x.id === id);
    return m ? m.name : "";
  }

  function taskItem(t) {
    const who = memberName(t.assignee);
    const late = !t.done && t.due < todayISO();
    return `<div class="task-item"><button class="switch ${t.done?"on":""}" style="width:24px;height:24px;flex:0 0 auto" data-task-toggle="${t.id}" aria-label="Alternar tarefa"></button><div class="task-content"><strong style="${t.done?"text-decoration:line-through;color:var(--muted)":""}">${escapeHtml(t.title)}</strong><p>${escapeHtml(t.project||"Sem projeto")} · <span class="${late?"text-danger":""}">${shortDate(t.due)}${late?" · atrasada":""}</span></p></div>${who?`<span class="tag" title="Responsável">${escapeHtml(who)}</span>`:`<span class="tag warning" title="Sem responsável">A designar</span>`}<span class="tag ${t.priority==="high"?"danger":t.priority==="medium"?"warning":""}">${t.priority==="high"?"Alta":t.priority==="medium"?"Média":"Baixa"}</span></div>`;
  }


  const PROSPECT_MODES = [
    ['places', 'Google Maps', 'map', 'Empresas com perfil no Google, com nota e avaliações.'],
    ['cnae', 'CNAE / Receita', 'database', 'Empresas do cadastro da Receita, filtradas por CNAE, estado e abertura.']
  ];

  function prospectingPage() {
    const mode = state.prospecting.mode === 'cnae' ? 'cnae' : 'places';
    return `<div class="prospecting-layout">
      <div class="prospect-mode-switch" role="tablist" aria-label="Origem da busca">
        ${PROSPECT_MODES.map(([id, label, ic, hint]) => `<button type="button" class="prospect-mode ${mode===id?'active':''}" data-prospect-mode="${id}" role="tab" aria-selected="${mode===id?'true':'false'}" title="${escapeHtml(hint)}">${icon(ic,15)} <span>${label}</span></button>`).join('')}
      </div>
      ${mode === 'cnae' ? extractorSection() : placesSection()}
      ${filaPainel()}
      ${prospectBridge(prospectsParaFila())}
    </div>`;
  }

  /* O que a extensão vê como fila. Na aba do Google é a lista visível; na do
     extrator são os selecionados da prévia, porque lá abordagem e WhatsApp já
     funcionam antes de importar, e a fila precisa funcionar junto. Sem isto a
     barra da extensão nunca aparecia enquanto você estava no extrator. */
  function prospectsParaFila() {
    if (state.prospecting.mode !== 'cnae') return visibleProspects();
    const x = state.extractor;
    return (x.results || []).filter(r => x.selected.includes(r.id));
  }

  /* --- fila de abordagem ----------------------------------------------------
     A barra da fila é desenhada pela extensão, não pelo Command. Quem não a
     tem instalada via a aba sem barra nenhuma e sem explicação, sem saber se
     faltava instalar, faltava recarregar, ou se a lista é que estava vazia.
     Este bloco responde as três coisas. */
  function filaPainel() {
    const fila = prospectsParaFila();
    const prontos = fila.filter(p => whatsappDigits(p) && !p.contactedAt).length;
    const total = fila.length;
    const versao = document.documentElement.getAttribute('data-achilles-prospecta');
    const noExtrator = state.prospecting.mode === 'cnae';

    if (!versao) {
      return `<section class="card card-pad fila-painel sem-extensao">
        <div class="card-head"><div><h3 class="card-title">${icon('send',15)} Fila de abordagem</h3><p class="card-subtitle">A extensão Achilles Prospecta não foi detectada neste navegador.</p></div></div>
        <p class="fila-texto">É ela que monta a fila e abre as conversas no WhatsApp Web. Sem ela, os botões de WhatsApp dos cards continuam funcionando, um contato por vez.</p>
        <ol class="fila-passos">
          <li>Abra <span class="mono">chrome://extensions</span> e ligue o <strong>Modo do desenvolvedor</strong>.</li>
          <li>Clique em <strong>Carregar sem compactação</strong> e escolha a pasta <span class="mono">prospecta</span> do projeto.</li>
          <li>Recarregue esta página.</li>
        </ol>
        <p class="fila-texto text-muted">Se você já instalou, ela provavelmente precisa ser recarregada: use o botão de atualizar no cartão dela, em <span class="mono">chrome://extensions</span>.</p>
      </section>`;
    }

    const ondeEsta = `A barra da fila está no <strong>canto inferior direito</strong> desta tela, com <strong>Revisar uma a uma</strong> e <strong>Disparo automático</strong>. Os dois abrem o <strong>Montar disparo</strong>, onde você escolhe a mensagem: a abordagem do Command ou roteiros seus, com variáveis, anexos e teste A/B.`;
    const deOnde = noExtrator
      ? 'Ela segue os contatos que você marcou na prévia.'
      : 'Ela segue a lista que está na tela, com os filtros aplicados.';
    const semTelefone = noExtrator
      ? 'Marque contatos com telefone na prévia.'
      : 'Ajuste os filtros de contato.';
    const semLista = noExtrator
      ? 'Marque contatos na prévia para montar a fila.'
      : 'Faça uma busca para montar a fila.';

    let corpo;
    if (!total) corpo = semLista;
    else if (!prontos) corpo = `Nenhum dos ${total} contatos desta lista tem telefone que abra conversa, então a fila está vazia. ${semTelefone}`;
    else corpo = `${ondeEsta} ${deOnde}`;

    return `<section class="card card-pad fila-painel">
      <div class="card-head"><div><h3 class="card-title">${icon('send',15)} Fila de abordagem</h3><p class="card-subtitle">Extensão Achilles Prospecta ${escapeHtml(versao)} ativa.</p></div><span class="tag ${prontos?'gold':''}">${prontos} ${prontos===1?'pronto':'prontos'}</span></div>
      <p class="fila-texto">${corpo}</p>
    </section>`;
  }

  function placesSection() {
    const p = state.prospecting;
    const all = p.results || [];
    const results = visibleProspects();
    const high = all.filter(x => Number(x.score||0) >= 75).length;
    const contactable = all.filter(x => whatsappDigits(x)).length;
    return `
      <section class="card prospect-search-panel">
        <div class="card-head"><div><h3 class="card-title">Caça-cliente Achilles</h3><p class="card-subtitle">Busque empresas locais, priorize oportunidades e prepare abordagens sem sair do Command.</p></div><span class="tag gold">Google Places</span></div>
        <form id="prospect-search-form" class="prospect-form">
          <div class="form-group"><label class="label">Segmento</label><input class="input" name="query" value="${escapeHtml(p.query)}" placeholder="Ex.: clínicas, contabilidades, academias" required /></div>
          <div class="form-group"><label class="label">Cidade</label><input class="input" name="city" value="${escapeHtml(p.city)}" placeholder="Ex.: Uberaba" required /></div>
          <div class="form-group small"><label class="label">${p.country==='BR'?'UF':'Estado'}</label><input class="input" name="state" value="${escapeHtml(p.state)}" maxlength="${p.country==='BR'?'2':'40'}" /></div>
          <div class="form-group"><label class="label">País</label><select class="select" name="country">${(paisesCatalogo||[PAIS_PADRAO]).map(x=>`<option value="${x.codigo}" ${p.country===x.codigo?'selected':''}>${escapeHtml(x.nome)}</option>`).join('')}</select></div>
          <div class="form-group small"><label class="label">Raio</label><select class="select" name="radiusKm">${[5,10,20,30,50].map(v=>`<option value="${v}" ${Number(p.radiusKm)===v?"selected":""}>${v} km</option>`).join("")}</select></div>
          <div class="form-group small"><label class="label">Limite</label><select class="select" name="limit">${[10,20,30,50,60].map(v=>`<option value="${v}" ${Number(p.limit)===v?"selected":""}>${v}</option>`).join("")}</select></div>
          <button class="btn btn-primary prospect-search-btn" type="submit" ${p.loading?'disabled':''}>${p.loading?icon('refresh'):icon('search')} ${p.loading?'Buscando...':'Buscar leads'}</button>
        </form>
        <div class="prospect-help">${p.country==='BR'
          ? 'Sem Docker. A busca usa Google Places pelo backend do Achilles Command; telefone, site, avaliações e score chegam organizados para prospecção.'
          : `Busca em ${escapeHtml(paisPorCodigo(p.country).nome)}. Fora do Brasil o formato do número <strong>não diz se é celular</strong>, então o WhatsApp não está confirmado. A abordagem sai em ${escapeHtml({pt:'português',en:'inglês',es:'espanhol'}[paisPorCodigo(p.country).idioma] || 'inglês')}, focada em site e landing page, com o protótipo como convite.`}</div>
      </section>
      ${p.loading ? `<div class="card prospect-loading"><span class="spinner"></span><strong>Buscando empresas e organizando oportunidades...</strong><span>Consultando estabelecimentos e sinais comerciais do Google Places.</span></div>` : ''}
      ${all.length ? `<div class="grid grid-3 prospect-metrics">${metric('target','Encontrados',all.length,'Busca atual','Empresas localizadas')}${metric('trend','Alta oportunidade',high,'Score ≥ 75','Prioridade Achilles')}${metric('phone','No WhatsApp',contactable,'Abordagem direta','Celular publicado no Google')}</div>
      ${prospectFilterBar(all)}
      <div class="toolbar prospect-toolbar"><div class="toolbar-left"><strong>${escapeHtml(p.query)} em ${escapeHtml(p.city)}${p.state?`, ${escapeHtml(p.state)}`:''}</strong><span class="text-muted">${results.length===all.length?'Ordenado por oportunidade e contato':`${results.length} de ${all.length} após os filtros`}</span></div><div class="toolbar-right"><button class="btn btn-secondary btn-sm" data-action="export-prospects">${icon('download')} CSV</button><button class="btn btn-secondary btn-sm" data-action="toggle-prospect-view">${icon('map')} ${p.view==='list'?'Mostrar mapa':'Ocultar mapa'}</button></div></div>
      ${results.length ? `<div class="prospect-results ${p.view==='list'?'list-only':''}">
        <section class="prospect-list">${results.map(prospectCard).join('')}</section>
        ${p.view==='list'?'':`<aside class="card prospect-map-wrap"><div id="prospect-map" class="prospect-map"></div><div class="prospect-map-note">Mapa de apoio: OpenStreetMap · dados comerciais: Google Places</div></aside>`}
      </div>` : `<div class="empty-state card">${icon('filter',34)}<h3>Nenhuma empresa passa nos filtros atuais</h3><p>A busca trouxe ${all.length} ${all.length===1?'empresa':'empresas'}, mas os filtros de contato e encaixe deixaram a lista vazia. Remova um filtro para voltar a ver os resultados.</p><button class="btn btn-secondary btn-sm" data-action="clear-prospect-filters" style="margin-top:16px">${icon('close',13)} Limpar filtros</button></div>`}`
      : (!p.loading && p.query ? `<div class="empty-state card">${icon('target',34)}<h3>Nenhum resultado nessa busca</h3><p>Tente aumentar o raio ou usar um segmento mais amplo, como “clínicas” em vez de uma especialidade muito específica.</p></div>` : `<div class="empty-state card">${icon('target',34)}<h3>Comece por um segmento e uma cidade</h3><p>Exemplo: “clínicas” em “Uberaba”. Os resultados já chegam com contato disponível, score e atalhos de abordagem.</p></div>`)}`;
  }


  /* ==========================================================================
     Extrator por CNAE

     A busca do Google Maps encontra quem tem perfil público; o extrator
     encontra quem existe no cadastro da Receita. São recortes diferentes do
     mesmo mercado, então as duas convivem na mesma aba.

     O fluxo é deliberadamente em duas etapas: extrair -> revisar -> nomear ->
     importar. Nada entra na captação sem você confirmar, e importar não
     dispara mensagem nenhuma.
     ========================================================================== */

  const UFS = [
    ['AC','Acre'],['AL','Alagoas'],['AP','Amapá'],['AM','Amazonas'],['BA','Bahia'],['CE','Ceará'],
    ['DF','Distrito Federal'],['ES','Espírito Santo'],['GO','Goiás'],['MA','Maranhão'],['MT','Mato Grosso'],
    ['MS','Mato Grosso do Sul'],['MG','Minas Gerais'],['PA','Pará'],['PB','Paraíba'],['PR','Paraná'],
    ['PE','Pernambuco'],['PI','Piauí'],['RJ','Rio de Janeiro'],['RN','Rio Grande do Norte'],
    ['RS','Rio Grande do Sul'],['RO','Rondônia'],['RR','Roraima'],['SC','Santa Catarina'],
    ['SP','São Paulo'],['SE','Sergipe'],['TO','Tocantins']
  ];

  /* O cadastro da Receita guarda só 8 dígitos de telefone: o 9º dígito do
     celular não existe na fonte, e as APIs pagas devolvem o mesmo número
     truncado. Um número começando com 6 a 9 era celular na numeração antiga,
     então dá para reconstruir; mas é inferência, e o rótulo diz isso. */
  const PHONE_QUALITY = {
    mobile:       { label: 'Celular · candidato a WhatsApp', tag: 'whatsapp' },
    mobile_guess: { label: 'Provável celular · 9º dígito reconstruído', tag: 'whatsapp' },
    landline:     { label: 'Fixo · não abre WhatsApp', tag: 'warning' },
    partial:      { label: 'Telefone incompleto', tag: 'warning' },
    none:         { label: 'Sem telefone', tag: 'danger' }
  };

  const ABORDAVEL = new Set(['mobile', 'mobile_guess']);
  const podeAbordar = r => ABORDAVEL.has(r?.phoneQuality);

  const fold = v => String(v||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().trim();

  /* --- catálogo de CNAEs ---------------------------------------------------
     assets/cnae.json tem as 1.332 subclasses da CNAE 2.3 do IBGE, geradas por
     tools/gerar-cnae.mjs. É a base inteira, não uma lista de nichos: você
     digita "pet", "oficina" ou "clínica" e as sugestões saem daí. */
  let cnaeCatalog = null;
  let cnaeCatalogPromise = null;

  function loadCnaeCatalog() {
    if (cnaeCatalog) return Promise.resolve(cnaeCatalog);
    if (!cnaeCatalogPromise) {
      cnaeCatalogPromise = fetch('/assets/cnae.json')
        .then(r => r.ok ? r.json() : Promise.reject(new Error('catálogo indisponível')))
        .then(d => { cnaeCatalog = d.subclasses || []; return cnaeCatalog; })
        .catch(() => { cnaeCatalogPromise = null; return []; });
    }
    return cnaeCatalogPromise;
  }

  /* A descrição oficial é jurídica: "clínica" aparece em 2 das 1.332
     subclasses e "pet shop" em nenhuma. Por isso a busca olha três coisas:
     o código, a descrição e os apelidos populares gravados no catálogo, e
     ainda aceita termos soltos ("oficina moto"), exigindo que todos apareçam
     em algum desses campos. */
  function searchCnae(term) {
    const q = fold(term);
    if (!cnaeCatalog || q.length < 2) return [];
    const digits = q.replace(/\D/g, '');
    const byCode = digits.length >= 2 && digits === q.replace(/\s/g, '');
    const tokens = q.split(/\s+/).filter(Boolean);
    const chosen = new Set(state.extractor.cnaes.map(c => c.id));
    const scored = [];

    for (const row of cnaeCatalog) {
      if (chosen.has(row.id)) continue;
      if (byCode && row.id.startsWith(digits)) { scored.push([0, row]); continue; }

      const d = fold(row.d);
      const alias = fold(row.a || '');
      const haystack = `${d} ${fold(row.s)} ${alias}`;

      if (alias && (alias === q || alias.split(' ').includes(q) || alias.includes(q))) scored.push([1, row]);
      else if (d.startsWith(q)) scored.push([2, row]);
      else if (d.includes(q)) scored.push([3, row]);
      else if (tokens.length > 1 && tokens.every(t => haystack.includes(t))) scored.push([4, row]);
      else if (fold(row.s).includes(q)) scored.push([5, row]);
    }

    return scored
      .sort((a, b) => a[0] - b[0] || a[1].d.localeCompare(b[1].d, 'pt-BR'))
      .slice(0, 40)
      .map(x => x[1]);
  }

  /* --- municípios ----------------------------------------------------------
     Sugestão vem do IBGE, que permite chamada direta do navegador. Se o IBGE
     não responder, o campo continua aceitando texto livre, quem resolve o
     nome para código é a Function, que consulta o IBGE pelo servidor. */
  const municipalityCache = new Map();

  async function municipalitiesOf(uf) {
    if (municipalityCache.has(uf)) return municipalityCache.get(uf);
    try {
      const res = await fetch(`https://servicodados.ibge.gov.br/api/v1/localidades/estados/${encodeURIComponent(uf)}/municipios`);
      const data = await res.json();
      const list = Array.isArray(data) ? data.map(m => String(m.nome)) : [];
      if (list.length) municipalityCache.set(uf, list);
      return list;
    } catch { return []; }
  }

  async function searchCities(term) {
    const q = fold(term);
    if (q.length < 2) return [];
    const chosen = new Set(state.extractor.cities.map(fold));
    const out = [];
    for (const uf of state.extractor.states) {
      for (const name of await municipalitiesOf(uf)) {
        if (chosen.has(fold(name))) continue;
        if (fold(name).startsWith(q)) out.push({ name, uf, rank: 0 });
        else if (fold(name).includes(q)) out.push({ name, uf, rank: 1 });
      }
    }
    return out.sort((a, b) => a.rank - b.rank || a.name.localeCompare(b.name, 'pt-BR')).slice(0, 25);
  }

  /* --- telas ---------------------------------------------------------------- */

  function extractorSection() {
    const x = state.extractor;
    const selected = x.results.filter(r => x.selected.includes(r.id));
    const withPhone = selected.filter(r => r.phoneQuality !== 'none').length;
    return `
      <section class="card prospect-search-panel extractor-panel">
        <div class="card-head"><div><h3 class="card-title">Extrator por CNAE</h3><p class="card-subtitle">Monte listas a partir do cadastro público da Receita Federal. A busca só mostra a prévia e nada é enviado.</p></div><span class="tag gold">Receita Federal</span></div>

        <div class="extractor-form">
          <div class="form-group span-2">
            <label class="label" for="cnae-term">CNAE ou atividade</label>
            <div class="chip-field">
              <div class="chip-list" id="cnae-chips">${cnaeChips()}</div>
              <input class="input" id="cnae-term" autocomplete="off" placeholder="Digite clínica, oficina, pet shop, restaurante ou o código" />
              <div class="suggest-box" id="cnae-suggestions" hidden></div>
            </div>
            <small class="field-hint">Marque quantos quiser. Busca a base completa da CNAE 2.3 do IBGE.</small>
          </div>

          <div class="form-group">
            <label class="label" for="uf-term">Estados</label>
            <div class="chip-field">
              <div class="chip-list" id="uf-chips">${ufChips()}</div>
              <input class="input" id="uf-term" autocomplete="off" placeholder="Sigla ou nome" />
              <div class="suggest-box" id="uf-suggestions" hidden></div>
            </div>
          </div>

          <div class="form-group">
            <label class="label" for="city-term">Cidades <span class="text-muted">(opcional)</span></label>
            <div class="chip-field">
              <div class="chip-list" id="city-chips">${cityChips()}</div>
              <input class="input" id="city-term" autocomplete="off" placeholder="${x.states.length ? 'Refine por cidade' : 'Escolha um estado antes'}" ${x.states.length?'':'disabled'} />
              <div class="suggest-box" id="city-suggestions" hidden></div>
            </div>
            <small class="field-hint">Sem cidade, a busca cobre o estado inteiro.</small>
          </div>

          <div class="form-group"><label class="label" for="founded-from">Aberta a partir de</label><input class="input" type="date" id="founded-from" value="${escapeHtml(x.foundedFrom)}" /></div>
          <div class="form-group"><label class="label" for="founded-to">Aberta até</label><input class="input" type="date" id="founded-to" value="${escapeHtml(x.foundedTo)}" /></div>
          <div class="form-group small"><label class="label" for="extractor-limit">Limite</label><select class="select" id="extractor-limit">${[50,100,200,300,500].map(v=>`<option value="${v}" ${Number(x.limit)===v?'selected':''}>${v}</option>`).join('')}</select></div>
        </div>

        <div class="extractor-toggles">
          ${extractorToggle('onlyActive','Somente empresas ativas')}
          ${extractorToggle('onlyWithPhone','Somente com telefone')}
          ${extractorToggle('onlyMobile','Somente prováveis celulares')}
          ${extractorToggle('includeSide','Incluir CNAE secundário')}
        </div>

        <div class="extractor-actions">
          <button class="btn btn-primary" id="extractor-run" ${x.loading||!x.cnaes.length||!x.states.length?'disabled':''}>${x.loading?icon('refresh'):icon('search')} ${x.loading?'Extraindo...':'Buscar empresas'}</button>
          ${x.results.length?`<button class="btn btn-ghost btn-sm" data-action="extractor-reset">${icon('close',13)} Limpar prévia</button>`:''}
        </div>
        <div class="prospect-help">O cadastro da Receita guarda o telefone com <strong>8 dígitos</strong>: o 9º dígito do celular não existe na fonte. Quando o número começa com 6 a 9, ele era celular na numeração antiga e o 9 é recolocado na frente. É uma <strong>inferência</strong>, não confirmação de que existe WhatsApp ali. Confirme antes de tratar como contato certo.</div>
      </section>

      ${extractorBaseBar()}

      ${x.loading ? `<div class="card prospect-loading"><span class="spinner"></span><strong>Consultando o cadastro de CNPJ...</strong><span>Filtrando por CNAE, estado e período de abertura.</span></div>` : ''}

      ${x.results.length ? `
        <div class="grid grid-3 prospect-metrics">
          ${metric('database','Na prévia',x.results.length,x.available>x.results.length?`de ${x.available.toLocaleString('pt-BR')} disponíveis`:'Resultado completo','Empresas extraídas')}
          ${metric('check','Selecionadas',selected.length,`${withPhone} com telefone`,'Entram na lista')}
          ${metric('phone','Candidatos a WhatsApp',x.results.filter(podeAbordar).length,'Provável celular','Confirme antes de tratar como certo')}
        </div>
        ${extractorPreview()}
        ${extractorImportBar(selected, withPhone)}
      ` : (x.searched && !x.loading
        ? `<div class="empty-state card">${icon('filter',34)}<h3>Nenhuma empresa com esses filtros</h3><p>Tente remover a cidade para buscar o estado inteiro, ampliar o período de abertura ou desmarcar “somente celular”.</p></div>`
        : (!x.loading ? `<div class="empty-state card">${icon('database',34)}<h3>Escolha um CNAE e um estado</h3><p>Exemplo: “Atividade médica ambulatorial” em MG, abertas nos últimos 3 anos e com telefone. A prévia aparece aqui para você revisar antes de importar.</p></div>` : ''))}

      ${extractorLists()}`;
  }

  /* A base própria cobre um recorte, não o Brasil inteiro. Dizer qual é o
     recorte evita o pior mal-entendido possível aqui: achar que "nenhum
     resultado" significa que não existe empresa, quando significa que aquele
     estado ou CNAE não foi carregado. */
  function extractorBaseBar() {
    const x = state.extractor;
    const avisos = (x.avisos || []).map(a => `<div class="extractor-aviso">${icon('filter',13)} ${escapeHtml(a)}</div>`).join('');
    if (!x.base) return avisos;
    const { competencia, ufs = [], total = 0 } = x.base;
    return `<div class="extractor-base-bar">
      <span>${icon('database',13)} Base própria · <strong>${escapeHtml((ufs || []).join(', ') || 'não informado')}</strong> · ${Number(total).toLocaleString('pt-BR')} empresas · dados de ${escapeHtml(competencia || 'não informado')}</span>
    </div>${avisos}`;
  }

  function extractorToggle(key, label) {
    const on = !!state.extractor[key];
    return `<label class="extractor-toggle"><button type="button" class="switch ${on?'on':''}" data-extractor-toggle="${key}" role="switch" aria-checked="${on?'true':'false'}" aria-label="${escapeHtml(label)}"></button><span>${escapeHtml(label)}</span></label>`;
  }

  function cnaeChips() {
    return state.extractor.cnaes.map(c =>
      `<span class="chip" title="${escapeHtml(c.d)}">${escapeHtml(c.id)} · ${escapeHtml(c.d)}<button type="button" data-chip-remove="cnae" data-chip-value="${escapeHtml(c.id)}" aria-label="Remover ${escapeHtml(c.d)}">${icon('close',11)}</button></span>`).join('');
  }

  function ufChips() {
    return state.extractor.states.map(uf =>
      `<span class="chip">${escapeHtml(uf)}<button type="button" data-chip-remove="uf" data-chip-value="${escapeHtml(uf)}" aria-label="Remover ${escapeHtml(uf)}">${icon('close',11)}</button></span>`).join('');
  }

  function cityChips() {
    return state.extractor.cities.map(city =>
      `<span class="chip">${escapeHtml(city)}<button type="button" data-chip-remove="city" data-chip-value="${escapeHtml(city)}" aria-label="Remover ${escapeHtml(city)}">${icon('close',11)}</button></span>`).join('');
  }

  /* Colunas da prévia: só o que ajuda a decidir se vale abordar. CNPJ, score
     e qualidade do telefone ficam visíveis; id interno e payload, não. */
  function extractorPreview() {
    const x = state.extractor;
    const todas = x.results.length && x.selected.length === x.results.length;
    return `<div class="card extractor-preview">
      <div class="toolbar">
        <div class="toolbar-left"><strong>Prévia da extração</strong><span class="text-muted">Abordagem e WhatsApp já funcionam aqui. Desmarque quem não entra na lista.</span></div>
        <div class="toolbar-right">
          <label class="extractor-select-all"><input type="checkbox" id="extractor-select-all" ${todas?'checked':''} /> Todas</label>
          <button class="btn btn-ghost btn-sm" data-action="extractor-select-phone">${icon('phone',13)} Só com celular</button>
          <button class="btn btn-secondary btn-sm" data-action="extractor-export">${icon('download',13)} CSV</button>
        </div>
      </div>
      <div class="prospect-list extractor-cards">${x.results.map(r => prospectCard(r, true)).join('')}</div>
    </div>`;
  }

  function extractorImportBar(selected, withPhone) {
    const x = state.extractor;
    const ready = withPhone > 0;
    return `<div class="card extractor-import">
      <div class="form-group"><label class="label" for="extractor-list-name">Nome da lista</label><input class="input" id="extractor-list-name" value="${escapeHtml(x.listName)}" placeholder="${escapeHtml(suggestedListName())}" maxlength="80" /></div>
      <div class="extractor-import-info">
        <strong>${selected.length} ${selected.length===1?'empresa selecionada':'empresas selecionadas'}</strong>
        <span class="text-muted">${withPhone} com telefone. Só essas entram na captação. Importar não envia mensagem nenhuma.</span>
      </div>
      <button class="btn btn-primary" data-action="extractor-import" ${ready?'':'disabled'} title="${ready?'':'Selecione pelo menos uma empresa com telefone'}">${icon('upload')} Importar para a captação</button>
    </div>`;
  }

  function extractorLists() {
    const lists = state.data.prospectLists || [];
    if (!lists.length) return '';
    return `<section class="card card-pad extractor-lists">
      <div class="card-head"><div><h3 class="card-title">Listas importadas</h3><p class="card-subtitle">Cada importação vira uma lista. Abrir carrega a lista na captação, com abordagem e WhatsApp.</p></div></div>
      ${lists.map(list => {
        const items = state.data.prospects.filter(p => p.listId === list.id);
        const contacted = items.filter(p => p.contactedAt).length;
        const inCrm = items.filter(p => p.crmLeadId).length;
        return `<div class="list-row">
          <div class="list-row-main"><strong>${escapeHtml(list.name)}</strong><span class="text-muted">${escapeHtml(list.source || 'Extrator por CNAE')} · ${shortDate(list.createdAt)}</span></div>
          <div class="list-row-stats"><span>${items.length} ${items.length===1?'contato':'contatos'}</span><span>${contacted} abordados</span><span>${inCrm} no CRM</span></div>
          <div class="list-row-actions">
            <button class="btn btn-secondary btn-sm" data-action="open-list" data-list="${escapeHtml(list.id)}">${icon('target',13)} Abrir na captação</button>
            <button class="btn btn-ghost btn-sm" data-action="delete-list" data-list="${escapeHtml(list.id)}">${icon('trash',13)} Excluir</button>
          </div>
        </div>`;
      }).join('')}
    </section>`;
  }

  function formatCnpj(v = '') {
    const d = String(v).replace(/\D/g, '');
    return d.length === 14 ? `${d.slice(0,2)}.${d.slice(2,5)}.${d.slice(5,8)}/${d.slice(8,12)}-${d.slice(12)}` : v;
  }

  function formatPhone(v = '') {
    const d = String(v).replace(/\D/g, '').replace(/^55/, '');
    if (d.length === 11) return `(${d.slice(0,2)}) ${d.slice(2,7)}-${d.slice(7)}`;
    if (d.length === 10) return `(${d.slice(0,2)}) ${d.slice(2,6)}-${d.slice(6)}`;
    return v;
  }

  function suggestedListName() {
    const x = state.extractor;
    const what = x.cnaes[0]?.d || 'Empresas';
    const where = x.cities[0] || x.states.join('/') || 'Brasil';
    return `${what} · ${where} · ${todayISO()}`;
  }

  /* --- busca ---------------------------------------------------------------- */

  async function runExtractor() {
    const x = state.extractor;
    if (!x.cnaes.length || !x.states.length) { toast('Faltam filtros', 'Escolha pelo menos um CNAE e um estado.'); return; }
    x.foundedFrom = document.getElementById('founded-from')?.value || '';
    x.foundedTo = document.getElementById('founded-to')?.value || '';
    x.limit = Number(document.getElementById('extractor-limit')?.value || 100);
    x.loading = true; x.searched = true;
    renderCurrentPage();
    try {
      const response = await fetch(CFG.cnaeSearchUrl || '/.netlify/functions/cnae-search', {
        method: 'POST',
        headers: await internalApiHeaders(),
        body: JSON.stringify({
          cnaes: x.cnaes.map(c => c.id),
          states: x.states,
          cities: x.cities,
          onlyActive: x.onlyActive,
          onlyWithPhone: x.onlyWithPhone,
          onlyMobile: x.onlyMobile,
          includeSide: x.includeSide,
          foundedFrom: x.foundedFrom,
          foundedTo: x.foundedTo,
          limit: x.limit
        })
      });
      const raw = await response.text();
      let data = {};
      try { data = raw ? JSON.parse(raw) : {}; }
      catch { throw new Error('A extração não retornou JSON. Confirme se as Netlify Functions estão no deploy mais recente.'); }
      if (!response.ok) throw new Error(data.error || 'Falha ao extrair empresas');
      x.results = data.results || [];
      x.available = Number(data.available || x.results.length);
      x.base = data.base || null;
      x.avisos = Array.isArray(data.avisos) ? data.avisos : [];
      // Pré-seleciona quem dá para abordar hoje; o resto você marca à mão.
      x.selected = x.results.filter(podeAbordar).map(r => r.id);
      logActivity('Extração por CNAE', `${x.cnaes.map(c=>c.d).join(', ')} em ${x.cities.join(', ') || x.states.join(', ')}: ${x.results.length} empresas na prévia.`);
      saveData();
    } catch (error) {
      x.results = []; x.selected = [];
      toast('Extração indisponível', error.message);
    } finally {
      x.loading = false;
      renderCurrentPage();
    }
  }

  /* --- importação -----------------------------------------------------------
     Importar cria a lista, grava os prospects e carrega tudo na captação.
     O que não acontece aqui, de propósito: nenhum lead vai para o CRM e
     nenhuma mensagem é enviada. Isso continua sendo decisão sua, empresa a
     empresa, pelos botões do card. */
  function importExtractorSelection() {
    const x = state.extractor;
    const chosen = x.results.filter(r => x.selected.includes(r.id) && r.phoneQuality !== 'none');
    if (!chosen.length) { toast('Nada para importar', 'Selecione pelo menos uma empresa com telefone.'); return; }

    const name = (document.getElementById('extractor-list-name')?.value || '').trim() || suggestedListName();
    const list = {
      id: uid('list'),
      name,
      source: 'Extrator por CNAE',
      filters: {
        cnaes: x.cnaes.map(c => c.id), states: x.states, cities: x.cities,
        onlyActive: x.onlyActive, onlyWithPhone: x.onlyWithPhone, onlyMobile: x.onlyMobile,
        includeSide: x.includeSide, foundedFrom: x.foundedFrom, foundedTo: x.foundedTo
      },
      total: chosen.length,
      createdAt: todayISO()
    };

    if (!Array.isArray(state.data.prospectLists)) state.data.prospectLists = [];
    state.data.prospectLists.unshift(list);

    let added = 0, skipped = 0;
    const imported = [];
    for (const r of chosen) {
      // Dedup por CNPJ: reimportar a mesma busca não pode duplicar o contato.
      if (state.data.prospects.some(p => p.cnpj && p.cnpj === r.cnpj)) { skipped++; continue; }
      imported.push(upsertProspect({ ...r, listId: list.id, listName: list.name, createdAt: todayISO() }));
      added++;
    }

    list.total = added;
    syncRecord('prospectLists', list);

    state.prospecting.mode = 'places';
    state.prospecting.results = imported.length ? imported : state.data.prospects.filter(p => p.listId === list.id);
    state.prospecting.origin = null;
    state.prospecting.view = 'list'; // extrator não traz coordenadas: mapa vazio não ajuda
    state.prospecting.query = x.cnaes.map(c => c.d).join(', ');
    state.prospecting.city = x.cities.join(', ') || x.states.join(', ');
    state.prospecting.state = x.states[0] || '';
    state.prospecting.filters = { contact: [], fit: [] };
    x.listName = '';

    logActivity('Lista importada', `${name}: ${added} ${added===1?'contato':'contatos'}${skipped?`, ${skipped} já existiam`:''}.`);
    saveData();
    toast('Lista importada', `${name} com ${added} ${added===1?'contato':'contatos'}${skipped?` (${skipped} já estavam no Achilles)`:''}. Nenhuma mensagem foi enviada.`);
    renderCurrentPage();
  }

  function openProspectList(listId) {
    const list = (state.data.prospectLists || []).find(l => l.id === listId);
    if (!list) return;
    const items = state.data.prospects.filter(p => p.listId === listId);
    if (!items.length) { toast('Lista vazia', `${list.name} não tem mais contatos.`); return; }
    state.prospecting.mode = 'places';
    state.prospecting.results = items;
    state.prospecting.origin = null;
    state.prospecting.view = 'list';
    state.prospecting.query = list.name;
    state.prospecting.city = '';
    state.prospecting.filters = { contact: [], fit: [] };
    renderCurrentPage();
  }

  function deleteProspectList(listId) {
    const list = (state.data.prospectLists || []).find(l => l.id === listId);
    if (!list) return;
    const items = state.data.prospects.filter(p => p.listId === listId);
    const kept = items.filter(p => p.crmLeadId).length;
    const message = `Excluir a lista "${list.name}"?\n\n${items.length} ${items.length===1?'contato sai':'contatos saem'} da captação.` +
      (kept ? `\n${kept} ${kept===1?'já virou lead e continua':'já viraram leads e continuam'} no CRM.` : '');
    if (!window.confirm(message)) return;

    state.data.prospects = state.data.prospects.filter(p => p.listId !== listId);
    state.data.prospectLists = (state.data.prospectLists || []).filter(l => l.id !== listId);
    state.prospecting.results = (state.prospecting.results || []).filter(p => p.listId !== listId);
    items.forEach(p => removeRecord('prospects', p.id));
    removeRecord('prospectLists', listId);
    logActivity('Lista excluída', `${list.name} saiu da captação com ${items.length} ${items.length===1?'contato':'contatos'}.`);
    saveData();
    toast('Lista excluída', `${list.name} foi removida da captação.`);
    renderCurrentPage();
  }

  function exportExtractorCsv() {
    const x = state.extractor;
    const rows = x.results.filter(r => x.selected.includes(r.id));
    if (!rows.length) { toast('Nada selecionado', 'Marque as empresas que você quer exportar.'); return; }
    const cols = ['name','legalName','cnpj','cnaeCode','cnae','city','state','address','contact','phone','whatsapp','phoneQualityLabel','email','foundedAt','statusText','size','score','band'];
    const esc = v => `"${String(v ?? '').replace(/"/g,'""')}"`;
    const csv = '﻿' + [cols.join(';'), ...rows.map(r => cols.map(c => esc(r[c])).join(';'))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `extrator-cnae-${todayISO()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  /* --- eventos --------------------------------------------------------------
     Os campos com sugestão trocam só o pedaço que mudou, em vez de chamar
     renderCurrentPage: redesenhar a página a cada tecla tirava o foco do
     campo e atrapalhava a digitação. */
  function bindExtractor() {
    if (state.prospecting.mode !== 'cnae') return;
    loadCnaeCatalog();

    document.querySelectorAll('[data-extractor-toggle]').forEach(b => b.addEventListener('click', () => {
      const key = b.dataset.extractorToggle;
      state.extractor[key] = !state.extractor[key];
      if (key === 'onlyMobile' && state.extractor.onlyMobile) state.extractor.onlyWithPhone = true;
      if (key === 'onlyWithPhone' && !state.extractor.onlyWithPhone) state.extractor.onlyMobile = false;
      renderCurrentPage();
    }));

    document.getElementById('extractor-run')?.addEventListener('click', runExtractor);
    document.querySelector('[data-action="extractor-reset"]')?.addEventListener('click', () => {
      Object.assign(state.extractor, { results: [], selected: [], available: 0, searched: false });
      renderCurrentPage();
    });
    document.querySelector('[data-action="extractor-import"]')?.addEventListener('click', importExtractorSelection);
    document.querySelector('[data-action="extractor-export"]')?.addEventListener('click', exportExtractorCsv);

    document.querySelectorAll('[data-chip-remove]').forEach(b => b.addEventListener('click', () => {
      const group = b.dataset.chipRemove;
      const value = b.dataset.chipValue;
      if (group === 'cnae') state.extractor.cnaes = state.extractor.cnaes.filter(c => c.id !== value);
      if (group === 'uf') {
        state.extractor.states = state.extractor.states.filter(s => s !== value);
        // Cidade só existe dentro de um estado; sem o estado, o filtro mente.
        state.extractor.cities = [];
      }
      if (group === 'city') state.extractor.cities = state.extractor.cities.filter(c => c !== value);
      renderCurrentPage();
    }));

    bindSuggestField('cnae-term', 'cnae-suggestions', async term => {
      await loadCnaeCatalog();
      return searchCnae(term).map(row => ({
        label: `${row.id} · ${row.d}`,
        hint: row.s,
        pick: () => { state.extractor.cnaes.push(row); }
      }));
    });

    bindSuggestField('uf-term', 'uf-suggestions', async term => {
      const q = fold(term);
      return UFS
        .filter(([sigla, nome]) => !state.extractor.states.includes(sigla) && (fold(sigla).startsWith(q) || fold(nome).includes(q)))
        .slice(0, 12)
        .map(([sigla, nome]) => ({
          label: `${sigla} · ${nome}`,
          pick: () => { state.extractor.states.push(sigla); }
        }));
    }, 1);

    bindSuggestField('city-term', 'city-suggestions', async term => {
      const cities = await searchCities(term);
      return cities.map(c => ({
        label: c.name,
        hint: c.uf,
        pick: () => { state.extractor.cities.push(c.name); }
      }));
    });

    document.getElementById('extractor-select-all')?.addEventListener('change', e => {
      state.extractor.selected = e.target.checked ? state.extractor.results.map(r => r.id) : [];
      renderCurrentPage();
    });
    document.querySelector('[data-action="extractor-select-phone"]')?.addEventListener('click', () => {
      state.extractor.selected = state.extractor.results.filter(podeAbordar).map(r => r.id);
      renderCurrentPage();
    });
    document.querySelectorAll('[data-extractor-pick]').forEach(cb => cb.addEventListener('change', () => {
      const id = cb.dataset.extractorPick;
      const sel = state.extractor.selected;
      const i = sel.indexOf(id);
      if (cb.checked && i < 0) sel.push(id);
      if (!cb.checked && i >= 0) sel.splice(i, 1);
      cb.closest('.prospect-card')?.classList.toggle('picked', cb.checked);
      const rotulo = cb.parentElement?.querySelector('span');
      if (rotulo) rotulo.textContent = cb.checked ? 'Na lista' : 'Fora da lista';
      updateExtractorCounts();
    }));

    document.getElementById('extractor-list-name')?.addEventListener('input', e => { state.extractor.listName = e.target.value; });
  }

  /* Atualiza só os números que dependem da seleção. Evita redesenhar a tabela
     inteira (e perder a rolagem) a cada caixa marcada. */
  function updateExtractorCounts() {
    const x = state.extractor;
    const selected = x.results.filter(r => x.selected.includes(r.id));
    const withPhone = selected.filter(r => r.phoneQuality !== 'none').length;
    const bar = document.querySelector('.extractor-import');
    if (bar) {
      const strong = bar.querySelector('.extractor-import-info strong');
      const muted = bar.querySelector('.extractor-import-info .text-muted');
      if (strong) strong.textContent = `${selected.length} ${selected.length===1?'empresa selecionada':'empresas selecionadas'}`;
      if (muted) muted.textContent = `${withPhone} com telefone. Só essas entram na captação. Importar não envia mensagem nenhuma.`;
      const btn = bar.querySelector('[data-action="extractor-import"]');
      if (btn) btn.disabled = withPhone === 0;
    }
    const counter = document.querySelectorAll('.prospect-metrics .metric-value')[1];
    if (counter) counter.textContent = selected.length;
    const all = document.getElementById('extractor-select-all');
    if (all) all.checked = x.results.length > 0 && x.selected.length === x.results.length;
  }

  /* Campo de texto com sugestões. Ao escolher, a janela fecha e o campo
     esvazia, marcar cinco CNAEs seguidos não deve exigir fechar a lista
     à mão cinco vezes. */
  function bindSuggestField(inputId, boxId, provider, minLength = 2) {
    const input = document.getElementById(inputId);
    const box = document.getElementById(boxId);
    if (!input || !box) return;
    let token = 0;

    const close = () => { box.hidden = true; box.innerHTML = ''; };

    const open = async () => {
      const term = input.value.trim();
      if (term.length < minLength) return close();
      const mine = ++token;
      const options = await provider(term);
      if (mine !== token) return; // resposta antiga de uma digitação anterior
      if (!options.length) {
        box.innerHTML = `<div class="suggest-empty">Nada encontrado para “${escapeHtml(term)}”.</div>`;
        box.hidden = false;
        return;
      }
      box.innerHTML = options.map((o, i) =>
        `<button type="button" class="suggest-item" data-suggest-index="${i}">${escapeHtml(o.label)}${o.hint?`<small>${escapeHtml(o.hint)}</small>`:''}</button>`).join('');
      box.hidden = false;
      box.querySelectorAll('[data-suggest-index]').forEach(btn => btn.addEventListener('mousedown', e => {
        e.preventDefault(); // mousedown: o blur do input fecharia a caixa antes do click
        options[Number(btn.dataset.suggestIndex)].pick();
        input.value = '';
        close();
        renderCurrentPage();
      }));
    };

    input.addEventListener('input', open);
    input.addEventListener('focus', open);
    input.addEventListener('blur', () => setTimeout(close, 120));
    input.addEventListener('keydown', e => {
      if (e.key === 'Escape') { close(); input.blur(); }
      if (e.key === 'Enter') {
        e.preventDefault();
        box.querySelector('[data-suggest-index]')?.dispatchEvent(new MouseEvent('mousedown'));
      }
    });
  }

  /* Ponte para a extensão Achilles Prospecta. Publica a lista visível como
     JSON dentro da própria página; a extensão lê e monta a fila. É só leitura
     quem altera o estado continua sendo o Command, via os eventos abaixo.
     A mensagem sai com {{saudacao}} ainda por resolver, de propósito: a
     extensão resolve na hora de preencher, não na hora de montar a fila. */
  function prospectBridge(list) {
    const payload = {
      version: 2,
      generatedAt: new Date().toISOString(),
      // Quem assina: {{consultor}} e {{agencia}} nos roteiros da extensão.
      sender: { consultor: state.data.settings?.ownerName || 'Arthur', agencia: state.data.settings?.company || 'Achilles Media' },
      prospects: (list||[]).map(p => ({
        id: p.id, name: p.name, category: p.category || '', address: p.address || '',
        phone: p.phone || '', whatsapp: p.whatsapp || '',
        /* A extensão precisa disto para leads de fora: o país muda a regra do
           telefone, o idioma muda a saudação, e a longitude dá a hora de
           quem recebe, que não é a hora de quem dispara. */
        country: p.country || 'BR', language: p.language || 'pt',
        longitude: Number.isFinite(Number(p.longitude)) ? Number(p.longitude) : null,
        score: p.score ?? null, recommendedService: p.recommendedService || '',
        /* Variáveis dos roteiros da extensão: {{primeiro_nome}}, {{cidade}},
           {{uf}}, {{nota}}, {{avaliacoes}}. */
        contactFirstName: p.contactFirstName || '', city: p.city || '', state: p.state || '',
        rating: Number(p.rating || 0), userRatingCount: Number(p.userRatingCount || 0),
        message: approachText(p),
        crmLeadId: p.crmLeadId || null,
        contactedAt: p.contactedAt || null
      }))
    };
    // \u003c impede que um "</script>" dentro de um nome quebre a página.
    return `<script type="application/json" id="achilles-bridge">${JSON.stringify(payload).replace(/</g,'\\u003c')}</script>`;
  }

  function bindExtensionBridge() {
    document.addEventListener('achilles:mark-contacted', e => {
      const { prospectId, message } = e.detail || {};
      const p = findProspect(prospectId); if (!p) return;
      p.contactedAt = new Date().toISOString();
      if (message) p.approachMessage = message;
      upsertProspect(p);
      logActivity('Abordagem enviada', `${p.name} foi abordado pela fila da extensão.`);
      saveData();
      if (state.route === 'prospecting') renderCurrentPage();
    });
    /* A extensão percebeu no WhatsApp Web que o lead respondeu. Só registra:
       mexer na etapa do CRM continua sendo decisão de quem atende. */
    document.addEventListener('achilles:replied', e => {
      const { prospectId, script } = e.detail || {};
      const p = findProspect(prospectId); if (!p || p.repliedAt) return;
      p.repliedAt = new Date().toISOString();
      upsertProspect(p);
      logActivity('Lead respondeu', `${p.name} respondeu à abordagem${script ? ` (roteiro "${script}")` : ''}.`);
      saveData();
    });
    document.addEventListener('achilles:add-crm', e => {
      const { prospectId } = e.detail || {};
      const p = findProspect(prospectId);
      // O CRM de prospectados saiu: o fluxo começa na proposta.
      if (p) toast('Sem CRM de prospectados', `Quando ${p.name} pedir proposta, cadastre em Propostas.`);
    });
  }

  /* `selecionavel` liga a caixa de seleção do extrator. O card é o mesmo dos
     dois lados de propósito: um contato da Receita e um do Google fazem a
     mesma coisa daqui para a frente, e ver dois formatos diferentes só
     obrigaria a reaprender a tela. */
  function prospectCard(p, selecionavel = false) {
    const wa = whatsappDigits(p);
    const marcado = selecionavel && state.extractor.selected.includes(p.id);
    // Número cru ("+553491234567") no card entrega que o dado saiu de um
    // banco. Formatado, é o que você leria em um cartão de visita.
    // Mostra o número que o botão de WhatsApp realmente abre. Exibir o de 8
    // dígitos do cadastro e discar outro, reconstruído, confundiria na hora
    // de conferir se o contato deu certo.
    const contact = p.whatsapp ? formatPhone(p.whatsapp)
      : p.phone ? formatPhone(p.phone)
      : p.email || 'Contato não publicado';
    const quality = PHONE_QUALITY[p.phoneQuality];
    const scoreClass = p.score >= 75 ? 'gold' : p.score >= 55 ? 'warning' : '';
    const saved = p.crmLeadId || state.data.leads.some(l => String(l.company).toLowerCase() === String(p.name).toLowerCase());
    const rating = Number(p.rating || 0);
    const reviews = Number(p.userRatingCount || 0);
    // Prospect vindo do extrator não passou por busca de site: o card não
    // pode afirmar ausência do que ninguém procurou.
    const siteKnown = !!p.website || !usaBaseDaReceita(p);
    /* Contato do extrator não tem encaixe sugerido: as notas por serviço
       vinham do prefixo do CNAE e da idade da empresa, sem olhar nada dela.
       Número com cara de critério, sem critério, leva a decidir por ele. */
    const temEncaixe = Number(p.siteScore || 0) + Number(p.digitalScore || 0) + Number(p.automationScore || 0) > 0;
    const serviceScores = [
      ['Site', Number(p.siteScore || 0)],
      ['Digital', Number(p.digitalScore || 0)],
      ['IA', Number(p.automationScore || 0)]
    ];
    return `<article class="card prospect-card ${selecionavel?'selectable':''} ${marcado?'picked':''}" data-prospect-id="${p.id}">
      ${selecionavel?`<label class="prospect-pick"><input type="checkbox" data-extractor-pick="${escapeHtml(p.id)}" ${marcado?'checked':''} aria-label="Selecionar ${escapeHtml(p.name)}" /><span>${marcado?'Na lista':'Fora da lista'}</span></label>`:''}
      <div class="prospect-card-top"><div><div class="prospect-name">${escapeHtml(p.name)}</div><div class="prospect-category">${escapeHtml(p.category || 'Empresa local')}${p.distanceKm!=null?` · ${Number(p.distanceKm||0).toFixed(1)} km`:''}</div></div><div class="prospect-score"><strong>${p.score}</strong><span>Score</span></div></div>
      <div class="prospect-address">${escapeHtml(p.address || 'Endereço não informado')}${p.cnpj?` · CNPJ ${escapeHtml(formatCnpj(p.cnpj))}`:''}</div>
      <div class="prospect-signals">
        <span class="tag ${p.phone||p.whatsapp?'info':''}">${icon('phone',12)} ${escapeHtml(contact)}</span>
        ${p.contact?`<span class="tag" title="Quem assina pela empresa no cadastro da Receita. É provável que atenda, mas não é garantia.">${icon('users',12)} ${escapeHtml(p.contact)}</span>`:''}
        ${quality
          // Contato do extrator: o rótulo inteiro fica visível, e não escondido
          // num title. É nele que está a ressalva de que o 9º dígito foi
          // reconstruído, e em celular não existe passar o mouse por cima.
          ? `<span class="tag ${quality.tag}">${icon('message',12)} ${escapeHtml(quality.label)}</span>`
          : wa?`<span class="tag whatsapp">${icon('message',12)} WhatsApp</span>`:''}
        ${p.contactedAt?`<span class="tag gold">${icon('check',12)} Abordado ${shortDate(p.contactedAt)}</span>`:''}
        <span class="tag ${siteKnown&&(!p.website||p.siteUnreachable)?'gold':''}">${p.siteUnreachable?'Site fora do ar':p.website?'Site encontrado':siteKnown?'Sem site identificado':'Site não verificado'}</span>
        ${rating?`<span class="tag">★ ${rating.toFixed(1)} · ${reviews.toLocaleString('pt-BR')} avaliações</span>`:''}
        <span class="tag ${scoreClass}">${escapeHtml(p.band || p.scoreBand || 'Oportunidade')}</span>
      </div>
      ${temEncaixe?`<div class="prospect-service-scores">${serviceScores.map(([label,value])=>`<span><small>${label}</small><strong>${value}</strong></span>`).join('')}<span class="recommended"><small>Melhor encaixe</small><strong>${escapeHtml(p.recommendedService || 'Diagnóstico digital')}</strong></span></div>`:''}
      <div class="prospect-reasons">${(p.reasons||p.scoreReasons||[]).slice(0,4).map(r=>`<span>${escapeHtml(r)}</span>`).join('')}</div>
      <div class="prospect-links">${p.website&&safeExternalUrl(p.website)?`<a href="${escapeHtml(safeExternalUrl(p.website))}" target="_blank" rel="noopener">Site</a>`:''}${p.instagram?`<a href="${escapeHtml(normalizeSocialUrl(p.instagram,'instagram'))}" target="_blank" rel="noopener">Instagram</a>`:''}${p.googleUrl&&safeExternalUrl(p.googleUrl)?`<a href="${escapeHtml(safeExternalUrl(p.googleUrl))}" target="_blank" rel="noopener">Google Maps</a>`:''}</div>
      <div class="prospect-actions">
        ${p.website?`<button class="btn btn-ghost btn-sm" data-action="enrich-prospect" data-prospect="${p.id}">${icon('refresh')} Enriquecer</button>`:''}
        <button class="btn btn-secondary btn-sm" data-action="prospect-approach" data-prospect="${p.id}">${icon('edit')} Abordagem</button>
        ${wa?`<button class="btn btn-primary btn-sm" data-action="prospect-whatsapp" data-prospect="${p.id}" title="${escapeHtml(p.approachMessage?'Abre com a mensagem que você salvou':'Abre com a abordagem padrão do melhor encaixe')}">${icon('send')} WhatsApp</button>`:''}
      </div>
    </article>`;
  }

  function safeExternalUrl(value) {
    try { const raw=String(value||'').trim(); const u=new URL(/^https?:\/\//i.test(raw)?raw:`https://${raw}`); return ['http:','https:'].includes(u.protocol) ? u.href : ''; } catch { return ''; }
  }

  function normalizeSocialUrl(value, network) {
    if (!value) return '';
    const v=String(value).trim();
    if (/^https?:\/\//i.test(v)) return safeExternalUrl(v);
    const handle=v.replace(/^@/,'').replace(/^\//,'');
    return network==='instagram' ? `https://instagram.com/${handle}` : '';
  }


  /* ==========================================================================
     Prospecção fora do Brasil

     A busca por Google Maps passou a aceitar outros países. Três coisas mudam
     quando o país não é o Brasil:

     1. O telefone. No Brasil dá para saber se é celular pelo formato, e só
        celular abre WhatsApp. Em quase todo lugar isso não existe: o número
        não diz o tipo. Então lá fora todo telefone vira candidato, e a tela
        diz que não está confirmado, em vez de fingir certeza.

     2. A mensagem. Sai no idioma do país e com um ângulo só, o de site e
        landing page, oferecendo o protótipo. É a oferta que fecha sem
        depender de fuso, conversa longa ou visita.

     3. A saudação. "Bom dia" tem hora, e a hora é a do contato, não a sua.
     ========================================================================== */

  const PAIS_PADRAO = { codigo: 'BR', nome: 'Brasil', idioma: 'pt', dial: '55', idiomaGoogle: 'pt-BR' };

  let paisesCatalogo = null;
  let paisesPromise = null;

  /* Falha de rede também preenche o catálogo, com o Brasil sozinho. Antes o
     erro deixava `paisesCatalogo` nulo, e como quem chama aqui redesenha a
     página quando a promessa resolve, cada desenho tentava de novo: laço
     infinito de renderização toda vez que o arquivo não carregasse. */
  function carregarPaises() {
    if (paisesCatalogo) return Promise.resolve(paisesCatalogo);
    if (!paisesPromise) {
      paisesPromise = fetch('/assets/paises.json')
        .then(r => r.ok ? r.json() : Promise.reject(new Error('tabela indisponível')))
        .then(d => { paisesCatalogo = (d.paises?.length ? d.paises : [PAIS_PADRAO]); return paisesCatalogo; })
        .catch(() => { paisesCatalogo = [PAIS_PADRAO]; return paisesCatalogo; });
    }
    return paisesPromise;
  }

  const paisPorCodigo = codigo =>
    (paisesCatalogo || [PAIS_PADRAO]).find(x => x.codigo === String(codigo || 'BR').toUpperCase()) || PAIS_PADRAO;

  const paisDoProspect = p => paisPorCodigo(p?.country || 'BR');
  const ehExterior = p => String(p?.country || 'BR').toUpperCase() !== 'BR';

  /* --- telefone -------------------------------------------------------------
     O Google devolve o número já em formato internacional. Fora do Brasil não
     tentamos adivinhar o tipo: se tem cara de telefone discável, serve como
     candidato. O intervalo de 8 a 15 dígitos é o que o padrão E.164 permite. */
  function digitosInternacionais(valor) {
    const d = String(valor || '').replace(/\D/g, '');
    return d.length >= 8 && d.length <= 15 ? d : '';
  }

  /* --- saudação -------------------------------------------------------------
     Traduzida, e pela hora de quem recebe. Prospect em Vancouver recebendo
     "Good evening" às nove da manhã dele entrega a automação na primeira
     palavra. */
  const SAUDACOES = {
    pt: ['Bom dia', 'Boa tarde', 'Boa noite'],
    en: ['Good morning', 'Good afternoon', 'Good evening'],
    es: ['Buenos días', 'Buenas tardes', 'Buenas noches']
  };

  function saudacaoDoIdioma(idioma = 'pt', hora = new Date().getHours()) {
    const lista = SAUDACOES[idioma] || SAUDACOES.pt;
    if (hora >= 5 && hora < 12) return lista[0];
    if (hora >= 12 && hora < 18) return lista[1];
    return lista[2];
  }

  /* Hora local do prospect, a partir da longitude. É aproximação por fuso
     geográfico: ignora horário de verão e fronteiras políticas, então pode
     errar uma hora. Errar uma hora ainda acerta o período do dia, que é o que
     a saudação precisa. */
  function horaLocalDoProspect(p) {
    const bruto = p?.longitude;
    // Number(null) e Number('') dão 0, que é Greenwich, não "sem longitude".
    if (bruto === null || bruto === undefined || bruto === '') return new Date().getHours();
    const lon = Number(bruto);
    if (!Number.isFinite(lon)) return new Date().getHours();
    const agora = new Date();
    const utc = agora.getUTCHours() + agora.getUTCMinutes() / 60;
    const local = utc + Math.round(lon / 15);
    return ((Math.floor(local) % 24) + 24) % 24;
  }

  /* --- abordagem ------------------------------------------------------------
     Um ângulo só: site e landing page, com o protótipo como convite. Lá fora
     não temos contexto para variar o discurso, e variar sem contexto é chute.
     O nome da empresa entra sem artigo porque em inglês e espanhol o artigo
     antes de nome próprio de empresa soa errado. */
  const ABORDAGEM_EXTERIOR = {
    en: (saudacao, empresa, consultor, agencia) => [
      `${saudacao}! How are you?`,
      `I'm ${consultor}, from ${agencia}. We design websites and landing pages for local businesses. Looking at ${empresa}, I put together a prototype of how your site could look.`,
      `Could I show it to you briefly?`
    ].join('\n\n'),
    es: (saudacao, empresa, consultor, agencia) => [
      `${saudacao}! ¿Cómo está?`,
      `Soy ${consultor}, de ${agencia}. Diseñamos sitios web y landing pages para negocios locales. Viendo ${empresa}, preparé un prototipo de cómo podría quedar su sitio.`,
      `¿Puedo mostrárselo brevemente?`
    ].join('\n\n'),
    pt: (saudacao, empresa, consultor, agencia) => [
      `${saudacao}! Tudo bem?`,
      `Sou o ${consultor}, da ${agencia}. Criamos sites e landing pages para negócios locais. Olhando ${empresa}, montei um protótipo de como o site de vocês poderia ficar.`,
      `Consigo te apresentar brevemente?`
    ].join('\n\n')
  };

  function abordagemExterior(p) {
    const consultor = state.data.settings?.ownerName || 'Arthur';
    const agencia = state.data.settings?.company || 'Achilles Media';
    const idioma = paisDoProspect(p).idioma || 'en';
    const montar = ABORDAGEM_EXTERIOR[idioma] || ABORDAGEM_EXTERIOR.en;
    // A saudação fica como variável e só é resolvida na hora de abrir a
    // conversa, igual ao fluxo brasileiro.
    return montar('{{saudacao}}', p.name, consultor, agencia);
  }

  /* --- contato do prospect -------------------------------------------------
     O Google Places devolve fixo e celular no mesmo campo. No Brasil só o
     celular abre conversa no WhatsApp: 9 dígitos começando com 9 depois do
     DDD. Um link wa.me achado no enriquecimento sempre tem prioridade. */
  function brDigits(value) {
    let d=String(value||'').replace(/\D/g,'');
    if(d.startsWith('00')) d=d.slice(2);
    if(d.length===10 || d.length===11) d=`55${d}`;
    return (d.length===12 || d.length===13) ? d : '';
  }

  function whatsappDigits(p={}) {
    if(ehExterior(p)) return digitosInternacionais(p.whatsapp) || digitosInternacionais(p.phone);
    const explicit=brDigits(p.whatsapp);
    if(explicit) return explicit;
    const phone=brDigits(p.phone);
    const local=phone.slice(2);
    return (local.length===11 && local[2]==='9') ? phone : '';
  }

  // Usado como critério de desempate: score empatado é comum, contato não.
  function contactRank(p={}) {
    if(whatsappDigits(p)) return 3;
    if(p.phone) return 2;
    if(p.email) return 1;
    return 0;
  }

  const CONTACT_FILTERS=[['whatsapp','WhatsApp'],['phone','Telefone'],['email','E-mail']];
  const FIT_FILTERS=[['Site','Site'],['Posicionamento digital','Posicionamento digital'],['Automação / IA','Automação / IA']];

  function hasContactChannel(p, channel) {
    if(channel==='whatsapp') return !!whatsappDigits(p);
    if(channel==='phone') return !!p.phone;
    return !!p.email;
  }

  function matchesProspectFilters(p) {
    const f=state.prospecting.filters||{contact:[],fit:[]};
    if(f.contact?.length && !f.contact.some(c=>hasContactChannel(p,c))) return false;
    if(f.fit?.length && !f.fit.includes(p.recommendedService||'')) return false;
    return true;
  }

  /* Ordem comercial: oportunidade primeiro, contato como desempate, um score
     alto sem telefone vale menos na prática do que um contatável no WhatsApp. */
  function visibleProspects() {
    return (state.prospecting.results||[])
      .filter(matchesProspectFilters)
      .sort((a,b)=>
        Number(b.score||0)-Number(a.score||0)
        || contactRank(b)-contactRank(a)
        || Number(b.userRatingCount||0)-Number(a.userRatingCount||0)
        || String(a.name||'').localeCompare(String(b.name||''),'pt-BR'));
  }

  function toggleProspectFilter(group, value) {
    const f=state.prospecting.filters;
    if(!Array.isArray(f[group])) f[group]=[];
    const i=f[group].indexOf(value);
    if(i>=0) f[group].splice(i,1); else f[group].push(value);
    renderCurrentPage();
  }

  function prospectFiltersActive() {
    const f=state.prospecting.filters||{};
    return Number(f.contact?.length||0)+Number(f.fit?.length||0);
  }

  function prospectFilterBar(all) {
    const f=state.prospecting.filters||{contact:[],fit:[]};
    const chip=(group,value,label,count)=>`<button type="button" class="filter-chip ${f[group]?.includes(value)?'active':''}" data-filter-group="${group}" data-filter-value="${escapeHtml(value)}" aria-pressed="${f[group]?.includes(value)?'true':'false'}">${escapeHtml(label)}<em>${count}</em></button>`;
    // Lista vinda do extrator não tem encaixe sugerido, então o grupo inteiro
    // sairia com três zeros. Filtro que nunca filtra é só ruído.
    const temEncaixe = FIT_FILTERS.some(([value])=>all.some(p=>p.recommendedService===value));
    return `<div class="prospect-filters">
      <div class="filter-group"><span class="filter-label">Contato</span>${CONTACT_FILTERS.map(([value,label])=>chip('contact',value,label,all.filter(p=>hasContactChannel(p,value)).length)).join('')}</div>
      ${temEncaixe?`<div class="filter-group"><span class="filter-label">Melhor encaixe</span>${FIT_FILTERS.map(([value,label])=>chip('fit',value,label,all.filter(p=>p.recommendedService===value).length)).join('')}</div>`:''}
      ${prospectFiltersActive()?`<button type="button" class="filter-clear" data-action="clear-prospect-filters">${icon('close',13)} Limpar filtros</button>`:''}
    </div>`;
  }

  /* --- abordagem -----------------------------------------------------------
     Três variantes sobre a mesma estrutura já validada em campo: abertura,
     oportunidade, ganho e convite. A genérica é a régua; as outras duas só
     entram quando existe um motivo concreto para especializar o discurso.

     {{saudacao}} fica como variável e só é resolvida na hora de abrir o
     WhatsApp, mensagem preparada de manhã não pode chegar dando bom dia
     às oito da noite. */

  const AUTOMATION_GAP = 8; // vantagem mínima para o ângulo de automação dominar

  function greeting(date = new Date()) {
    const h = date.getHours();
    if (h >= 5 && h < 12) return 'Bom dia';
    if (h >= 12 && h < 18) return 'Boa tarde';
    return 'Boa noite';
  }

  /* Artigo deduzido do primeiro termo do nome ("a Clínica", "o Consultório").
     A lista resolve o que a terminação erra, "Restaurante" e "Lanchonete"
     terminam igual e têm gêneros diferentes. Quando nada bate, a frase segue
     sem artigo, em vez de arriscar uma concordância errada logo na primeira
     mensagem. */
  const NAME_ARTICLE = {
    a: ['clinica','academia','farmacia','drogaria','padaria','confeitaria','pizzaria','sorveteria','lanchonete','churrascaria','cafeteria','loja','casa','otica','oficina','imobiliaria','escola','autoescola','creche','barbearia','papelaria','joalheria','floricultura','pousada','distribuidora','transportadora','construtora','corretora','agencia','assessoria','consultoria','grafica','pastelaria','serralheria','marmoraria','veterinaria','empresa','associacao','unidade'],
    o: ['restaurante','bar','hotel','motel','mercado','supermercado','minimercado','mercadinho','salao','centro','consultorio','laboratorio','escritorio','instituto','hospital','colegio','acougue','posto','estudio','studio','espaco','grupo','auto','buffet','cafe','pet','deposito','armazem','atelie','sitio','clube','ponto','servico','comercio']
  };

  function nameArticle(name='') {
    const raw = String(name).trim().split(/\s+/)[0] || '';
    if (!raw) return '';
    const first = raw.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
    if (NAME_ARTICLE.a.includes(first)) return 'a';
    if (NAME_ARTICLE.o.includes(first)) return 'o';
    if (/(cao|sao|dade|agem|eza|ura|encia|ancia|aria|eria)$/.test(first)) return 'a';
    if (/a$/.test(first)) return 'a';
    if (/o$/.test(first)) return 'o';
    return '';
  }

  function nameWithArticle(name='') {
    if (!String(name).trim()) return 'a empresa de voc\u00eas';
    const artigo = nameArticle(name);
    return artigo ? `${artigo} ${name}` : name;
  }

  /* "por" + "o Restaurante" \u00e9 "pelo Restaurante". Sem contrair, a mensagem
     sai com "por o", que \u00e9 o tipo de erro que denuncia texto de m\u00e1quina. */
  const CONTRACOES = {
    por: { o: 'pelo', a: 'pela', '': 'por' },
    de:  { o: 'do',   a: 'da',   '': 'de' },
    em:  { o: 'no',   a: 'na',   '': 'em' }
  };

  function nameWithPreposition(name='', preposicao='por') {
    const tabela = CONTRACOES[preposicao];
    if (!tabela) return `${preposicao} ${name}`.trim();
    return `${tabela[nameArticle(name)]} ${name}`.trim();
  }

  /* A escolha usa o sinal mais confiável de cada caso, não só o maior score:
     "não tem site" é fato observado; "score muito superior" é média. Site que
     não responde no enriquecimento conta como ausência de site. */
  function approachAngle(p={}) {
    // No extrator por CNAE ninguém procurou o site: a Receita simplesmente não
    // guarda esse campo. Dizer "não encontrei um site" nesse caso seria afirmar
    // algo que não foi verificado, então o discurso fica no ângulo genérico
    // até o enriquecimento conferir de verdade.
    if (usaBaseDaReceita(p)) return 'generic';
    if (!p.website || p.siteUnreachable) return 'site';
    const site=Number(p.siteScore||0), digital=Number(p.digitalScore||0), automation=Number(p.automationScore||0);
    if (automation >= digital + AUTOMATION_GAP && automation >= site + AUTOMATION_GAP) return 'automation';
    return 'generic';
  }

  // Sem "no Google" no fim: a frase que usa isso já diz "no Google" antes.
  function socialProof(p={}) {
    const rating=Number(p.rating||0), reviews=Number(p.userRatingCount||0);
    if (rating && reviews) return `com nota ${rating.toFixed(1).replace('.',',')} e ${reviews.toLocaleString('pt-BR')} avaliações`;
    if (reviews) return `com ${reviews.toLocaleString('pt-BR')} avaliações`;
    return '';
  }

  /* --- abordagem do extrator ----------------------------------------------
     A do Google se apoia no que dá para observar: nota, avaliações, se tem
     site. Aqui nada disso existe, e inventar observação seria mentir logo na
     primeira mensagem. Em compensação existem duas coisas que a do Google
     quase nunca tem: o segmento pelo nome que as pessoas usam e a cidade.
     A mensagem se apoia nessas duas, e o resto vem do melhor encaixe. */
  /* --- abordagem do extrator ----------------------------------------------
     Genérica de propósito. A do Google se apoia em fato observado: se tem
     site, a nota, quantas avaliações. O cadastro da Receita não traz nada
     disso, e a versão anterior preenchia o vazio com um "melhor encaixe"
     deduzido do CNAE, ou seja, escolhia o discurso por um critério que não
     existia. Puxar para site, posicionamento ou automação sem saber nada da
     empresa é chute, e chute na primeira mensagem custa o contato.

     Então a mensagem apresenta o leque e deixa a conversa definir o serviço.
     O que entra nela é só o que está no cadastro: o nome, a cidade e, quando
     existe, o primeiro nome de quem assina pela empresa. */
  function receitaApproach(p, open, invite) {
    const consultor = state.data.settings?.ownerName || 'Arthur';
    const agencia = state.data.settings?.company || 'Achilles Media';
    // "a Clínica São José", "o Restaurante Sabor Mineiro", ou só o nome
    // quando o artigo não é dedutível: melhor sem artigo do que com o errado.
    const alvo = nameWithArticle(p.name);
    return [
      `${open} Tudo bem com você?`,
      `Sou o ${consultor}, da ${agencia}, trabalhamos com soluções digitais para empresas aqui da região, desde sistemas e automações até presença digital. Analisando ${alvo}, percebemos diversos pontos em que poderíamos colaborar na sua operação e/ou posicionamento.`,
      'A ideia primordialmente é entender a necessidade de vocês e mostrar o que faz sentido no caso de vocês.',
      invite
    ].join('\n\n');
  }



  /* Contato vindo do extrator: o cadastro traz o nome de quem assina pela
     empresa. Num negócio pequeno costuma ser quem atende, mas é aposta, não
     certeza, por isso o nome só abre a conversa e nada é afirmado sobre ele. */
  const usaBaseDaReceita = p => String(p?.source || '').startsWith('Receita Federal') && !p?.lastEnrichedAt;

  function defaultApproach(p={}) {
    const consultant = state.data.settings?.ownerName || 'Arthur';
    const agency = state.data.settings?.company || 'Achilles Media';
    const target = nameWithArticle(p.name);
    const primeiroNome = String(p.contactFirstName || '').trim();
    const invite = 'Consigo te apresentar brevemente?';

    /* O extrator tem abertura própria: a apresentação foi para o terceiro
       parágrafo, para a primeira frase ser só cumprimento. O nome de quem
       assina entra aqui quando existe. */
    if (ehExterior(p)) return abordagemExterior(p);

    if (usaBaseDaReceita(p)) {
      const saudacao = primeiroNome ? `{{saudacao}}, ${primeiroNome}!` : '{{saudacao}}!';
      return receitaApproach(p, saudacao, invite);
    }

    const open = primeiroNome
      ? `{{saudacao}}, ${primeiroNome}! Tudo bem? Sou o ${consultant}, da ${agency}.`
      : `{{saudacao}}! Tudo bem? Sou o ${consultant}, da ${agency}.`;
    const proof = socialProof(p);
    const angle = approachAngle(p);

    if (angle === 'site') {
      const problem = p.siteUnreachable
        ? 'o site que aparece no perfil de vocês não está no ar'
        : 'não encontrei um site próprio da empresa';
      // Sem prova social, "e vi que não encontrei" fica truncado; a frase
      // segue direto no verbo.
      const context = proof
        ? `vi que vocês já têm uma procura boa no Google, ${proof}, mas ${problem}`
        : (p.siteUnreachable ? `vi que ${problem}` : problem);
      return `${open}\nBusquei entender sobre ${target} e ${context}.\n\nCheguei a montar um protótipo de site pensando em vocês, para mostrar como essa procura que já existe pode virar contato direto e novos clientes, sem depender só do perfil no Google.\n\n${invite}`;
    }

    if (angle === 'automation') {
      return `${open}\nBusquei entender sobre ${target} e vi que a presença digital de vocês já está estruturada. O que me chamou atenção foram as oportunidades do lado interno: automação do atendimento e do follow-up, integração das ferramentas que já usam e até um sistema próprio, desenhado para a rotina de vocês.\n\nSão pontos que reduzem trabalho manual, organizam a operação e liberam tempo da equipe para o que realmente gera receita.\n\n${invite}`;
    }

    return `${open}\nBusquei entender sobre ${target} e identifiquei algumas oportunidades interessantes, tanto na presença digital e na forma como se apresentam nas redes, quanto em possíveis otimizações de processos internos com tecnologia e automação.\n\nSão pontos que podem melhorar a operação e também contribuir para gerar novas oportunidades comerciais.\n\n${invite}`;
  }

  function resolveApproach(text, p={}) {
    const saudacao = ehExterior(p)
      ? saudacaoDoIdioma(paisDoProspect(p).idioma, horaLocalDoProspect(p))
      : greeting();
    return String(text||'')
      .replace(/\{\{\s*sauda[cç][aã]o\s*\}\}/gi, saudacao)
      .replace(/\{\{\s*empresa\s*\}\}/gi, p.name || 'sua empresa');
  }

  /* Mantém o texto do Claude compatível com a saudação dinâmica. Sem \b no
     fim: "olá" termina em caractere acentuado, que não conta como limite de
     palavra e faria a troca falhar justamente na saudação mais provável. */
  function keepGreetingToken(text='') {
    if (/\{\{\s*sauda[cç][aã]o\s*\}\}/i.test(text)) return text;
    return String(text).replace(/^\s*(bom dia|boa tarde|boa noite|olá|ola|oi)(?=[\s!,.:;-]|$)/i, '{{saudacao}}');
  }

  const ANGLE_LABEL = { site: 'Site + protótipo', automation: 'Automação e sistema', generic: 'Abordagem validada' };

  // A mensagem editada no modal vira a mensagem oficial daquele prospect.
  const approachText = p => String(p?.approachMessage||'').trim() || defaultApproach(p);

  /* A prévia do extrator também conta: os botões de abordagem e WhatsApp
     funcionam antes de importar, então o contato precisa ser encontrável
     enquanto está só na prévia. */
  function findProspect(id) {
    return state.prospecting.results.find(x=>x.id===id)
      || state.extractor.results.find(x=>x.id===id)
      || state.data.prospects.find(x=>x.id===id)
      || null;
  }

  function saveApproachDraft(id) {
    const p=findProspect(id); if(!p) return null;
    const text=document.getElementById('prospect-approach-text')?.value;
    const note=document.getElementById('prospect-approach-note')?.value;
    if(text!=null) p.approachMessage=String(text).trim();
    if(note!=null) p.approachNote=String(note).trim();
    upsertProspect(p);
    return p;
  }

  function openProspectWhatsApp(id, text) {
    const p=findProspect(id); if(!p) return;
    const number=whatsappDigits(p);
    if(!number){ toast('Sem WhatsApp identificado','O número publicado no Google é fixo. Use Enriquecer ou complete o contato no CRM.'); return; }
    // Sem texto explícito (botão do card) usamos a mensagem salva ou a padrão.
    // Quem salva é saveApproachDraft, para o padrão não congelar no prospect.
    // A saudação é resolvida aqui, no momento real do envio.
    const message=resolveApproach(text??approachText(p),p);
    logActivity('Abordagem aberta',`WhatsApp de ${p.name} aberto pela captação.`);
    saveData(); // openWhatsApp relê o armazenamento quando há lead no CRM
    openWhatsApp(number,message,p.crmLeadId||null,ehExterior(p));
  }

  async function searchProspects(form) {
    const fd=new FormData(form);
    const paisEscolhido=String(fd.get('country')||'BR').trim().toUpperCase();
    Object.assign(state.prospecting,{query:String(fd.get('query')||'').trim(),city:String(fd.get('city')||'').trim(),state:String(fd.get('state')||'').trim().toUpperCase(),country:paisEscolhido,radiusKm:Number(fd.get('radiusKm')||20),limit:Number(fd.get('limit')||30),loading:true});
    renderCurrentPage();
    try {
      const {query,city,state:uf,country,radiusKm,limit}=state.prospecting;
      const response=await fetch(CFG.prospectingUrl||'/.netlify/functions/prospect-search',{method:'POST',headers:await internalApiHeaders(),body:JSON.stringify({query,city,state:uf,country,radiusKm,limit})});
      const raw=await response.text(); let data={};
      try{ data=raw?JSON.parse(raw):{}; }catch{ throw new Error('A busca não retornou JSON. Confirme se as Netlify Functions estão no deploy mais recente.'); }
      if(!response.ok) throw new Error(data.error||'Falha ao buscar empresas');
      state.prospecting.results=data.results||[]; state.prospecting.origin=data.origin||null;
      logActivity('Busca de prospecção',`${state.prospecting.query} em ${state.prospecting.city}: ${state.prospecting.results.length} oportunidades.`);
      saveData();
    } catch(error){ state.prospecting.results=[]; toast('Busca indisponível',error.message); }
    finally { state.prospecting.loading=false; renderCurrentPage(); }
  }

  function renderProspectMap() {
    const el=document.getElementById('prospect-map');
    const visible=visibleProspects();
    if(!el || !window.L || !visible.length) return;
    const o=state.prospecting.origin || {lat:visible[0].latitude,lon:visible[0].longitude};
    const map=L.map(el,{zoomControl:true,attributionControl:true}).setView([o.lat,o.lon],12);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; OpenStreetMap'}).addTo(map);
    const bounds=[];
    visible.forEach(p=>{
      if(!Number.isFinite(Number(p.latitude))||!Number.isFinite(Number(p.longitude))) return;
      bounds.push([p.latitude,p.longitude]);
      L.circleMarker([p.latitude,p.longitude],{radius:7,weight:2,fillOpacity:.8}).addTo(map).bindPopup(`<strong>${escapeHtml(p.name)}</strong><br>${escapeHtml(p.category||'')}<br>Score ${p.score}`);
    });
    if(bounds.length>1) map.fitBounds(bounds,{padding:[24,24],maxZoom:14});
    setTimeout(()=>map.invalidateSize(),80);
  }

  function scoreProspectClient(p) {
    // Depois do enriquecimento do site, preserva o scoring especializado vindo do Google Places
    // e apenas ajusta os sinais que realmente mudaram.
    let siteScore=Number(p.siteScore||0), digitalScore=Number(p.digitalScore||0), automationScore=Number(p.automationScore||0);
    if(!siteScore && !digitalScore && !automationScore){
      siteScore=p.website?30:85; digitalScore=p.website?55:75; automationScore=55;
    }
    if(p.instagram||p.facebook) digitalScore=Math.max(35,digitalScore-8);
    if(p.email) digitalScore=Math.min(100,digitalScore+3);
    const services=[['Site',siteScore],['Posicionamento digital',digitalScore],['Automação / IA',automationScore]].sort((a,b)=>b[1]-a[1]);
    let score=Math.round(services[0][1]*.62+services[1][1]*.23+services[2][1]*.15)+(p.phone||p.whatsapp?5:-8);
    score=Math.max(0,Math.min(100,score));
    const reasons=[];
    reasons.push(p.website?'site identificado':'sem site identificado');
    reasons.push(p.phone||p.whatsapp?'telefone disponível':'telefone não publicado');
    if(Number(p.userRatingCount||0)) reasons.push(`${Number(p.userRatingCount).toLocaleString('pt-BR')} avaliações no Google`);
    if(Number(p.rating||0)) reasons.push(`nota ${Number(p.rating).toFixed(1)} no Google`);
    if(p.instagram||p.facebook) reasons.push('rede social encontrada no site');
    return {score,band:score>=85?'Muito alta':score>=70?'Alta':score>=50?'Média':'Baixa',reasons,siteScore,digitalScore,automationScore,recommendedService:services[0][0]};
  }

  async function enrichProspect(id) {
    const p=findProspect(id); if(!p?.website) return;
    toast('Enriquecendo contato','Vou conferir o site público dessa empresa.');
    try{
      const response=await fetch(CFG.prospectEnrichUrl||'/.netlify/functions/prospect-enrich',{method:'POST',headers:await internalApiHeaders(),body:JSON.stringify({website:p.website})});
      const data=await response.json(); if(!response.ok) throw new Error(data.error||'Não foi possível enriquecer');
      p.email=p.email||data.emails?.[0]||''; p.instagram=p.instagram||data.instagram||''; p.facebook=p.facebook||data.facebook||'';
      if(!p.phone && data.phones?.[0]) p.phone=data.phones[0];
      if(!p.whatsapp && data.whatsapp){ const m=data.whatsapp.match(/(?:phone=|wa\.me\/)(\d+)/); if(m)p.whatsapp=m[1]; }
      p.siteUnreachable=false;
      Object.assign(p,scoreProspectClient(p),{lastEnrichedAt:new Date().toISOString()});
      upsertProspect(p); renderCurrentPage(); toast('Contato enriquecido','Dados públicos encontrados no site foram adicionados.');
    }catch(error){
      // O site publicado não respondeu: sinal comercial relevante, porque muda
      // a abordagem para construção de site. Fica visível no card para você
      // conferir, há sites no ar que simplesmente bloqueiam robôs.
      p.siteUnreachable=true; p.lastEnrichedAt=new Date().toISOString();
      upsertProspect(p); renderCurrentPage();
      toast('Site não respondeu',`${error.message}. Confira no navegador: se estiver mesmo fora do ar, a abordagem de site já foi ajustada.`);
    }
  }

  function upsertProspect(p) {
    if(!Array.isArray(state.data.prospects)) state.data.prospects=[];
    const i=state.data.prospects.findIndex(x=>x.id===p.id);
    const record={...p,scoreBand:p.band||p.scoreBand,scoreReasons:p.reasons||p.scoreReasons,createdAt:p.createdAt||todayISO()};
    if(i>=0) state.data.prospects[i]=record; else state.data.prospects.unshift(record);
    saveData(); syncRecord('prospects',record); return record;
  }

  function addProspectToCrm(id) {
    const p=findProspect(id); if(!p)return;
    const duplicate=state.data.leads.find(l=>String(l.company).toLowerCase()===String(p.name).toLowerCase() || (p.phone && String(l.phone||'').replace(/\D/g,'')===String(p.phone).replace(/\D/g,'')));
    if(duplicate){p.crmLeadId=duplicate.id;upsertProspect(p);toast('Já está no CRM',`${p.name} já possui um lead cadastrado.`);renderCurrentPage();return;}
    const lead={id:uid('lead'),company:p.name,contact:p.contact||p.name,phone:p.whatsapp||p.phone||'',email:p.email||'',service:p.recommendedService||(!p.website?'Site / posicionamento digital':'Diagnóstico digital'),source:'Captação Achilles',stage:'new',score:Number(p.score||60),value:0,lastContact:todayISO(),nextAction:'Abordagem inicial',notes:`${p.category||'Empresa local'}${p.address?` · ${p.address}`:''}. Melhor encaixe: ${p.recommendedService||'Diagnóstico digital'}. Oportunidade: ${(p.reasons||p.scoreReasons||[]).join(', ')}.`,createdAt:todayISO()};
    state.data.leads.unshift(lead); p.crmLeadId=lead.id; upsertProspect(p); logActivity('Prospect adicionado ao CRM',`${p.name} entrou com score ${p.score}.`); saveData(); syncRecord('leads',lead); toast('Adicionado ao CRM',`${p.name} agora está no pipeline.`); renderCurrentPage();
  }

  /* Gera a abordagem com o Claude. A observação é escrita por você no modal e
     entra como instrução extra, é o que diferencia a mensagem do texto padrão.
     Quando a IA não está configurada, devolvemos o texto base e avisamos, em
     vez de fingir que a mensagem veio do Claude. */
  async function generateProspectApproach(id, note='') {
    const p=findProspect(id); if(!p) return {text:'',generated:false,error:'Prospect não encontrado.'};
    const base=defaultApproach(p);
    const observation=String(note||'').trim();
    const angle=approachAngle(p);
    const daReceita=usaBaseDaReceita(p);
    /* Contato do extrator: o único fato é o cadastro. Não há site conferido,
       nota nem avaliação, então o Claude precisa ser proibido de deduzir
       necessidade, senão ele escreve "vi que vocês precisam de X", que é
       exatamente o chute que tiramos da tela. */
    const angleBrief=daReceita
      ? 'Este contato veio do cadastro público da Receita: não sabemos se a empresa tem site, nem como é a presença digital dela. Não afirme nada sobre isso e não escolha um serviço específico. Apresente o leque (site, presença digital e automação de processos) e deixe a definição para a conversa.'
      : {
        site:'A empresa não tem site próprio (ou o site está fora do ar). Puxe o discurso para a construção do site e diga que você chegou a montar um protótipo pensando neles e gostaria de apresentar.',
        automation:'A empresa já tem presença digital estruturada. Puxe o discurso para automação de processos, integração das ferramentas que já usam e a possibilidade de um sistema próprio.',
        generic:'Mantenha o discurso equilibrado entre presença digital e otimização de processos internos, sem escolher um lado.'
      }[angle];
    const instructions=[
      'Reescreva a primeira abordagem de WhatsApp abaixo mantendo a mesma estrutura: abertura com saudação e apresentação, um parágrafo com a oportunidade observada, um parágrafo curto com o ganho para o negócio e um convite final em forma de pergunta.',
      'Português do Brasil, tom profissional e natural, sem emoji, sem exagero e sem prometer resultado.',
      'Comece exatamente com o marcador {{saudacao}} no lugar de "Bom dia": ele é substituído pelo horário real do envio.',
      'Não invente fatos e não diga que analisou algo que não está no contexto.',
      angleBrief,
      observation?`Observação do consultor, use como ângulo principal: ${observation}`:'',
      `Mensagem atual, use como base:\n${approachText(p)}`
    ].filter(Boolean).join(' ');
    try{
      const response=await fetch(CFG.aiProxyUrl||'/.netlify/functions/ai-proxy',{method:'POST',headers:await internalApiHeaders(),body:JSON.stringify({task:'outreach',prompt:instructions,context:{
        prospect:daReceita
          // Só o que o cadastro diz. Mandar campo vazio de nota e de site
          // convida o modelo a preencher a lacuna sozinho.
          ? {nome:p.name,segmento:p.segment||p.cnae||p.category,cidade:p.city,responsavel:p.contact||null,abertura:p.foundedAt||null,porte:p.size||null,origem:'cadastro público da Receita Federal',sinais:p.reasons||p.scoreReasons||[]}
          : {nome:p.name,categoria:p.category,cidade:state.prospecting.city,site:p.siteUnreachable?'fora do ar':(p.website||'não identificado'),nota:p.rating||null,avaliacoes:p.userRatingCount||null,melhorEncaixe:p.recommendedService||'',score:p.score,scoreSite:p.siteScore,scoreDigital:p.digitalScore,scoreAutomacao:p.automationScore,sinais:p.reasons||p.scoreReasons||[]},
        angulo:daReceita?'Soluções digitais em geral':ANGLE_LABEL[angle],
        observacao:observation||null,
        consultor:state.data.settings?.ownerName||'Arthur',
        company:state.data.settings?.company||'Achilles Media'
      }})});
      const data=await response.json();
      if(!response.ok) throw new Error(data.error||'IA indisponível');
      return {text:data.text?keepGreetingToken(data.text):base,generated:!!data.text};
    }catch(error){
      return {text:base,generated:false,error:error.message};
    }
  }

  function exportProspectsCsv() {
    // Exporta exatamente a lista vis\u00edvel: o CSV precisa refletir os filtros aplicados.
    const rows=visibleProspects(); if(!rows.length)return;
    const cols=['name','category','score','band','recommendedService','siteScore','digitalScore','automationScore','rating','userRatingCount','phone','whatsapp','email','website','instagram','address','distanceKm','googleUrl','source'];
    const esc=v=>`"${String(v??'').replace(/"/g,'""')}"`;
    const csv='\ufeff'+[[...cols,'whatsappDireto'].join(';'),...rows.map(r=>[...cols.map(c=>esc(r[c])),esc(whatsappDigits(r))].join(';'))].join('\n');
    const blob=new Blob([csv],{type:'text/csv;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=`prospects-${state.prospecting.city.toLowerCase().replace(/\s+/g,'-')}-${todayISO()}.csv`;a.click();URL.revokeObjectURL(url);
  }

  const LEAD_STAGES = [
    {id:"new",label:"Novos",short:"Novo",color:"#7fa9d8"},
    {id:"diagnosis",label:"Diagnóstico",short:"Diagnóstico",color:"#e08a3c"},
    {id:"proposal",label:"Proposta",short:"Proposta",color:"#c9a241"},
    {id:"negotiation",label:"Negociação",short:"Negociação",color:"#a98cd8"},
    {id:"won",label:"Fechados",short:"Fechado",color:"#5fc98b"},
    {id:"lost",label:"Arquivados",short:"Arquivado",color:"#837b6c"}
  ];

  function leadsPage() {
    return `<div class="toolbar"><div class="toolbar-left"><div class="search-box">${icon("search")}<input class="input" id="lead-search" placeholder="Buscar empresa, contato ou serviço" /></div><button class="btn btn-secondary btn-sm hide-mobile">${icon("filter")} Filtros</button></div><div class="toolbar-right"><button class="btn btn-secondary btn-sm" data-action="export-data">${icon("download")} Exportar</button><button class="btn btn-primary btn-sm" data-action="new-lead">${icon("plus")} Novo lead</button></div></div>
      <p class="kanban-hint">Toque em um card para ver o lead, mover de etapa ou chamar no WhatsApp. No computador também dá para arrastar entre as colunas.</p>
      <div class="kanban" id="lead-kanban">${LEAD_STAGES.map(stage=>{const leads=state.data.leads.filter(l=>l.stage===stage.id);return `<section class="kanban-column" data-stage="${stage.id}"><div class="kanban-head"><div class="kanban-title"><span class="stage-dot" style="background:${stage.color}"></span>${stage.label}</div><span class="kanban-count">${leads.length}</span></div>${leads.map(leadCard).join("")}</section>`}).join("")}</div>`;
  }

  /* Mover etapa a partir do card, sem arrastar: HTML5 drag-and-drop não emite
     evento nenhum em toque, então no celular o Kanban era só leitura. */
  function moveLeadStage(id, stage) {
    const lead=state.data.leads.find(l=>l.id===id); if(!lead || lead.stage===stage) return;
    const from=stageLabel(lead.stage);
    lead.stage=stage; lead.lastContact=todayISO();
    logActivity("Etapa alterada",`${lead.company}: ${from} → ${stageLabel(stage)}.`);
    saveData(); syncRecord("leads",lead);
    toast("Etapa atualizada",`${lead.company} foi para ${stageLabel(stage)}.`);
  }

  function leadCard(lead) {
    return `<article class="lead-card" draggable="true" data-lead-id="${lead.id}"><div class="lead-top"><div><div class="lead-company">${escapeHtml(lead.company)}</div><div class="lead-contact">${escapeHtml(lead.contact)}</div></div><span class="score">${lead.score}</span></div><div class="lead-service">${escapeHtml(lead.service)}</div><div class="lead-meta"><span>${escapeHtml(lead.source)}</span><span class="lead-value">${money(lead.value)}</span></div></article>`;
  }

  function messagesPage() {
    const selected = state.data.conversations.find(c=>c.id===state.selectedConversation) || state.data.conversations[0];
    if (!selected) return `<div class="empty-state">${icon("message",34)}<h3>Nenhuma conversa</h3><p>As conversas aparecerão aqui quando um canal estiver conectado.</p></div>`;
    const lead = state.data.leads.find(l=>l.id===selected.leadId);
    return `<article class="card inbox-layout" data-inbox-view="${state.inboxView==='chat'?'chat':'list'}">
      <aside class="inbox-list"><div class="inbox-search"><div class="search-box" style="min-width:0">${icon("search")}<input class="input" placeholder="Buscar conversa" /></div></div>${state.data.conversations.map(c=>`<div class="conversation-item ${c.id===selected.id?"active":""}" data-conversation="${c.id}"><div class="conversation-top"><span class="conversation-name">${escapeHtml(c.name)}</span><span class="conversation-time">${escapeHtml(c.lastAt)}</span></div><div class="conversation-preview">${escapeHtml(c.summary)}</div><div class="conversation-meta"><span class="tag ${c.status==="bot"?"gold":c.status==="human"?"info":""}">${c.status==="bot"?"Automático":c.status==="human"?"Humano":"Pausado"}</span>${c.unread?`<span class="tag warning">${c.unread} nova${c.unread>1?"s":""}</span>`:""}</div></div>`).join("")}</aside>
      <section class="chat-panel"><header class="chat-head"><button class="icon-btn chat-back" data-action="inbox-back" aria-label="Voltar para as conversas">${icon("arrow")}</button><div class="chat-person"><div class="person-avatar">${selected.name.split(" ").map(x=>x[0]).slice(0,2).join("")}</div><div><strong>${escapeHtml(selected.name)}</strong><span>${escapeHtml(selected.company)}</span></div></div><div class="chat-head-actions"><button class="btn btn-ghost btn-sm hide-mobile" data-action="simulate-incoming">${icon("message")} Simular entrada</button><button class="btn btn-secondary btn-sm" data-action="open-wa" data-phone="${selected.phone}">${icon("send")}<span class="hide-mobile"> WhatsApp</span></button></div></header>
        <div class="messages" id="messages-box">${selected.messages.map(m=>`<div class="message ${m.direction}">${escapeHtml(m.text)}<small>${m.direction==="bot"?"Assistente · ":""}${escapeHtml(m.time)}</small></div>`).join("")}</div>
        <div class="chat-inline-tools"><label class="inline-switch"><button class="switch ${selected.status==="bot"?"on":""}" data-chatbot-toggle="${selected.id}" aria-label="Alternar atendimento automático"></button><span>${selected.status==="bot"?"Atendimento automático":"Atendimento humano"}</span></label><button class="btn btn-ghost btn-sm" data-action="prepare-followup">${icon("spark")} ${state.data.settings.assistantMode!=="rules"?"Sugerir com Claude":"Sugerir resposta"}</button></div>
        <form class="chat-compose" id="chat-form"><div class="quick-actions"><button type="button" class="quick-action" data-quick="Posso te fazer algumas perguntas para entender melhor?">Qualificar</button><button type="button" class="quick-action" data-quick="Vou organizar uma proposta e te envio para avaliação.">Preparar proposta</button><button type="button" class="quick-action" data-quick="Vou assumir o atendimento a partir daqui.">Assumir atendimento</button></div><div class="compose-row"><input class="input" name="message" autocomplete="off" placeholder="Escreva uma mensagem" /><button class="btn btn-primary" type="submit" aria-label="Enviar">${icon("send")}</button></div></form>
      </section>
      <aside class="contact-panel"><div class="contact-section"><div class="contact-label">Contato</div><div class="contact-value"><strong>${escapeHtml(selected.name)}</strong><br>${escapeHtml(selected.phone)}</div></div><div class="contact-section"><div class="contact-label">Interesse</div><div class="contact-value">${escapeHtml(lead?.service || "Não classificado")}</div></div><div class="contact-section"><div class="contact-label">Resumo</div><div class="contact-value text-muted">${escapeHtml(selected.summary)}</div></div><div class="contact-section"><div class="contact-label">Modo de atendimento</div><div class="contact-value"><button class="switch ${selected.status==="bot"?"on":""}" data-chatbot-toggle="${selected.id}"></button></div></div><div class="contact-section"><button class="btn btn-secondary btn-block btn-sm" data-action="prepare-followup">${icon("spark")} ${state.data.settings.assistantMode!=="rules"?"Sugerir com Claude":"Sugerir resposta"}</button></div></aside>
    </article>`;
  }

  function campaignsPage() {
    return `<div class="toolbar"><div><h2 class="card-title">Campanhas e fila de mensagens</h2><p class="card-subtitle">Prepare públicos e mensagens agora. O envio oficial pode ser conectado depois.</p></div><div class="toolbar-right"><button class="btn btn-secondary btn-sm" data-action="open-queue">${icon("send")} Abrir fila manual</button><button class="btn btn-primary btn-sm" data-action="new-campaign">${icon("plus")} Nova campanha</button></div></div>
      <div class="grid grid-3">${state.data.campaigns.map(campaignCard).join("")}</div>
      <article class="card card-pad mt-18"><div class="card-head"><div><h3 class="card-title">Envio assistido</h3><p class="card-subtitle">Abra cada contato no WhatsApp com a mensagem preenchida. O clique final permanece humano.</p></div><span class="tag gold">Sem custo de API</span></div><div class="table-wrap"><table class="table"><thead><tr><th>Contato</th><th>Empresa</th><th>Etapa</th><th>Mensagem sugerida</th><th>Ação</th></tr></thead><tbody>${state.data.leads.filter(l=>!["lost"].includes(l.stage)).slice(0,6).map(l=>`<tr><td><strong>${escapeHtml(l.contact)}</strong><br><span class="text-muted">${escapeHtml(l.phone)}</span></td><td>${escapeHtml(l.company)}</td><td><span class="tag">${stageLabel(l.stage)}</span></td><td>Olá, ${escapeHtml(l.contact.split(" ")[0])}. Posso te atualizar sobre o próximo passo do projeto da ${escapeHtml(l.company)}?</td><td><button class="btn btn-primary btn-sm" data-action="manual-message" data-lead="${l.id}">${icon("external")} Abrir</button></td></tr>`).join("")}</tbody></table></div></article>`;
  }

  function campaignCard(c) {
    const status = c.status==="completed"?"Concluída":c.status==="ready"?"Pronta":"Rascunho";
    return `<article class="card campaign-card"><div class="campaign-header"><div><div class="campaign-title">${escapeHtml(c.name)}</div><div class="card-subtitle">${escapeHtml(c.audience)}</div></div><span class="tag ${c.status==="completed"?"gold":c.status==="ready"?"info":""}">${status}</span></div><p class="campaign-copy">${escapeHtml(c.message)}</p><div class="campaign-stats"><div class="campaign-stat"><strong>${c.total}</strong><span>Contatos</span></div><div class="campaign-stat"><strong>${c.sent}</strong><span>Enviadas</span></div><div class="campaign-stat"><strong>${c.replies}</strong><span>Respostas</span></div></div><div class="flex gap-8" style="margin-top:14px"><button class="btn btn-secondary btn-sm" data-campaign="${c.id}" data-action="edit-campaign">${icon("edit")} Editar</button><button class="btn btn-primary btn-sm" data-campaign="${c.id}" data-action="run-campaign">${icon("play")} Preparar fila</button></div></article>`;
  }

  function projectsPage() {
    const columns = [{id:"planning",label:"Planejamento"},{id:"active",label:"Em produção"},{id:"review",label:"Revisão"},{id:"waiting",label:"Aguardando cliente"}];
    return `<div class="toolbar"><div><h2 class="card-title">Projetos e entregas</h2><p class="card-subtitle">Visão simples de prazo, progresso e valor por cliente.</p></div><div class="toolbar-right"><button class="btn btn-secondary btn-sm" data-action="new-task">${icon("plus")} Nova tarefa</button><button class="btn btn-primary btn-sm" data-action="new-project">${icon("plus")} Novo projeto</button></div></div><div class="grid grid-4">${columns.map(col=>`<section class="kanban-column" style="min-height:480px"><div class="kanban-head"><div class="kanban-title"><span class="stage-dot" style="background:var(--gold)"></span>${col.label}</div><span class="kanban-count">${state.data.projects.filter(p=>p.status===col.id).length}</span></div>${state.data.projects.filter(p=>p.status===col.id).map(projectCard).join("")}</section>`).join("")}</div>`;
  }

  /* Progresso derivado das tarefas do projeto.
     Antes era um inteiro digitado na criação que nunca mudava, a barra não
     media nada. Projetos ainda sem tarefas caem no valor manual. */
  function projectProgress(project) {
    const tasks = state.data.tasks.filter(t => t.projectId === project.id);
    if (!tasks.length) return { pct: Number(project.progress || 0), done: 0, total: 0, derived: false };
    const done = tasks.filter(t => t.done).length;
    return { pct: Math.round(done / tasks.length * 100), done, total: tasks.length, derived: true };
  }

  function projectCard(p) {
    const pr = projectProgress(p);
    const late = state.data.tasks.filter(t => t.projectId === p.id && !t.done && t.due < todayISO()).length;
    return `<article class="lead-card project-card" data-project-open="${p.id}"><div class="project-head"><div><div class="project-client">${escapeHtml(p.client)}</div><div class="project-name">${escapeHtml(p.name)}</div></div><span class="tag">${money(p.value)}</span></div><p class="project-desc">${escapeHtml(p.description)}</p><div class="progress"><span style="width:${pr.pct}%"></span></div><div class="project-meta"><span>${pr.pct}% ${pr.derived?`· ${pr.done}/${pr.total} tarefas`:"· sem tarefas"}</span><span>${shortDate(p.due)}</span></div>${late?`<div class="project-meta" style="margin-top:6px"><span class="text-danger">${late} tarefa${late>1?"s":""} em atraso</span></div>`:""}</article>`;
  }

  /* ---------------------------------------------------------------------
     Clientes fechados. Separado do CRM de propósito: o CRM é de quem ainda
     pode fechar; aqui só entra quem já fechou, e o funil é de entrega.
     --------------------------------------------------------------------- */
  const CLIENT_STAGES = [
    {id:"closed", label:"Fechado", hint:"Aguardando início", color:"#c9a241"},
    {id:"production", label:"Em produção", hint:"Sendo construído", color:"#7fa9d8"},
    {id:"waiting", label:"Aguardando cliente", hint:"Material, acesso ou resposta", color:"#e08a3c"},
    {id:"review", label:"Aprovação", hint:"Cliente revisando", color:"#b48ce0"},
    {id:"delivered", label:"Entregue", hint:"No ar, recorrência rodando", color:"#5fc98b"},
    {id:"cancelled", label:"Cancelado", hint:"Desistiu ou encerrou", color:"#837b6c"}
  ];
  const clientStage = id => CLIENT_STAGES.find(s => s.id === id) || CLIENT_STAGES[0];
  const SETUP_STATUS = { pending:["A receber","warning"], partial:["Parcial","info"], paid:["Quitado","gold"] };
  const CLIENT_BUCKET = "client-files";
  const MONTHS = ["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];

  function clientIsLate(c) {
    return !!c.due && !["delivered","cancelled"].includes(c.stage) && c.due < todayISO();
  }

  function parseJsonList(value) {
    if (typeof value === "string") { try { value = JSON.parse(value); } catch { value = []; } }
    return Array.isArray(value) ? value : [];
  }

  function recurringItems(c) {
    const items = parseJsonList(c.recurringItems);
    if (items.length) return items.map(i => ({ label: i.label || "Mensalidade", value: Number(i.value || 0) }));
    return Number(c.monthlyValue || 0) ? [{ label: "Mensalidade", value: Number(c.monthlyValue) }] : [];
  }
  const monthlyOf = c => recurringItems(c).reduce((s, i) => s + i.value, 0);

  /* --- pagamentos ---------------------------------------------------------
     Parcelas da implantação ficam gravadas (com vencimento editável).
     Mensalidades são calculadas mês a mês desde o início da recorrência; só
     a baixa é gravada. Assim não é preciso "gerar" mês nenhum. */
  function addMonths(iso, n) {
    const [y, m, d] = String(iso).slice(0, 10).split("-").map(Number);
    const date = new Date(Date.UTC(y, m - 1 + n, 1));
    const last = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate();
    date.setUTCDate(Math.min(d || 1, last));
    return date.toISOString().slice(0, 10);
  }

  function paymentsOf(c) { return parseJsonList(c.payments); }

  function setupInstallments(c) {
    const n = Math.max(1, Number(c.setupInstallments || 1));
    const total = Number(c.setupValue || 0);
    const stored = paymentsOf(c).filter(p => p.kind === "setup");
    if (!total) return [];
    const base = Math.floor(total / n * 100) / 100;
    const start = c.closedAt || todayISO();
    return Array.from({ length: n }, (_, i) => {
      const s = stored.find(p => p.n === i + 1) || {};
      const value = i === n - 1 ? Math.round((total - base * (n - 1)) * 100) / 100 : base;
      return { kind: "setup", n: i + 1, label: n > 1 ? `Parcela ${i + 1}/${n}` : "Implantação", value: s.value ?? value, due: s.due || addMonths(start, i), paidAt: s.paidAt || null, paidBy: s.paidBy || null, paidByName: s.paidByName || "" };
    });
  }

  function monthlyCharges(c) {
    const value = monthlyOf(c);
    if (!value || !c.recurringStart || c.stage === "cancelled") return [];
    const stored = paymentsOf(c).filter(p => p.kind === "monthly");
    const start = c.recurringStart.slice(0, 7);
    const now = todayISO().slice(0, 7);
    const out = [];
    for (let i = 0, ref = start; ref <= now && i < 120; i++, ref = addMonths(c.recurringStart, i).slice(0, 7)) {
      const s = stored.find(p => p.ref === ref) || {};
      const [y, m] = ref.split("-").map(Number);
      const day = String(Math.min(Number(c.billingDay || 10), 28)).padStart(2, "0");
      out.push({ kind: "monthly", ref, label: `Mensalidade ${MONTHS[m - 1]}/${String(y).slice(2)}`, value: s.value ?? value, due: `${ref}-${day}`, paidAt: s.paidAt || null, paidBy: s.paidBy || null, paidByName: s.paidByName || "" });
    }
    return out.reverse();
  }

  function setupPaidOf(c) { return setupInstallments(c).filter(p => p.paidAt).reduce((s, p) => s + Number(p.value || 0), 0); }
  const setupOpen = c => Math.max(0, Number(c.setupValue || 0) - setupPaidOf(c));
  function setupStatusOf(c) {
    const paid = setupPaidOf(c), total = Number(c.setupValue || 0);
    if (!total || paid >= total) return total ? "paid" : "pending";
    return paid > 0 ? "partial" : "pending";
  }
  const openMonthly = c => monthlyCharges(c).filter(p => !p.paidAt);

  function setPayment(c, row, changes) {
    const list = paymentsOf(c);
    const key = p => p.kind === "setup" ? `s${p.n}` : `m${p.ref}`;
    const idx = list.findIndex(p => key(p) === key(row));
    const merged = { kind: row.kind, n: row.n, ref: row.ref, value: row.value, due: row.due, paidAt: row.paidAt, paidBy: row.paidBy, paidByName: row.paidByName, ...changes };
    if (idx >= 0) list[idx] = merged; else list.push(merged);
    c.payments = list;
    c.setupPaid = setupPaidOf(c);
    c.setupStatus = setupStatusOf(c);
  }

  function togglePayment(clientId, kind, key) {
    const c = (state.data.clients || []).find(x => x.id === clientId); if (!c) return;
    const rows = kind === "setup" ? setupInstallments(c) : monthlyCharges(c);
    const row = rows.find(r => String(kind === "setup" ? r.n : r.ref) === String(key)); if (!row) return;
    const me = currentUser();
    if (row.paidAt) {
      setPayment(c, row, { paidAt: null, paidBy: null, paidByName: "" });
      logActivity("Baixa desfeita", `${c.company}: ${row.label} (${money(row.value)}) voltou para a receber.`, "client", c.id);
    } else {
      setPayment(c, row, { paidAt: todayISO(), paidBy: me.id, paidByName: me.name });
      logActivity("Pagamento recebido", `${c.company}: ${row.label} · ${money(row.value)}.`, "client", c.id);
    }
    saveData(); syncRecord("clients", c);
  }

  function setPaymentDue(clientId, n, due) {
    const c = (state.data.clients || []).find(x => x.id === clientId); if (!c || !due) return;
    const row = setupInstallments(c).find(r => r.n === Number(n)); if (!row || row.due === due) return;
    setPayment(c, row, { due });
    logActivity("Vencimento alterado", `${c.company}: ${row.label} para ${shortDate(due + "T12:00:00")}.`, "client", c.id);
    saveData(); syncRecord("clients", c);
  }

  /* --- anexos -------------------------------------------------------------
     Bucket privado no Supabase Storage. A pasta começa pelo id da
     organização, que é o que a política de acesso confere. Cliente e proposta
     usam <org>/<id>; os prefixos cli_ e prop_ não se misturam. */
  function clientFolder(c) {
    const org = c.organizationId || c.organization_id;
    return org ? `${org}/${c.id}` : null;
  }

  async function listFolder(folder) {
    if (!supabaseClient || !folder) return null;
    const { data, error } = await supabaseClient.storage.from(CLIENT_BUCKET).list(folder, { sortBy: { column: "created_at", order: "desc" } });
    if (error) { console.warn("Falha ao listar anexos", error); return []; }
    return (data || []).filter(f => f.name && f.id);
  }

  function safeFileName(name) {
    const dot = name.lastIndexOf(".");
    const base = (dot > 0 ? name.slice(0, dot) : name).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^\w\- ]+/g, "").trim().replace(/\s+/g, "-").slice(0, 80) || "arquivo";
    const ext = dot > 0 ? name.slice(dot).toLowerCase().replace(/[^.\w]/g, "") : "";
    return `${base}${ext}`;
  }

  async function uploadToFolder(folder, files, record, entity, label) {
    if (!folder) return toast("Anexos indisponíveis", "Salve o registro com o sistema conectado ao banco para anexar arquivos.");
    let ok = 0;
    for (const file of files) {
      if (file.size > 25 * 1024 * 1024) { toast("Arquivo grande demais", `${file.name} passa de 25 MB.`); continue; }
      const path = `${folder}/${todayISO()}_${Date.now().toString(36)}_${safeFileName(file.name)}`;
      const { error } = await supabaseClient.storage.from(CLIENT_BUCKET).upload(path, file, { contentType: file.type || undefined, upsert: false });
      if (error) { toast("Falha ao anexar", `${file.name}: ${error.message}`); continue; }
      ok++;
      logActivity("Documento anexado", `${label}: ${file.name}.`, entity, record.id);
    }
    if (ok) toast("Anexos salvos", "Os documentos ficam disponíveis para toda a equipe.");
  }

  async function renderFolderFiles(folder, record, entity, label) {
    const box = document.getElementById("entity-files"); if (!box) return;
    const files = await listFolder(folder);
    if (files === null) return;
    if (!files.length) { box.innerHTML = `<p class="text-muted" style="font-size:11px">Nenhum documento anexado.</p>`; return; }
    box.innerHTML = files.map(f => `<div class="file-row"><span class="metric-icon">${icon("file", 16)}</span><div class="file-info"><strong>${escapeHtml(displayFileName(f.name))}</strong><span>${f.created_at ? dayLabel(f.created_at) : ""}${f.metadata?.size ? ` · ${Math.max(1, Math.round(f.metadata.size / 1024))} KB` : ""}</span></div><button class="btn btn-secondary btn-sm" data-file-open="${escapeHtml(f.name)}">${icon("external", 14)} Abrir</button><button class="icon-btn" data-file-delete="${escapeHtml(f.name)}" aria-label="Apagar anexo">${icon("trash", 14)}</button></div>`).join("");
    box.querySelectorAll("[data-file-open]").forEach(b => b.addEventListener("click", async () => {
      const { data, error } = await supabaseClient.storage.from(CLIENT_BUCKET).createSignedUrl(`${folder}/${b.dataset.fileOpen}`, 120);
      if (error || !data?.signedUrl) return toast("Não foi possível abrir", error?.message || "Tente de novo.");
      window.open(data.signedUrl, "_blank", "noopener");
    }));
    box.querySelectorAll("[data-file-delete]").forEach(b => b.addEventListener("click", async () => {
      const name = b.dataset.fileDelete;
      if (!confirm(`Apagar o anexo "${displayFileName(name)}"? Não dá para desfazer.`)) return;
      const { error } = await supabaseClient.storage.from(CLIENT_BUCKET).remove([`${folder}/${name}`]);
      if (error) return toast("Não foi possível apagar", error.message);
      logActivity("Documento removido", `${label}: ${displayFileName(name)}.`, entity, record.id);
      renderFolderFiles(folder, record, entity, label);
    }));
  }

  const displayFileName = name => String(name).replace(/^\d{4}-\d{2}-\d{2}_([a-z0-9]+_)?/, "");

  function timeAgo(iso) {
    if (!iso) return "";
    const d = new Date(iso); if (isNaN(d)) return "";
    const min = Math.round((Date.now() - d.getTime()) / 60000);
    if (min < 1) return "agora";
    if (min < 60) return `há ${min} min`;
    if (min < 60 * 24) return `há ${Math.round(min / 60)} h`;
    if (min < 60 * 24 * 2) return "ontem";
    return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short" }).format(d);
  }
  const actorOf = a => personName(a.actorId, a.actorName || "");
  const dayLabel = iso => iso ? shortDate(String(iso).slice(0, 10) + "T12:00:00") : "";

  /* --- página -------------------------------------------------------------- */
  function clientsPage() {
    const all = state.data.clients || [];
    const live = all.filter(c => c.stage !== "cancelled");
    const inDelivery = live.filter(c => c.stage !== "delivered");
    const mrrActive = live.filter(c => c.stage === "delivered").reduce((s, c) => s + monthlyOf(c), 0);
    const mrrSigned = inDelivery.reduce((s, c) => s + monthlyOf(c), 0);
    const toReceive = live.reduce((s, c) => s + setupOpen(c), 0);
    const monthlyOpen = live.reduce((s, c) => s + openMonthly(c).reduce((t, p) => t + Number(p.value || 0), 0), 0);
    const late = live.filter(clientIsLate).length;
    const q = (state.clientsView.search || "").toLowerCase();
    const showCancelled = state.clientsView.showCancelled;
    const stages = CLIENT_STAGES.filter(s => s.id !== "cancelled" || showCancelled);
    const cancelled = all.filter(c => c.stage === "cancelled").length;
    const match = c => !q || [c.company, c.contact, c.service, c.notes].join(" ").toLowerCase().includes(q);
    return `<div class="grid grid-4">
        ${metric("briefcase","Em entrega",inDelivery.length,late?`${late} atrasado${late>1?"s":""}`:"em dia","Fechados ainda não entregues",late>0)}
        ${metric("money","Implantação a receber",money(toReceive),`${live.filter(c=>setupOpen(c)>0).length} clientes`,"Parcelas sem baixa")}
        ${metric("refresh","Recorrência ativa",money(mrrActive),monthlyOpen?`${money(monthlyOpen)} em aberto`:"/mês","Clientes já entregues",monthlyOpen>0)}
        ${metric("trend","Recorrência contratada",money(mrrActive + mrrSigned),`+${money(mrrSigned)}`,"Inclui quem ainda está em entrega")}
      </div>
      <div class="toolbar mt-18"><div class="toolbar-left"><div class="search-box">${icon("search")}<input class="input" id="client-search" placeholder="Buscar cliente, serviço ou observação" value="${escapeHtml(state.clientsView.search)}" /></div>${cancelled?`<button class="btn btn-ghost btn-sm" data-action="toggle-cancelled">${showCancelled?"Esconder":"Ver"} cancelados (${cancelled})</button>`:""}</div><div class="toolbar-right"><button class="btn btn-primary btn-sm" data-action="new-client">${icon("plus")} Novo cliente</button></div></div>
      <p class="kanban-hint">Toque em um cliente para abrir a ficha: etapa, pagamentos, acessos, anexos e histórico. No computador também dá para arrastar entre as colunas.</p>
      ${all.length ? `<div class="kanban ${stages.length===5?"kanban-5":""}" id="client-kanban">${stages.map(st => { const list = all.filter(c => c.stage === st.id && match(c)); return `<section class="kanban-column" data-client-stage="${st.id}"><div class="kanban-head"><div class="kanban-title"><span class="stage-dot" style="background:${st.color}"></span>${st.label}</div><span class="kanban-count">${list.length}</span></div><p class="kanban-sub">${st.hint}</p>${list.map(clientCard).join("")}</section>`; }).join("")}</div>`
      : `<article class="card"><div class="empty-state">${icon("briefcase",34)}<h3>Nenhum cliente fechado ainda</h3><p>Quem fechar com a Achilles entra aqui, com implantação, parcelas, mensalidade e o andamento da entrega.</p><button class="btn btn-primary btn-sm" style="margin-top:16px" data-action="new-client">${icon("plus")} Cadastrar cliente</button></div></article>`}`;
  }

  function clientCard(c) {
    const [payLabel, payClass] = SETUP_STATUS[setupStatusOf(c)];
    const monthly = monthlyOf(c);
    const late = clientIsLate(c);
    const owner = personName(c.owner);
    const inst = Number(c.setupInstallments || 1);
    const openM = openMonthly(c).length;
    return `<article class="lead-card client-card" draggable="true" data-client-id="${c.id}">
      <div class="lead-top"><div><div class="lead-company">${escapeHtml(c.company)}</div><div class="lead-contact">${escapeHtml(c.service || "Serviço a definir")}</div></div>${owner?`<span class="score" title="Responsável: ${escapeHtml(owner)}">${escapeHtml(initialsOf(owner))}</span>`:""}</div>
      <div class="client-money"><div><span>Implantação</span><strong>${money(c.setupValue)}</strong>${inst>1?`<small>${inst}x</small>`:""}</div><div><span>Mensal</span><strong>${monthly?money(monthly):"-"}</strong>${recurringItems(c).length>1?`<small>${recurringItems(c).length} itens</small>`:""}</div></div>
      <div class="lead-meta"><span class="tag ${payClass}">${payLabel}${setupStatusOf(c)==="partial"?` · falta ${money(setupOpen(c))}`:""}</span>${openM?`<span class="tag warning">${openM} mensal${openM>1?"idades":"idade"} em aberto</span>`:""}${c.due?`<span class="${late?"text-danger":""}">${late?"Atrasado · ":"Entrega "}${dayLabel(c.due)}</span>`:""}</div>
    </article>`;
  }

  function moveClientStage(id, stage) {
    const c = (state.data.clients || []).find(x => x.id === id);
    if (!c || c.stage === stage) return;
    const from = clientStage(c.stage).label;
    c.stage = stage;
    if (stage === "delivered") {
      if (!c.deliveredAt) c.deliveredAt = todayISO();
      if (!c.recurringStart && monthlyOf(c) > 0) c.recurringStart = todayISO();
    }
    logActivity("Etapa do cliente", `${c.company}: ${from} → ${clientStage(stage).label}.`, "client", c.id);
    saveData(); syncRecord("clients", c);
    toast("Etapa atualizada", `${c.company} foi para ${clientStage(stage).label}.`);
  }

  function clientHistory(id) {
    return (state.data.activities || []).filter(a => a.entity === "client" && a.entityId === id);
  }

  function paymentRow(c, p) {
    const late = !p.paidAt && p.due < todayISO();
    const key = p.kind === "setup" ? p.n : p.ref;
    return `<div class="pay-row ${p.paidAt ? "paid" : ""}">
      <button type="button" class="pay-check ${p.paidAt ? "on" : ""}" data-pay-toggle="${p.kind}" data-pay-key="${key}" data-client="${c.id}" aria-label="${p.paidAt ? "Desfazer baixa" : "Dar baixa"}" title="${p.paidAt ? "Desfazer baixa" : "Dar baixa"}">${p.paidAt ? icon("check", 14) : ""}</button>
      <div class="pay-info"><strong>${escapeHtml(p.label)}</strong><span>${p.paidAt ? `Pago em ${dayLabel(p.paidAt)}${p.paidByName ? ` · baixa por ${escapeHtml(p.paidByName)}` : ""}` : (p.kind === "setup" ? `Vence <input type="date" class="pay-due" data-pay-due="${p.n}" data-client="${c.id}" value="${p.due}" />` : `Vence ${dayLabel(p.due)}`)}${late ? ` <span class="text-danger">· vencida</span>` : ""}</span></div>
      <strong class="pay-value">${money(p.value)}</strong>
    </div>`;
  }

  function clientDetails(c) {
    const items = recurringItems(c);
    const hist = clientHistory(c.id);
    const site = safeExternalUrl(c.siteUrl || "");
    const inst = setupInstallments(c);
    const months = monthlyCharges(c);
    const tab = state.clientsView.tab || "overview";
    const tabs = [["overview","Resumo"],["payments","Pagamentos"],["vault","Acessos e anotações"],["files","Anexos"],["history","Histórico"]];
    const cell = (label, value) => `<div class="card card-pad"><div class="contact-label">${label}</div><div class="contact-value">${value}</div></div>`;
    let body = "";
    if (tab === "payments") {
      body = `<div class="contact-label">Implantação · ${money(c.setupValue)}${inst.length > 1 ? ` em ${inst.length}x` : ""}</div>
        <div class="pay-list">${inst.length ? inst.map(p => paymentRow(c, p)).join("") : `<p class="text-muted" style="font-size:11px">Sem valor de implantação.</p>`}</div>
        <div class="contact-label" style="margin-top:18px">Mensalidades · ${items.length ? `${money(monthlyOf(c))}/mês` : "sem recorrência"}</div>
        <div class="pay-list">${months.length ? months.map(p => paymentRow(c, p)).join("") : `<p class="text-muted" style="font-size:11px">${items.length ? "Defina em Editar a data em que a recorrência começa para os meses aparecerem aqui." : "Este cliente não tem mensalidade."}</p>`}</div>
        <p class="help" style="margin-top:12px">Clique no quadradinho para dar baixa. Clicar de novo desfaz. Toda baixa fica no histórico com o nome de quem fez.</p>`;
    } else if (tab === "vault") {
      body = `<p class="help" style="margin:0 0 10px">Escreva do jeito que quiser: logins, senhas, painéis, domínio, contatos, combinados. Só a equipe logada vê.</p>
        <div class="vault-wrap ${state.clientsView.vaultOpen ? "open" : ""}"><textarea class="textarea vault-text" id="client-vault" spellcheck="false" placeholder="Hostinger: email / senha&#10;Instagram: usuário / senha&#10;Domínio no Registro.br: ...">${escapeHtml(c.vault || "")}</textarea>${state.clientsView.vaultOpen ? "" : `<button type="button" class="vault-cover" data-action="vault-reveal">${icon("lock")} Mostrar acessos</button>`}</div>
        <div class="flex gap-8" style="margin-top:10px;justify-content:flex-end"><button class="btn btn-primary btn-sm" data-action="vault-save" data-client="${c.id}">${icon("check")} Salvar anotações</button></div>`;
    } else if (tab === "files") {
      body = `<label class="file-drop" for="entity-file-input">${icon("upload", 22)}<strong>Anexar documentos</strong><span>Contrato, proposta assinada, briefing, logo. Até 25 MB cada.</span><input type="file" id="entity-file-input" multiple hidden /></label>
        <div id="entity-files" class="file-list"><p class="text-muted" style="font-size:11px">${supabaseClient ? "Carregando anexos..." : "Anexos funcionam com o sistema conectado ao banco."}</p></div>`;
    } else if (tab === "history") {
      body = `<div class="compose-row"><input class="input" id="entity-note" placeholder="Ex.: enviei o layout; cliente pediu ajuste no menu" autocomplete="off" /><button class="btn btn-secondary" data-action="entity-note">${icon("plus")}</button></div>
        ${hist.length ? `<div class="activity-list" style="margin-top:14px">${hist.map(a => `<div class="activity-item"><span class="activity-mark"></span><div class="activity-content"><strong>${escapeHtml(a.title)}</strong><p>${escapeHtml(a.description || "")}</p></div><span class="activity-time">${escapeHtml(actorOf(a) || "")}${actorOf(a) ? " · " : ""}${escapeHtml(timeAgo(a.at || a.createdAt) || a.time || "")}</span></div>`).join("")}</div>` : `<p class="text-muted" style="font-size:11px;margin-top:12px">Nada registrado ainda.</p>`}
        <p class="text-muted" style="font-size:10px;margin-top:14px">Cadastrado por ${escapeHtml(personName(c.createdBy, "-"))}${c.createdAt ? ` em ${dayLabel(c.createdAt)}` : ""}${c.updatedBy && c.updatedBy !== c.createdBy ? ` · última alteração por ${escapeHtml(personName(c.updatedBy))}` : ""}</p>`;
    } else {
      const [payLabel, payClass] = SETUP_STATUS[setupStatusOf(c)];
      body = `<div class="form-group"><label class="label">Etapa da entrega</label><div class="stage-picker">${CLIENT_STAGES.map(s => `<button type="button" class="stage-chip ${c.stage === s.id ? "active" : ""}" data-client-stage-set="${s.id}" data-client="${c.id}" aria-pressed="${c.stage === s.id}"><span class="stage-dot" style="background:${s.color}"></span>${escapeHtml(s.label)}</button>`).join("")}</div></div>
        <div class="grid grid-2">
          ${cell("Implantação", `${money(c.setupValue)}${inst.length > 1 ? ` <span class="text-muted">em ${inst.length}x</span>` : ""}<br><span class="tag ${payClass}" style="margin-top:6px">${payLabel}</span> <span class="text-muted">recebido ${money(setupPaidOf(c))}</span>`)}
          ${cell("Recorrência", items.length ? items.map(i => `${escapeHtml(i.label)}: <strong>${money(i.value)}</strong>`).join("<br>") + (items.length > 1 ? `<br><span class="text-muted">Total ${money(monthlyOf(c))}/mês</span>` : "") + (c.recurringStart ? `<br><span class="text-muted">Desde ${dayLabel(c.recurringStart)}${c.billingDay ? `, vence dia ${c.billingDay}` : ""}</span>` : `<br><span class="text-muted">Início a definir</span>`) : `<span class="text-muted">Sem mensalidade</span>`)}
          ${cell("Prazo de entrega", c.due ? `${dayLabel(c.due)}${clientIsLate(c) ? ` <span class="text-danger">atrasado</span>` : ""}` : `<span class="text-muted">Sem prazo</span>`)}
          ${cell("Responsável", escapeHtml(personName(c.owner) || "A designar"))}
        </div>
        ${(c.contact || c.phone || c.email || site) ? `<div class="contact-section"><div class="contact-label">Contato</div><div class="contact-value">${escapeHtml([c.contact, c.phone, c.email].filter(Boolean).join(" · "))}${site ? `<br><a href="${escapeHtml(site)}" target="_blank" rel="noopener" class="text-gold">${escapeHtml(c.siteUrl)}</a>` : ""}</div></div>` : ""}
        ${c.notes ? `<div class="contact-section"><div class="contact-label">Escopo e combinados</div><div class="contact-value text-muted" style="white-space:pre-line">${escapeHtml(c.notes)}</div></div>` : ""}`;
    }
    return `<div class="client-tabs" role="tablist">${tabs.map(([id, label]) => `<button type="button" class="${tab === id ? "active" : ""}" data-client-tab="${id}">${label}</button>`).join("")}</div><div class="client-tab-body">${body}</div>`;
  }

  function clientForm(c = {}) {
    const v = c;
    const items = c.id ? recurringItems(c) : [];
    const rows = items.length ? items : [{ label: "Manutenção do site", value: "" }];
    const team = state.data.team || [];
    const opt = (val, label, cur) => `<option value="${val}" ${String(cur) === String(val) ? "selected" : ""}>${escapeHtml(label)}</option>`;
    return `<form id="modal-form" class="form-grid">
      <div class="form-group"><label class="label">Cliente</label><input class="input" name="company" value="${escapeHtml(v.company || "")}" required /></div>
      <div class="form-group"><label class="label">Serviço</label><input class="input" name="service" list="client-services" value="${escapeHtml(v.service || "")}" placeholder="Site, sistema, social media" /><datalist id="client-services">${state.data.services.map(s => `<option value="${escapeHtml(s.name)}">`).join("")}<option value="Social media"></datalist></div>
      <div class="form-group"><label class="label">Contato</label><input class="input" name="contact" value="${escapeHtml(v.contact || "")}" /></div>
      <div class="form-group"><label class="label">WhatsApp</label><input class="input" name="phone" value="${escapeHtml(v.phone || "")}" /></div>
      <div class="form-group"><label class="label">Valor da implantação</label><input class="input" name="setupValue" type="number" step="0.01" min="0" value="${v.setupValue ?? ""}" /></div>
      <div class="form-group"><label class="label">Parcelas</label><input class="input" name="setupInstallments" type="number" min="1" max="48" value="${v.setupInstallments || 1}" /><div class="help">A 1ª vence na data de fechamento; as outras, mês a mês. Dá para ajustar cada vencimento na aba Pagamentos.</div></div>
      <div class="form-group full"><label class="label">Recorrência mensal</label><div id="recurring-rows">${rows.map(recurringRow).join("")}</div><button type="button" class="btn btn-ghost btn-sm" data-action="add-recurring" style="margin-top:6px">${icon("plus")} Outro item mensal</button><div class="help">Ex.: manutenção do site e social media como itens separados. Deixe o valor em branco se não tiver.</div></div>
      <div class="form-group"><label class="label">Recorrência a partir de</label><input class="input" name="recurringStart" type="date" value="${v.recurringStart || ""}" /></div>
      <div class="form-group"><label class="label">Dia de vencimento</label><input class="input" name="billingDay" type="number" min="1" max="31" value="${v.billingDay || ""}" placeholder="10" /></div>
      <div class="form-group"><label class="label">Fechado em</label><input class="input" name="closedAt" type="date" value="${v.closedAt || todayISO()}" /></div>
      <div class="form-group"><label class="label">Prazo de entrega</label><input class="input" name="due" type="date" value="${v.due || ""}" /></div>
      <div class="form-group"><label class="label">Etapa</label><select class="select" name="stage">${CLIENT_STAGES.map(s => opt(s.id, s.label, v.stage || "closed")).join("")}</select></div>
      <div class="form-group"><label class="label">Responsável</label><select class="select" name="owner"><option value="">A designar</option>${team.map(m => opt(m.id, m.name, v.owner || "")).join("")}</select></div>
      <div class="form-group full"><label class="label">Site / link</label><input class="input" name="siteUrl" value="${escapeHtml(v.siteUrl || "")}" placeholder="https://" /></div>
      <div class="form-group full"><label class="label">Escopo e combinados</label><textarea class="textarea" name="notes">${escapeHtml(v.notes || "")}</textarea></div>
    </form>`;
  }

  function recurringRow(item = {}) {
    return `<div class="recurring-row"><input class="input" name="recLabel" placeholder="Descrição" value="${escapeHtml(item.label || "")}" /><input class="input" name="recValue" type="number" step="0.01" min="0" placeholder="R$ / mês" value="${item.value === "" || item.value == null ? "" : item.value}" /><button type="button" class="icon-btn" data-action="remove-recurring" aria-label="Remover item">${icon("close", 14)}</button></div>`;
  }

  function saveClientFromForm(id) {
    const form = document.getElementById("modal-form");
    if (!form.reportValidity()) return null;
    const f = new FormData(form);
    const labels = f.getAll("recLabel"), values = f.getAll("recValue");
    const items = labels.map((label, i) => ({ label: String(label).trim() || "Mensalidade", value: Number(values[i] || 0) })).filter(i => i.value > 0);
    const num = k => Number(f.get(k) || 0);
    const existing = (state.data.clients || []).find(x => x.id === id);
    const c = existing || { id: uid("cli"), createdAt: new Date().toISOString(), createdBy: currentUser().id, organizationId: currentUser().orgId || null, payments: [], vault: "" };
    const before = existing ? { ...existing } : null;
    Object.assign(c, {
      company: String(f.get("company")).trim(), service: f.get("service"), contact: f.get("contact"), phone: f.get("phone"),
      setupValue: num("setupValue"), setupInstallments: Math.max(1, Math.min(48, num("setupInstallments") || 1)),
      recurringItems: items, monthlyValue: items.reduce((s, i) => s + i.value, 0),
      billingDay: num("billingDay") || null, recurringStart: f.get("recurringStart") || null, closedAt: f.get("closedAt") || null, due: f.get("due") || null,
      stage: f.get("stage"), owner: f.get("owner") || null, siteUrl: f.get("siteUrl"), notes: f.get("notes")
    });
    // Parcelas que deixaram de existir (menos parcelas) saem; as pagas ficam.
    c.payments = paymentsOf(c).filter(p => p.kind !== "setup" || p.n <= c.setupInstallments || p.paidAt);
    c.setupPaid = setupPaidOf(c); c.setupStatus = setupStatusOf(c);
    if (!existing) {
      state.data.clients = [c, ...(state.data.clients || [])];
      logActivity("Cliente cadastrado", `${c.company} · implantação ${money(c.setupValue)}${c.monthlyValue ? ` + ${money(c.monthlyValue)}/mês` : ""}.`, "client", c.id);
    } else {
      const changes = [];
      if (before.stage !== c.stage) changes.push(`etapa ${clientStage(before.stage).label} → ${clientStage(c.stage).label}`);
      if (Number(before.setupValue || 0) !== c.setupValue) changes.push(`implantação ${money(before.setupValue)} → ${money(c.setupValue)}`);
      if (Number(before.setupInstallments || 1) !== c.setupInstallments) changes.push(`parcelas ${before.setupInstallments || 1} → ${c.setupInstallments}`);
      if (monthlyOf(before) !== c.monthlyValue) changes.push(`mensal ${money(monthlyOf(before))} → ${money(c.monthlyValue)}`);
      if ((before.due || "") !== (c.due || "")) changes.push(`prazo ${before.due ? dayLabel(before.due) : "-"} → ${c.due ? dayLabel(c.due) : "-"}`);
      if ((before.owner || "") !== (c.owner || "")) changes.push(`responsável ${personName(before.owner, "-")} → ${personName(c.owner, "-")}`);
      logActivity("Cliente atualizado", `${c.company}${changes.length ? `: ${changes.join("; ")}` : ""}.`, "client", c.id);
    }
    c.updatedBy = currentUser().id;
    saveData(); syncRecord("clients", c);
    return c;
  }

  function bindClients() {
    let dragged = null;
    document.querySelectorAll(".client-card").forEach(card => {
      card.addEventListener("dragstart", () => { dragged = card.dataset.clientId; card.classList.add("dragging"); });
      card.addEventListener("dragend", () => { card.classList.remove("dragging"); document.querySelectorAll(".kanban-column").forEach(c => c.classList.remove("drag-over")); });
      card.addEventListener("click", () => { state.clientsView.tab = "overview"; state.clientsView.vaultOpen = false; openModal("client-details", card.dataset.clientId); });
    });
    document.querySelectorAll("[data-client-stage]").forEach(col => {
      col.addEventListener("dragover", e => { e.preventDefault(); col.classList.add("drag-over"); });
      col.addEventListener("dragleave", () => col.classList.remove("drag-over"));
      col.addEventListener("drop", e => { e.preventDefault(); if (!dragged) return; moveClientStage(dragged, col.dataset.clientStage); render(); });
    });
    document.querySelectorAll('[data-action="new-client"]').forEach(b => b.addEventListener("click", () => openModal("client")));
    document.querySelector('[data-action="toggle-cancelled"]')?.addEventListener("click", () => { state.clientsView.showCancelled = !state.clientsView.showCancelled; renderCurrentPage(); });
    document.getElementById("client-search")?.addEventListener("input", e => {
      state.clientsView.search = e.target.value;
      const q = e.target.value.toLowerCase();
      document.querySelectorAll(".client-card").forEach(card => { card.style.display = card.textContent.toLowerCase().includes(q) ? "" : "none"; });
    });
  }

  /* Eventos da ficha. Chamado por bindModalEvents. Redesenha o modal e,
     por baixo, a página, para o card refletir a baixa na hora. */
  function bindClientModal(type, id) {
    const c = (state.data.clients || []).find(x => x.id === id);
    const refresh = () => { if (state.route === "clients") renderCurrentPage(); renderModal(); };
    document.querySelector('[data-action="save-client"]')?.addEventListener("click", () => {
      const saved = saveClientFromForm(id); if (!saved) return;
      toast(id ? "Cliente atualizado" : "Cliente cadastrado", saved.company);
      state.clientsView.tab = "overview";
      state.modal = { type: "client-details", id: saved.id };
      refresh();
    });
    document.querySelector('[data-action="add-recurring"]')?.addEventListener("click", () => {
      document.getElementById("recurring-rows").insertAdjacentHTML("beforeend", recurringRow());
      bindRecurringRemove();
    });
    bindRecurringRemove();
    if (!c) return;
    document.querySelector('[data-action="edit-client"]')?.addEventListener("click", () => openModal("client", c.id));
    document.querySelector('[data-action="client-whatsapp"]')?.addEventListener("click", () => openWhatsApp(c.phone, `${greeting()}, ${String(c.contact || "").split(" ")[0] || "tudo bem"}!`));
    document.querySelectorAll("[data-client-tab]").forEach(b => b.addEventListener("click", () => { state.clientsView.tab = b.dataset.clientTab; renderModal(); }));
    document.querySelectorAll("[data-client-stage-set]").forEach(b => b.addEventListener("click", () => { moveClientStage(c.id, b.dataset.clientStageSet); refresh(); }));
    document.querySelectorAll("[data-pay-toggle]").forEach(b => b.addEventListener("click", () => { togglePayment(c.id, b.dataset.payToggle, b.dataset.payKey); refresh(); }));
    document.querySelectorAll("[data-pay-due]").forEach(inp => inp.addEventListener("change", () => { setPaymentDue(c.id, inp.dataset.payDue, inp.value); refresh(); }));
    document.querySelector('[data-action="vault-reveal"]')?.addEventListener("click", () => { state.clientsView.vaultOpen = true; renderModal(); document.getElementById("client-vault")?.focus(); });
    document.querySelector('[data-action="vault-save"]')?.addEventListener("click", () => {
      const text = document.getElementById("client-vault").value;
      if ((c.vault || "") === text) return toast("Nada mudou", "As anotações já estavam salvas.");
      c.vault = text; c.updatedBy = currentUser().id;
      // O conteúdo não vai para o histórico, só o fato de ter mudado.
      logActivity("Acessos atualizados", `${c.company}: anotações de acesso editadas.`, "client", c.id);
      saveData(); syncRecord("clients", c);
      toast("Anotações salvas", c.company);
    });
    bindEntityExtras(c, "client", clientFolder(c), c.company);
  }

  function bindRecurringRemove() {
    document.querySelectorAll('[data-action="remove-recurring"]').forEach(b => { b.onclick = () => { const rows = document.querySelectorAll(".recurring-row"); if (rows.length > 1) b.closest(".recurring-row").remove(); else b.closest(".recurring-row").querySelectorAll("input").forEach(i => i.value = ""); }; });
  }

  /* ---------------------------------------------------------------------
     Propostas: é aqui que o fluxo começa. Quem ainda está só sendo
     prospectado não entra no sistema como cliente; quem recebeu proposta
     entra aqui, e a proposta fechada vira cliente com um clique.
     --------------------------------------------------------------------- */
  const PROPOSAL_STAGES = [
    {id:"draft", label:"Rascunho", hint:"Ainda não enviada", color:"#837b6c"},
    {id:"sent", label:"Enviada", hint:"Aguardando resposta", color:"#7fa9d8"},
    {id:"review", label:"Negociando", hint:"Ajustando valor ou escopo", color:"#e08a3c"},
    {id:"accepted", label:"Fechada", hint:"Virou cliente", color:"#5fc98b"},
    {id:"rejected", label:"Recusada", hint:"Disse não", color:"#e5674e"},
    {id:"expired", label:"Sem resposta", hint:"Esfriou", color:"#5d574c"}
  ];
  const proposalStage = id => PROPOSAL_STAGES.find(s => s.id === id) || PROPOSAL_STAGES[0];
  const proposalOpen = p => ["draft","sent","review"].includes(p.status);

  function proposalsPage() {
    const all = state.data.proposals || [];
    const open = all.filter(p => ["sent","review"].includes(p.status));
    const decided = all.filter(p => ["accepted","rejected","expired"].includes(p.status));
    const won = all.filter(p => p.status === "accepted");
    const rate = decided.length ? Math.round(won.length / decided.length * 100) : 0;
    const showClosed = state.proposalsView.showClosed;
    const stages = PROPOSAL_STAGES.filter(s => showClosed || !["rejected","expired"].includes(s.id));
    const lost = all.filter(p => ["rejected","expired"].includes(p.status)).length;
    return `<div class="grid grid-4">
        ${metric("file","Propostas abertas",open.length,`${all.filter(p=>p.status==="draft").length} rascunho${all.filter(p=>p.status==="draft").length===1?"":"s"}`,"Enviadas ou negociando")}
        ${metric("money","Implantação em aberto",money(open.reduce((s,p)=>s+Number(p.value||0),0)),"","Soma das propostas abertas")}
        ${metric("refresh","Mensalidade em aberto",money(open.reduce((s,p)=>s+monthlyOf(p),0)),"/mês","Se todas fecharem")}
        ${metric("trend","Taxa de fechamento",`${rate}%`,`${won.length} de ${decided.length}`,"Entre as que já tiveram resposta")}
      </div>
      <div class="toolbar mt-18"><div class="toolbar-left"><div class="search-box">${icon("search")}<input class="input" id="proposal-search" placeholder="Buscar cliente ou serviço" /></div>${lost?`<button class="btn btn-ghost btn-sm" data-action="toggle-closed-proposals">${showClosed?"Esconder":"Ver"} recusadas e sem resposta (${lost})</button>`:""}</div><div class="toolbar-right"><button class="btn btn-primary btn-sm" data-action="new-proposal">${icon("plus")} Nova proposta</button></div></div>
      ${all.length ? `<div class="kanban ${stages.length===4?"kanban-4":""}">${stages.map(st => { const list = all.filter(p => p.status === st.id); return `<section class="kanban-column" data-proposal-stage="${st.id}"><div class="kanban-head"><div class="kanban-title"><span class="stage-dot" style="background:${st.color}"></span>${st.label}</div><span class="kanban-count">${list.length}</span></div><p class="kanban-sub">${st.hint}</p>${list.map(proposalCard).join("")}</section>`; }).join("")}</div>`
      : `<article class="card"><div class="empty-state">${icon("file",34)}<h3>Nenhuma proposta ainda</h3><p>Cadastre aqui toda proposta enviada, com implantação, mensalidade e o PDF. Quando fechar, ela vira cliente com um clique.</p><button class="btn btn-primary btn-sm" style="margin-top:16px" data-action="new-proposal">${icon("plus")} Nova proposta</button></div></article>`}`;
  }

  function proposalCard(p) {
    const monthly = monthlyOf(p);
    const when = p.sentAt || p.createdAt;
    const stale = p.status === "sent" && when && (Date.now() - new Date(String(when).slice(0,10) + "T12:00:00")) / 86400000 > 10;
    return `<article class="lead-card proposal-card" draggable="true" data-proposal-id="${p.id}">
      <div class="lead-top"><div><div class="lead-company">${escapeHtml(p.client)}</div><div class="lead-contact">${escapeHtml(p.service || "Serviço a definir")}</div></div></div>
      <div class="client-money"><div><span>Implantação</span><strong>${money(p.value)}</strong></div><div><span>Mensal</span><strong>${monthly?money(monthly):"-"}</strong></div></div>
      <div class="lead-meta">${when?`<span class="${stale?"text-danger":""}">${p.status==="draft"?"Criada":"Enviada"} ${dayLabel(when)}${stale?" · cobrar retorno":""}</span>`:"<span></span>"}${p.clientId?`<span class="tag gold">Cliente</span>`:""}</div>
    </article>`;
  }

  function moveProposalStage(id, status) {
    const p = (state.data.proposals || []).find(x => x.id === id);
    if (!p || p.status === status) return;
    const from = proposalStage(p.status).label;
    p.status = status;
    if (status === "sent" && !p.sentAt) p.sentAt = todayISO();
    logActivity("Proposta", `${p.client}: ${from} → ${proposalStage(status).label}.`, "proposal", p.id);
    saveData(); syncRecord("proposals", p);
    if (status === "accepted" && !p.clientId) toast("Proposta fechada", `Abra a proposta e clique em "Criar cliente" para levar ${p.client} para Clientes.`);
  }

  function proposalToClient(id) {
    const p = (state.data.proposals || []).find(x => x.id === id); if (!p) return null;
    const existing = p.clientId && (state.data.clients || []).find(c => c.id === p.clientId);
    if (existing) return existing;
    const me = currentUser();
    const c = {
      id: uid("cli"), company: p.client, contact: p.contact || "", phone: p.phone || "", email: p.email || "",
      service: p.service, stage: "closed", setupValue: Number(p.value || 0), setupInstallments: Number(p.setupInstallments || 1),
      recurringItems: recurringItems(p), monthlyValue: monthlyOf(p), closedAt: todayISO(), notes: p.notes || "",
      proposalId: p.id, payments: [], vault: "", createdAt: new Date().toISOString(), createdBy: me.id,
      organizationId: p.organizationId || me.orgId || null, owner: me.id === "local" ? null : me.id
    };
    c.setupPaid = 0; c.setupStatus = "pending";
    state.data.clients = [c, ...(state.data.clients || [])];
    p.clientId = c.id; p.status = "accepted";
    logActivity("Cliente cadastrado", `${c.company} veio da proposta fechada (${money(c.setupValue)}${c.monthlyValue?` + ${money(c.monthlyValue)}/mês`:""}).`, "client", c.id);
    logActivity("Proposta", `${p.client}: virou cliente.`, "proposal", p.id);
    saveData(); syncRecord("clients", c); syncRecord("proposals", p);
    return c;
  }

  function proposalDetails(p) {
    const tab = state.proposalsView.tab || "overview";
    const tabs = [["overview","Resumo"],["files","Arquivos"],["history","Histórico"]];
    const items = recurringItems(p);
    const cell = (label, value) => `<div class="card card-pad"><div class="contact-label">${label}</div><div class="contact-value">${value}</div></div>`;
    let body;
    if (tab === "files") {
      body = `<label class="file-drop" for="entity-file-input">${icon("upload", 22)}<strong>Anexar PDF da proposta</strong><span>Proposta, apresentação, orçamento. Até 25 MB cada.</span><input type="file" id="entity-file-input" multiple hidden /></label>
        <div id="entity-files" class="file-list"><p class="text-muted" style="font-size:11px">${supabaseClient ? "Carregando arquivos..." : "Arquivos funcionam com o sistema conectado ao banco."}</p></div>`;
    } else if (tab === "history") {
      const hist = (state.data.activities || []).filter(a => a.entity === "proposal" && a.entityId === p.id);
      body = `<div class="compose-row"><input class="input" id="entity-note" placeholder="Ex.: cliente pediu para parcelar em 3x" autocomplete="off" /><button class="btn btn-secondary" data-action="entity-note">${icon("plus")}</button></div>
        ${hist.length ? `<div class="activity-list" style="margin-top:14px">${hist.map(a => `<div class="activity-item"><span class="activity-mark"></span><div class="activity-content"><strong>${escapeHtml(a.title)}</strong><p>${escapeHtml(a.description || "")}</p></div><span class="activity-time">${escapeHtml(actorOf(a) || "")}${actorOf(a) ? " · " : ""}${escapeHtml(timeAgo(a.at || a.createdAt) || "")}</span></div>`).join("")}</div>` : `<p class="text-muted" style="font-size:11px;margin-top:12px">Nada registrado ainda.</p>`}
        <p class="text-muted" style="font-size:10px;margin-top:14px">Cadastrada por ${escapeHtml(personName(p.createdBy, "-"))}${p.createdAt ? ` em ${dayLabel(p.createdAt)}` : ""}</p>`;
    } else {
      const client = p.clientId && (state.data.clients || []).find(c => c.id === p.clientId);
      body = `<div class="form-group"><label class="label">Situação</label><div class="stage-picker">${PROPOSAL_STAGES.map(s => `<button type="button" class="stage-chip ${p.status === s.id ? "active" : ""}" data-proposal-stage-set="${s.id}" aria-pressed="${p.status === s.id}"><span class="stage-dot" style="background:${s.color}"></span>${escapeHtml(s.label)}</button>`).join("")}</div></div>
        <div class="grid grid-2">
          ${cell("Implantação", `${money(p.value)}${Number(p.setupInstallments||1) > 1 ? ` <span class="text-muted">em ${p.setupInstallments}x</span>` : ""}`)}
          ${cell("Mensalidade", items.length ? items.map(i => `${escapeHtml(i.label)}: <strong>${money(i.value)}</strong>`).join("<br>") : `<span class="text-muted">Sem mensalidade</span>`)}
          ${cell("Enviada em", p.sentAt ? dayLabel(p.sentAt) : `<span class="text-muted">Não enviada</span>`)}
          ${cell("Validade", p.validUntil ? dayLabel(p.validUntil) : `<span class="text-muted">-</span>`)}
        </div>
        ${(p.contact || p.phone) ? `<div class="contact-section"><div class="contact-label">Contato</div><div class="contact-value">${escapeHtml([p.contact, p.phone].filter(Boolean).join(" · "))}</div></div>` : ""}
        ${p.notes ? `<div class="contact-section"><div class="contact-label">Escopo e observações</div><div class="contact-value text-muted" style="white-space:pre-line">${escapeHtml(p.notes)}</div></div>` : ""}
        ${client ? `<div class="contact-section"><div class="contact-label">Cliente</div><div class="contact-value"><button class="btn btn-ghost btn-sm" data-action="open-proposal-client" data-client="${client.id}">${icon("briefcase")} Abrir ${escapeHtml(client.company)}</button></div></div>` : ""}`;
    }
    return `<div class="client-tabs" role="tablist">${tabs.map(([id, label]) => `<button type="button" class="${tab === id ? "active" : ""}" data-proposal-tab="${id}">${label}</button>`).join("")}</div><div class="client-tab-body">${body}</div>`;
  }

  function proposalForm(p = {}) {
    const items = p.id ? recurringItems(p) : [];
    const rows = items.length ? items : [{ label: "Mensalidade", value: "" }];
    const opt = (val, label, cur) => `<option value="${val}" ${String(cur) === String(val) ? "selected" : ""}>${escapeHtml(label)}</option>`;
    return `<form id="modal-form" class="form-grid">
      <div class="form-group"><label class="label">Cliente</label><input class="input" name="client" value="${escapeHtml(p.client || "")}" required /></div>
      <div class="form-group"><label class="label">Serviço</label><input class="input" name="service" list="proposal-services" value="${escapeHtml(p.service || "")}" placeholder="Site, sistema, social media" /><datalist id="proposal-services">${state.data.services.map(s => `<option value="${escapeHtml(s.name)}">`).join("")}<option value="Social media"></datalist></div>
      <div class="form-group"><label class="label">Contato</label><input class="input" name="contact" value="${escapeHtml(p.contact || "")}" /></div>
      <div class="form-group"><label class="label">WhatsApp</label><input class="input" name="phone" value="${escapeHtml(p.phone || "")}" /></div>
      <div class="form-group"><label class="label">Implantação</label><input class="input" name="value" type="number" step="0.01" min="0" value="${p.value ?? ""}" /></div>
      <div class="form-group"><label class="label">Parcelas previstas</label><input class="input" name="setupInstallments" type="number" min="1" max="48" value="${p.setupInstallments || 1}" /></div>
      <div class="form-group full"><label class="label">Mensalidade</label><div id="recurring-rows">${rows.map(recurringRow).join("")}</div><button type="button" class="btn btn-ghost btn-sm" data-action="add-recurring" style="margin-top:6px">${icon("plus")} Outro item mensal</button></div>
      <div class="form-group"><label class="label">Situação</label><select class="select" name="status">${PROPOSAL_STAGES.map(s => opt(s.id, s.label, p.status || "sent")).join("")}</select></div>
      <div class="form-group"><label class="label">Enviada em</label><input class="input" name="sentAt" type="date" value="${p.sentAt || (p.id ? "" : todayISO())}" /></div>
      <div class="form-group"><label class="label">Validade</label><input class="input" name="validUntil" type="date" value="${p.validUntil || ""}" /></div>
      <div class="form-group full"><label class="label">Escopo e observações</label><textarea class="textarea" name="notes">${escapeHtml(p.notes || "")}</textarea></div>
    </form>`;
  }

  function saveProposalFromForm(id) {
    const form = document.getElementById("modal-form");
    if (!form.reportValidity()) return null;
    const f = new FormData(form);
    const labels = f.getAll("recLabel"), values = f.getAll("recValue");
    const items = labels.map((label, i) => ({ label: String(label).trim() || "Mensalidade", value: Number(values[i] || 0) })).filter(i => i.value > 0);
    const existing = (state.data.proposals || []).find(x => x.id === id);
    const me = currentUser();
    const p = existing || { id: uid("prop"), createdAt: new Date().toISOString(), createdBy: me.id, organizationId: me.orgId || null, content: {} };
    const before = existing ? { ...existing } : null;
    Object.assign(p, {
      client: String(f.get("client")).trim(), service: f.get("service"), contact: f.get("contact"), phone: f.get("phone"),
      value: Number(f.get("value") || 0), setupInstallments: Math.max(1, Number(f.get("setupInstallments") || 1)),
      recurringItems: items, monthlyValue: items.reduce((s, i) => s + i.value, 0),
      status: f.get("status"), sentAt: f.get("sentAt") || null, validUntil: f.get("validUntil") || null, notes: f.get("notes")
    });
    if (!existing) {
      state.data.proposals = [p, ...(state.data.proposals || [])];
      logActivity("Proposta cadastrada", `${p.client} · ${money(p.value)}${p.monthlyValue ? ` + ${money(p.monthlyValue)}/mês` : ""}.`, "proposal", p.id);
    } else {
      const ch = [];
      if (before.status !== p.status) ch.push(`${proposalStage(before.status).label} → ${proposalStage(p.status).label}`);
      if (Number(before.value || 0) !== p.value) ch.push(`implantação ${money(before.value)} → ${money(p.value)}`);
      if (monthlyOf(before) !== p.monthlyValue) ch.push(`mensal ${money(monthlyOf(before))} → ${money(p.monthlyValue)}`);
      logActivity("Proposta atualizada", `${p.client}${ch.length ? `: ${ch.join("; ")}` : ""}.`, "proposal", p.id);
    }
    saveData(); syncRecord("proposals", p);
    return p;
  }

  function bindProposalsPage() {
    let dragged = null;
    document.querySelectorAll(".proposal-card").forEach(card => {
      card.addEventListener("dragstart", () => { dragged = card.dataset.proposalId; card.classList.add("dragging"); });
      card.addEventListener("dragend", () => { card.classList.remove("dragging"); document.querySelectorAll(".kanban-column").forEach(c => c.classList.remove("drag-over")); });
      card.addEventListener("click", () => { state.proposalsView.tab = "overview"; openModal("proposal-details", card.dataset.proposalId); });
    });
    document.querySelectorAll("[data-proposal-stage]").forEach(col => {
      col.addEventListener("dragover", e => { e.preventDefault(); col.classList.add("drag-over"); });
      col.addEventListener("dragleave", () => col.classList.remove("drag-over"));
      col.addEventListener("drop", e => { e.preventDefault(); if (!dragged) return; moveProposalStage(dragged, col.dataset.proposalStage); render(); });
    });
    document.querySelectorAll('[data-action="new-proposal"]').forEach(b => b.addEventListener("click", () => openModal("proposal")));
    document.querySelector('[data-action="toggle-closed-proposals"]')?.addEventListener("click", () => { state.proposalsView.showClosed = !state.proposalsView.showClosed; renderCurrentPage(); });
    document.getElementById("proposal-search")?.addEventListener("input", e => {
      const q = e.target.value.toLowerCase();
      document.querySelectorAll(".proposal-card").forEach(card => { card.style.display = card.textContent.toLowerCase().includes(q) ? "" : "none"; });
    });
  }

  function bindProposalModal(type, id) {
    const refresh = () => { if (["proposals","dashboard"].includes(state.route)) renderCurrentPage(); renderModal(); };
    document.querySelector('[data-action="save-proposal"]')?.addEventListener("click", () => {
      const saved = saveProposalFromForm(id); if (!saved) return;
      toast(id ? "Proposta atualizada" : "Proposta cadastrada", saved.client);
      state.proposalsView.tab = "overview";
      state.modal = { type: "proposal-details", id: saved.id };
      refresh();
    });
    document.querySelector('[data-action="add-recurring"]')?.addEventListener("click", () => {
      document.getElementById("recurring-rows").insertAdjacentHTML("beforeend", recurringRow());
      bindRecurringRemove();
    });
    bindRecurringRemove();
    const p = (state.data.proposals || []).find(x => x.id === id);
    if (!p || type !== "proposal-details") return;
    document.querySelector('[data-action="edit-proposal"]')?.addEventListener("click", () => openModal("proposal", p.id));
    document.querySelectorAll("[data-proposal-tab]").forEach(b => b.addEventListener("click", () => { state.proposalsView.tab = b.dataset.proposalTab; renderModal(); }));
    document.querySelectorAll("[data-proposal-stage-set]").forEach(b => b.addEventListener("click", () => { moveProposalStage(p.id, b.dataset.proposalStageSet); refresh(); }));
    document.querySelector('[data-action="proposal-to-client"]')?.addEventListener("click", () => {
      const c = proposalToClient(p.id); if (!c) return;
      toast("Cliente criado", `${c.company} está em Clientes. Confira parcelas e datas.`);
      state.route = "clients"; state.clientsView.tab = "overview"; render(); openModal("client-details", c.id);
    });
    document.querySelector('[data-action="open-proposal-client"]')?.addEventListener("click", e => { state.route = "clients"; state.clientsView.tab = "overview"; render(); openModal("client-details", e.currentTarget.dataset.client); });
    bindEntityExtras(p, "proposal", proposalFolder(p), p.client);
  }

  const proposalFolder = p => { const org = p.organizationId || p.organization_id; return org ? `${org}/${p.id}` : null; };

  /* Anotação e arquivos são iguais em cliente e proposta: só muda a pasta. */
  function bindEntityExtras(record, entity, folder, label) {
    const note = document.getElementById("entity-note");
    const addNote = () => { const text = note.value.trim(); if (!text) return; logActivity("Anotação", `${label}: ${text}`, entity, record.id); renderModal(); };
    document.querySelector('[data-action="entity-note"]')?.addEventListener("click", addNote);
    note?.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); addNote(); } });
    const input = document.getElementById("entity-file-input");
    if (!input) return;
    renderFolderFiles(folder, record, entity, label);
    input.addEventListener("change", async () => { const files = [...input.files]; input.value = ""; if (!files.length) return; await uploadToFolder(folder, files, record, entity, label); renderFolderFiles(folder, record, entity, label); });
  }

  /* --- dashboard ---------------------------------------------------------- */
  function dueRows(daysAhead = 40) {
    const limit = new Date(Date.now() + daysAhead * 86400000).toISOString().slice(0, 10);
    const rows = [];
    for (const c of (state.data.clients || []).filter(c => c.stage !== "cancelled")) {
      for (const p of [...setupInstallments(c), ...monthlyCharges(c)]) {
        if (!p.paidAt && p.due <= limit) rows.push({ ...p, client: c });
      }
    }
    return rows.sort((a, b) => a.due.localeCompare(b.due));
  }

  function dashboardPage() {
    const clients = (state.data.clients || []).filter(c => c.stage !== "cancelled");
    const proposals = state.data.proposals || [];
    const inDelivery = clients.filter(c => c.stage !== "delivered");
    const late = inDelivery.filter(clientIsLate).length;
    const mrr = clients.filter(c => c.stage === "delivered").reduce((s, c) => s + monthlyOf(c), 0);
    const mrrSigned = clients.reduce((s, c) => s + monthlyOf(c), 0);
    const open = proposals.filter(p => ["sent","review"].includes(p.status));
    const due = dueRows(40);
    const overdue = due.filter(r => r.due < todayISO());
    const receivable = clients.reduce((s, c) => s + setupOpen(c), 0);
    const pending = state.data.tasks.filter(t => !t.done).length;
    const funnel = PROPOSAL_STAGES.map(s => ({ ...s, n: proposals.filter(p => p.status === s.id).length }));
    const maxF = Math.max(1, ...funnel.map(f => f.n));
    return `
      <section class="hero">
        <div class="hero-grid">
          <div><span class="eyebrow">Carteira da Achilles</span><h2>Da proposta <span>à recorrência.</span></h2><p>Propostas enviadas, clientes fechados, entregas e recebimentos em um só lugar. A captação continua na aba própria e só entra aqui quem recebeu proposta.</p></div>
          <div class="hero-actions"><button class="btn btn-primary" data-action="new-proposal">${icon("plus")} Nova proposta</button><button class="btn btn-secondary" data-route="clients">${icon("briefcase")} Ver clientes</button></div>
        </div>
      </section>
      <div class="grid grid-4 mt-18">
        ${metric("refresh","Recorrência ativa",money(mrr),`${money(mrrSigned)} contratada`,"Por mês, clientes entregues")}
        ${metric("money","A receber",money(receivable),overdue.length?`${overdue.length} vencido${overdue.length>1?"s":""}`:"em dia","Implantações sem baixa",overdue.length>0)}
        ${metric("file","Propostas abertas",open.length,money(open.reduce((s,p)=>s+Number(p.value||0),0)),"Enviadas ou negociando")}
        ${metric("briefcase","Em entrega",inDelivery.length,late?`${late} atrasado${late>1?"s":""}`:"em dia","Fechados ainda não entregues",late>0)}
      </div>
      <div class="grid grid-3 mt-18">
        <article class="card card-pad" style="grid-column:span 2">
          <div class="card-head"><div><h3 class="card-title">Recebimentos</h3><p class="card-subtitle">Parcelas e mensalidades vencidas ou vencendo nos próximos 40 dias.</p></div><button class="btn btn-ghost btn-sm" data-route="clients">Clientes</button></div>
          ${due.length ? `<div class="pay-list">${due.slice(0, 8).map(r => `<div class="pay-row dash-pay" data-open-client="${r.client.id}"><div class="pay-info"><strong>${escapeHtml(r.client.company)} · ${escapeHtml(r.label)}</strong><span class="${r.due < todayISO() ? "text-danger" : ""}">${r.due < todayISO() ? "Venceu" : "Vence"} ${dayLabel(r.due)}</span></div><strong class="pay-value">${money(r.value)}</strong></div>`).join("")}</div>${due.length > 8 ? `<p class="text-muted" style="font-size:11px;margin-top:8px">+ ${due.length - 8} outros</p>` : ""}` : `<p class="text-muted" style="font-size:12px">Nada a receber nos próximos 40 dias.</p>`}
        </article>
        <article class="card card-pad">
          <div class="card-head"><div><h3 class="card-title">Próximas ações</h3><p class="card-subtitle">${pending} tarefa${pending===1?"":"s"} em aberto.</p></div><button class="btn btn-ghost btn-sm" data-route="projects">Ver tudo</button></div>
          <div class="task-list">${state.data.tasks.filter(t=>!t.done).slice(0,4).map(taskItem).join("") || `<p class="text-muted" style="font-size:12px">Nenhuma tarefa pendente.</p>`}</div>
        </article>
      </div>
      <div class="grid grid-3 mt-18">
        <article class="card card-pad"><div class="card-head"><div><h3 class="card-title">Funil de propostas</h3><p class="card-subtitle">Onde cada proposta está.</p></div></div>${funnel.map(f => `<div style="margin-top:14px"><div class="flex justify-between"><span style="font-size:11px">${f.label}</span><strong style="font-size:11px">${f.n}</strong></div><div class="progress" style="margin-top:7px"><span style="width:${f.n / maxF * 100}%;background:${f.color}"></span></div></div>`).join("")}</article>
        <article class="card card-pad"><div class="card-head"><div><h3 class="card-title">Entregas</h3><p class="card-subtitle">Clientes fechados ainda não entregues.</p></div></div>${inDelivery.length ? inDelivery.slice(0, 5).map(c => `<div class="dash-delivery" data-open-client="${c.id}"><div><strong>${escapeHtml(c.company)}</strong><span>${escapeHtml(clientStage(c.stage).label)}${c.due ? ` · ${clientIsLate(c) ? `<em class="text-danger">atrasado ${dayLabel(c.due)}</em>` : `entrega ${dayLabel(c.due)}`}` : ""}</span></div><span class="stage-dot" style="background:${clientStage(c.stage).color}"></span></div>`).join("") : `<p class="text-muted" style="font-size:12px">Tudo entregue.</p>`}</article>
        <article class="card card-pad"><div class="card-head"><div><h3 class="card-title">Atividade recente</h3><p class="card-subtitle">Quem fez o quê.</p></div></div><div class="activity-list">${state.data.activities.slice(0,5).map(a=>`<div class="activity-item"><span class="activity-mark"></span><div class="activity-content"><strong>${escapeHtml(a.title)}</strong><p>${escapeHtml(a.description||"")}${actorOf(a)?` <span class="text-muted">· ${escapeHtml(actorOf(a))}</span>`:""}</p></div><span class="activity-time">${escapeHtml(timeAgo(a.at||a.createdAt)||a.time||"")}</span></div>`).join("")}</div></article>
      </div>`;
  }

  function bindDashboard() {
    document.querySelectorAll("[data-open-client]").forEach(el => el.addEventListener("click", () => {
      state.route = "clients"; state.clientsView.tab = el.classList.contains("dash-pay") ? "payments" : "overview";
      render(); openModal("client-details", el.dataset.openClient);
    }));
  }

  function automationsPage() {
    const aiOn=state.data.settings.assistantMode!=="rules";
    return `<section class="hero hero-compact"><div class="hero-grid hero-grid-compact"><div><span class="eyebrow">Integrações nativas</span><h2 class="hero-title-sm">Menos peças. <span>Mais controle.</span></h2><p>Captação, IA, banco e canais ficam ligados diretamente ao Achilles Command. Nenhum Docker ou orquestrador externo é necessário para a operação inicial.</p></div><div class="hero-actions"><button class="btn btn-primary" data-route="prospecting">${icon("target")} Abrir captação</button><button class="btn btn-secondary" data-action="open-integration-docs">${icon("external")} Guia de implantação</button></div></div></section>
      <div class="grid grid-2 mt-18">
        ${integrationCard('target','Captação nativa','Ativa','Busca local, score, contatos, mapa e CSV.','gold')}
        ${integrationCard('database','Supabase',CFG.demoMode?'Configurar':'Ativo','Banco, autenticação e sincronização.',CFG.demoMode?'warning':'gold')}
        ${integrationCard('spark','Claude API',aiOn?'Ativa':'Opcional','Assistente do Command e geração de abordagens.',aiOn?'gold':'')}
        ${integrationCard('phone','WhatsApp',state.data.settings.officialWhatsappConnected?'Cloud API':'Assistido','Hoje abre a mensagem pronta. Cloud API fica preparada para a próxima etapa.',state.data.settings.officialWhatsappConnected?'gold':'info')}
      </div>`;
  }

  function integrationCard(iconName,title,status,description,tagClass='') {
    return `<article class="card card-pad"><div class="flex gap-12 items-center"><span class="metric-icon">${icon(iconName)}</span><div style="flex:1"><div class="flex justify-between gap-8"><strong>${title}</strong><span class="tag ${tagClass}">${status}</span></div><p class="text-muted" style="font-size:11px;line-height:1.6;margin:7px 0 0">${description}</p></div></div></article>`;
  }

  function assistantPage() {
    const hasMessages = state.assistantMessages.length > 0;
    return `<article class="card assistant-shell"><section class="assistant-main"><div class="assistant-chat" id="assistant-chat">${hasMessages ? state.assistantMessages.map(m=>`<div class="message ${m.role==="user"?"out":"bot"}" style="margin:${m.role==="user"?"0 0 10px auto":"0 auto 10px 0"}">${escapeHtml(m.text)}<small>${m.role==="user"?escapeHtml(currentUser().name):"Achilles Assistant"}</small></div>`).join("") : `<div class="ai-intro"><div class="ai-mark">${icon("spark",29)}</div><h3>Contexto antes de resposta</h3><p>No modo gratuito, o assistente analisa os dados por regras. Ao ativar a Claude API, ele passa a responder com contexto de propostas, clientes, recebimentos, projetos e tarefas.</p><div class="suggestion-grid"><button class="suggestion" data-assistant-prompt="Quais propostas estão mais perto de fechar?">Quais propostas estão mais perto de fechar?</button><button class="suggestion" data-assistant-prompt="O que precisa da minha atenção hoje?">O que precisa da minha atenção hoje?</button><button class="suggestion" data-assistant-prompt="O que tenho para receber este mês?">O que tenho para receber este mês?</button><button class="suggestion" data-assistant-prompt="Quais projetos podem atrasar?">Quais projetos podem atrasar?</button></div></div>`}</div><form class="assistant-compose" id="assistant-form"><div class="compose-row"><input class="input" name="prompt" placeholder="Pergunte sobre propostas, clientes, recebimentos ou entregas" autocomplete="off" /><button class="btn btn-primary" type="submit">${icon("send")}</button></div></form></section><aside class="assistant-context"><div class="page-kicker">Contexto disponível</div><div class="context-card"><strong>${(state.data.proposals||[]).length} propostas</strong><p>Situação, valores e datas de envio.</p></div><div class="context-card"><strong>${(state.data.clients||[]).length} clientes</strong><p>Entregas, parcelas e mensalidades.</p></div><div class="context-card"><strong>${state.data.projects.length} projetos</strong><p>Prazos, progresso e status de entrega.</p></div><div class="context-card"><strong>${state.data.tasks.filter(t=>!t.done).length} tarefas pendentes</strong><p>Itens que precisam de acompanhamento.</p></div></aside></article>`;
  }

  function settingsPage() {
    const tabs = [{id:"general",label:"Geral"},{id:"connections",label:"Conexões"},{id:"chatbot",label:"Chatbot"},{id:"access",label:"Acesso e segurança"},{id:"data",label:"Dados"}];
    return `<article class="card settings-grid"><nav class="settings-nav">${tabs.map(t=>`<button class="${state.settingsTab===t.id?"active":""}" data-settings-tab="${t.id}">${t.label}</button>`).join("")}</nav><section class="settings-content">${settingsContent()}</section></article>`;
  }

  function settingsContent() {
    const s = state.data.settings;
    if (state.settingsTab === "connections") return `<div class="setting-section"><div class="card-head"><div><h3 class="card-title">Conexões</h3><p class="card-subtitle">A captação já é nativa. Aqui ficam apenas serviços externos opcionais.</p></div></div>${connection("SB","Supabase",!CFG.demoMode,"Banco, login e sincronização", "supabase")}${connection("IA","Claude API",s.assistantMode!=="rules","Assistente, abordagens e apoio ao atendimento", "ai")}${connection("WA","WhatsApp Cloud API",s.officialWhatsappConnected,"Opcional: envio e recebimento oficial no futuro", "whatsapp")}</div>`;
    if (state.settingsTab === "chatbot") return `<div class="setting-section"><div class="card-head"><div><h3 class="card-title">Chatbot</h3><p class="card-subtitle">Use regras sem custo ou conecte Claude por API. A chave permanece no servidor.</p></div></div><div class="form-grid"><div class="form-group"><label class="label">Nome do assistente</label><input class="input" id="bot-name" value="${escapeHtml(s.botName)}" /></div><div class="form-group"><label class="label">Modo atual</label><select class="select" id="assistant-mode"><option value="rules" ${s.assistantMode==="rules"?"selected":""}>Regras gratuitas</option><option value="hybrid" ${s.assistantMode==="hybrid"?"selected":""}>Híbrido com IA</option><option value="ai" ${s.assistantMode==="ai"?"selected":""}>IA completa</option></select></div><div class="form-group full"><label class="label">Horário de atendimento</label><input class="input" id="business-hours" value="${escapeHtml(s.businessHours)}" /></div><div class="form-group full"><label class="label">Frase para atendimento humano</label><input class="input" id="human-handoff" value="${escapeHtml(s.humanHandoff)}" /></div></div><div class="setting-row"><div class="setting-copy"><strong>Trava de atendimento humano</strong><p>Quando o contato pedir uma pessoa, o robô pausa e cria uma pendência.</p></div><button class="switch on"></button></div><button class="btn btn-primary" data-action="save-chatbot">Salvar configurações</button></div>`;
    if (state.settingsTab === "access") return `<div class="setting-section"><div class="card-head"><div><h3 class="card-title">Acesso e segurança</h3><p class="card-subtitle">No modo publicado, use Supabase Auth e políticas RLS.</p></div></div><div class="setting-row"><div class="setting-copy"><strong>Usuário atual</strong><p>${escapeHtml(currentUser().name)}${currentUser().email?` · ${escapeHtml(currentUser().email)}`:""} · ${currentUser().role==="admin"?"Administrador":"Membro"}</p></div><span class="tag gold">Ativo</span></div>${(state.data.team||[]).filter(m=>m.id!==currentUser().id).map(m=>`<div class="setting-row"><div class="setting-copy"><strong>${escapeHtml(m.name)}</strong><p>${escapeHtml(m.email||"")}${m.role?` · ${m.role==="admin"?"Administrador":"Membro"}`:""}</p></div><span class="tag">Equipe</span></div>`).join("")}<div class="setting-row"><div class="setting-copy"><strong>Rastreabilidade</strong><p>Todo cliente guarda quem cadastrou e quem alterou por último, e cada etapa, baixa, anexo e anotação entra no histórico com o nome de quem fez.</p></div></div><div class="setting-row"><div class="setting-copy"><strong>Sessão do navegador</strong><p>Encerre o acesso deste dispositivo.</p></div><button class="btn btn-danger btn-sm" data-action="logout">${icon("logout")} Sair</button></div><div class="setting-row"><div class="setting-copy"><strong>Modo de demonstração</strong><p>Dados armazenados localmente. Desative em config.js após configurar o Supabase.</p></div><span class="tag warning">${CFG.demoMode?"Ativo":"Desativado"}</span></div></div>`;
    if (state.settingsTab === "data") return `<div class="setting-section"><div class="card-head"><div><h3 class="card-title">Dados</h3><p class="card-subtitle">Ferramentas para teste e migração.</p></div></div><div class="setting-row"><div class="setting-copy"><strong>Exportar base</strong><p>Baixa todos os registros atuais em JSON.</p></div><button class="btn btn-secondary btn-sm" data-action="export-data">${icon("download")} Exportar</button></div><div class="setting-row"><div class="setting-copy"><strong>Restaurar demonstração</strong><p>Apaga alterações locais e retorna aos dados iniciais.</p></div><button class="btn btn-danger btn-sm" data-action="reset-demo">Restaurar</button></div></div>`;
    return `<div class="setting-section"><div class="card-head"><div><h3 class="card-title">Configurações gerais</h3><p class="card-subtitle">Identidade e canais principais da Achilles.</p></div></div><div class="form-grid"><div class="form-group full"><label class="label">Empresa</label><input class="input" id="company-name" value="${escapeHtml(s.company)}" /></div><div class="form-group full"><label class="label">Quem assina as abordagens</label><input class="input" id="owner-name" value="${escapeHtml(s.ownerName||"Arthur")}" /><div class="help">Usado na captação: "Sou o ${escapeHtml(s.ownerName||"Arthur")}, da ${escapeHtml(s.company||"Achilles Media")}".</div></div><div class="form-group"><label class="label">E-mail de notificações</label><input class="input" id="notification-email" value="${escapeHtml(s.notificationEmail)}" /></div><div class="form-group"><label class="label">Número do WhatsApp</label><input class="input" id="whatsapp-number" value="${escapeHtml(s.whatsappNumber)}" /></div></div><button class="btn btn-primary" style="margin-top:16px" data-action="save-general">Salvar alterações</button></div>`;
  }

  function connection(initials, name, connected, description, key) {
    return `<div class="connection-card"><div class="connection-logo">${initials}</div><div class="connection-copy"><strong>${name}</strong><span>${description}</span></div><button class="btn ${connected?"btn-secondary":"btn-primary"} btn-sm" data-action="connection-info" data-connection="${key}">${connected?"Configurar":"Conectar"}</button></div>`;
  }

  function stageLabel(stage) {
    return ({new:"Novo",diagnosis:"Diagnóstico",proposal:"Proposta",negotiation:"Negociação",won:"Fechado",lost:"Arquivado"})[stage] || stage;
  }

  function bindPageEvents() {
    document.querySelectorAll("[data-route]").forEach(b=>b.addEventListener("click",()=>{state.route=b.dataset.route;render();}));
    document.querySelector('[data-action="open-campaign"]')?.addEventListener("click",()=>openModal("campaign"));
    document.querySelector('[data-action="new-lead"]')?.addEventListener("click",()=>openModal("lead"));
    document.querySelector('[data-action="new-campaign"]')?.addEventListener("click",()=>openModal("campaign"));
    document.querySelector('[data-action="new-project"]')?.addEventListener("click",()=>openModal("project"));
    document.querySelector('[data-action="new-task"]')?.addEventListener("click",()=>openModal("task"));
    document.querySelectorAll("[data-project-open]").forEach(c=>c.addEventListener("click",()=>openModal("project-details",c.dataset.projectOpen)));
    document.querySelector('[data-action="open-queue"]')?.addEventListener("click",()=>toast("Fila pronta", "Use os botões Abrir para continuar no WhatsApp Web."));
    document.querySelector('[data-action="export-data"]')?.addEventListener("click", exportData);
    document.querySelectorAll("[data-task-toggle]").forEach(b=>b.addEventListener("click",()=>toggleTask(b.dataset.taskToggle)));
    bindProspecting();
    bindClients();
    bindProposalsPage();
    if (state.route === "dashboard") bindDashboard();
    bindKanban();
    bindMessages();
    bindCampaigns();
    bindAutomations();
    bindAssistant();
    bindSettings();
  }

  function bindKanban() {
    let dragged = null;
    document.querySelectorAll(".lead-card[data-lead-id]").forEach(card=>{
      card.addEventListener("dragstart",()=>{dragged=card.dataset.leadId;card.classList.add("dragging");});
      card.addEventListener("dragend",()=>{card.classList.remove("dragging");document.querySelectorAll(".kanban-column").forEach(c=>c.classList.remove("drag-over"));});
      // Clique simples: dblclick não existe em toque. Arrastar não dispara
      // click, então no desktop as duas formas convivem.
      card.addEventListener("click",()=>openModal("lead-details", card.dataset.leadId));
    });
    document.querySelectorAll(".kanban-column[data-stage]").forEach(column=>{
      column.addEventListener("dragover",e=>{e.preventDefault();column.classList.add("drag-over");});
      column.addEventListener("dragleave",()=>column.classList.remove("drag-over"));
      column.addEventListener("drop",e=>{e.preventDefault();if(!dragged)return;moveLeadStage(dragged,column.dataset.stage);renderCurrentPage();});
    });
    document.getElementById("lead-search")?.addEventListener("input",e=>{const q=e.target.value.toLowerCase();document.querySelectorAll(".lead-card").forEach(card=>{card.style.display=card.textContent.toLowerCase().includes(q)?"":"none";});});
  }

  function bindMessages() {
    document.querySelectorAll("[data-conversation]").forEach(item=>item.addEventListener("click",()=>{state.selectedConversation=item.dataset.conversation;state.inboxView="chat";const c=state.data.conversations.find(x=>x.id===state.selectedConversation);if(c)c.unread=0;saveData();renderCurrentPage();}));
    document.querySelector('[data-action="inbox-back"]')?.addEventListener("click",()=>{state.inboxView="list";renderCurrentPage();});
    document.querySelectorAll("[data-quick]").forEach(btn=>btn.addEventListener("click",()=>{const input=document.querySelector('#chat-form [name="message"]');input.value=btn.dataset.quick;input.focus();}));
    document.getElementById("chat-form")?.addEventListener("submit",e=>{e.preventDefault();const input=e.target.message;const text=input.value.trim();if(!text)return;const c=state.data.conversations.find(x=>x.id===state.selectedConversation);c.messages.push({id:uid("m"),direction:"out",text,time:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})});c.summary=text;c.lastAt="agora";input.value="";saveData();renderCurrentPage();setTimeout(()=>document.getElementById("messages-box")?.scrollTo(0,99999),0);});
    document.querySelector('[data-action="simulate-incoming"]')?.addEventListener("click",()=>openModal("incoming"));
    document.querySelector('[data-action="open-wa"]')?.addEventListener("click",e=>openWhatsApp(e.currentTarget.dataset.phone,""));
    // querySelectorAll: os controles existem no painel lateral e na faixa do
    // chat, porque o painel some antes mesmo do celular, em 1180px.
    document.querySelectorAll("[data-chatbot-toggle]").forEach(b=>b.addEventListener("click",e=>{const c=state.data.conversations.find(x=>x.id===e.currentTarget.dataset.chatbotToggle);c.status=c.status==="bot"?"human":"bot";saveData();renderCurrentPage();}));
    document.querySelectorAll('[data-action="prepare-followup"]').forEach(b=>b.addEventListener("click",suggestSupportReply));
  }

  async function suggestSupportReply() {
    const c=state.data.conversations.find(x=>x.id===state.selectedConversation);
    if(!c) return;
    const lead=state.data.leads.find(l=>l.id===c.leadId);
    const input=document.querySelector('#chat-form [name="message"]');
    const fallback=`Olá, ${String(c.name||'').split(' ')[0]||'tudo bem'}! Retomando nosso contato: posso te ajudar a avançar no próximo passo sobre ${lead?.service||'o que conversamos'}?`;
    if(state.data.settings.assistantMode!=="rules") {
      try {
        const response=await fetch(CFG.aiProxyUrl||'/.netlify/functions/ai-proxy',{
          method:'POST',headers:await internalApiHeaders(),
          body:JSON.stringify({
            task:'support',
            prompt:'Sugira apenas a próxima mensagem que eu deveria enviar ao cliente. Seja curta, natural, sem emojis e sem inventar informações.',
            context:{conversation:c,lead:lead||null}
          })
        });
        const data=await response.json();
        if(!response.ok) throw new Error(data.error||'IA indisponível');
        if(input){input.value=data.text||fallback;input.focus();}
        toast('Resposta sugerida','Revise o texto antes de enviar.');
        return;
      } catch(error) {
        toast('Claude indisponível','Usei uma sugestão local como alternativa.');
      }
    }
    if(input){input.value=fallback;input.focus();}
  }

  function bindCampaigns() {
    document.querySelectorAll('[data-action="manual-message"]').forEach(b=>b.addEventListener("click",()=>{const lead=state.data.leads.find(l=>l.id===b.dataset.lead);const text=`Olá, ${lead.contact.split(" ")[0]}. Posso te atualizar sobre o próximo passo do projeto da ${lead.company}?`;openWhatsApp(lead.phone,text,lead.id);}));
    document.querySelectorAll('[data-action="run-campaign"]').forEach(b=>b.addEventListener("click",()=>{const c=state.data.campaigns.find(x=>x.id===b.dataset.campaign);c.status="ready";saveData();toast("Campanha preparada",`${c.total} contatos foram mantidos na fila para revisão.`);renderCurrentPage();}));
    document.querySelectorAll('[data-action="edit-campaign"]').forEach(b=>b.addEventListener("click",()=>openModal("campaign",b.dataset.campaign)));
  }

  function bindAutomations() {
    document.querySelector('[data-action="open-integration-docs"]')?.addEventListener("click",()=>toast("Guia incluído", "Abra docs/GUIA_IMPLEMENTACAO.md na pasta do projeto."));
  }

  function bindProspecting() {
    // O seletor de país depende da tabela; na primeira vez ela ainda não
    // chegou, então desenhamos de novo quando chegar.
    if (!paisesCatalogo) carregarPaises().then(lista => {
      // Só vale redesenhar se o seletor tiver o que mostrar além do Brasil.
      if (lista.length > 1 && state.route === 'prospecting') renderCurrentPage();
    });
    document.querySelectorAll('[data-prospect-mode]').forEach(b=>b.addEventListener('click',()=>{
      state.prospecting.mode=b.dataset.prospectMode;
      renderCurrentPage();
    }));
    document.querySelectorAll('[data-action="open-list"]').forEach(b=>b.addEventListener('click',()=>openProspectList(b.dataset.list)));
    document.querySelectorAll('[data-action="delete-list"]').forEach(b=>b.addEventListener('click',()=>deleteProspectList(b.dataset.list)));
    bindExtractor();
    const form=document.getElementById('prospect-search-form');
    if(form) form.addEventListener('submit',e=>{e.preventDefault();searchProspects(form)});
    document.querySelectorAll('[data-action="enrich-prospect"]').forEach(b=>b.addEventListener('click',()=>enrichProspect(b.dataset.prospect)));
    document.querySelectorAll('[data-action="prospect-approach"]').forEach(b=>b.addEventListener('click',()=>openModal('prospect-approach',b.dataset.prospect)));
    document.querySelectorAll('[data-action="prospect-whatsapp"]').forEach(b=>b.addEventListener('click',()=>openProspectWhatsApp(b.dataset.prospect)));
    document.querySelectorAll('[data-filter-group]').forEach(b=>b.addEventListener('click',()=>toggleProspectFilter(b.dataset.filterGroup,b.dataset.filterValue)));
    document.querySelectorAll('[data-action="clear-prospect-filters"]').forEach(b=>b.addEventListener('click',()=>{state.prospecting.filters={contact:[],fit:[]};renderCurrentPage();}));
    document.querySelector('[data-action="export-prospects"]')?.addEventListener('click',exportProspectsCsv);
    document.querySelector('[data-action="toggle-prospect-view"]')?.addEventListener('click',()=>{state.prospecting.view=state.prospecting.view==='list'?'split':'list';renderCurrentPage()});
    if(state.route==='prospecting' && state.prospecting.mode!=='cnae' && visibleProspects().length && state.prospecting.view!=='list') setTimeout(renderProspectMap,30);
  }

  function bindAssistant() {
    document.querySelectorAll("[data-assistant-prompt]").forEach(b=>b.addEventListener("click",()=>submitAssistant(b.dataset.assistantPrompt)));
    document.getElementById("assistant-form")?.addEventListener("submit",e=>{e.preventDefault();const p=e.target.prompt.value.trim();if(p)submitAssistant(p);});
  }

  function bindSettings() {
    document.querySelectorAll("[data-settings-tab]").forEach(b=>b.addEventListener("click",()=>{state.settingsTab=b.dataset.settingsTab;renderCurrentPage();}));
    document.querySelector('[data-action="logout"]')?.addEventListener("click",logout);
    document.querySelector('[data-action="reset-demo"]')?.addEventListener("click",()=>{localStorage.removeItem(STORAGE_KEY);state.data=structuredClone(seed);toast("Demonstração restaurada", "Os dados locais voltaram ao estado inicial.");render();});
    document.querySelector('[data-action="save-general"]')?.addEventListener("click",()=>{Object.assign(state.data.settings,{company:document.getElementById("company-name").value,ownerName:document.getElementById("owner-name").value.trim()||"Arthur",notificationEmail:document.getElementById("notification-email").value,whatsappNumber:document.getElementById("whatsapp-number").value});saveData();toast("Configurações salvas", "Os dados gerais foram atualizados.");renderCurrentPage();});
    document.querySelector('[data-action="save-chatbot"]')?.addEventListener("click",()=>{Object.assign(state.data.settings,{botName:document.getElementById("bot-name").value,assistantMode:document.getElementById("assistant-mode").value,businessHours:document.getElementById("business-hours").value,humanHandoff:document.getElementById("human-handoff").value});saveData();toast("Chatbot atualizado", "As configurações foram salvas.");});
    document.querySelectorAll('[data-action="connection-info"]').forEach(b=>b.addEventListener("click",()=>openModal("connection",b.dataset.connection)));
    // O botão de exportar já é vinculado em bindPageEvents. Vincular de novo
    // aqui fazia um clique baixar dois arquivos e emitir dois avisos.
  }

  async function submitAssistant(prompt) {
    state.assistantMessages.push({role:"user",text:prompt});
    renderCurrentPage();

    if (state.data.settings.assistantMode !== "rules") {
      try {
        const response = await fetch(CFG.aiProxyUrl || "/.netlify/functions/ai-proxy", {
          method: "POST",
          headers: await internalApiHeaders(),
          body: JSON.stringify({
            task: "assistant",
            prompt,
            context: {
              // Sem a aba "Acessos e anotações": senha de cliente não vai para a IA.
              clients: (state.data.clients || []).map(({ vault, ...c }) => c),
              proposals: state.data.proposals, projects: state.data.projects,
              tasks: state.data.tasks
            }
          })
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "IA indisponível");
        state.assistantMessages.push({role:"assistant",text:result.text});
        renderCurrentPage();
        return;
      } catch (error) {
        toast("IA externa indisponível", "O assistente usou a análise local como alternativa.");
      }
    }

    const lower=prompt.toLowerCase();
    let answer;
    if(lower.includes("fechar")||lower.includes("proposta")){
      const open=(state.data.proposals||[]).filter(p=>["sent","review"].includes(p.status)).sort((a,b)=>Number(b.value||0)-Number(a.value||0)).slice(0,3);
      answer=open.length ? `As propostas abertas de maior valor são ${open.map(p=>`${p.client} (${money(p.value)}${monthlyOf(p)?` + ${money(monthlyOf(p))}/mês`:""})`).join("; ")}. Vale cobrar retorno de ${open[0].client}.` : "Não há propostas abertas agora.";
    } else if(lower.includes("receb")||lower.includes("pag")||lower.includes("venc")){
      const rows=dueRows(30);
      answer=rows.length ? `Nos próximos 30 dias há ${rows.length} recebimento${rows.length>1?"s":""}: ${rows.slice(0,4).map(r=>`${r.client.company}, ${r.label}, ${money(r.value)} em ${dayLabel(r.due)}`).join("; ")}.` : "Nenhum recebimento pendente nos próximos 30 dias.";
    } else if(lower.includes("atenção")||lower.includes("hoje")||lower.includes("pend")){
      const late=(state.data.clients||[]).filter(clientIsLate);
      const overdue=dueRows(0);
      answer=`Hoje: ${overdue.length} pagamento${overdue.length===1?"":"s"} vencido${overdue.length===1?"":"s"}, ${late.length} entrega${late.length===1?"":"s"} atrasada${late.length===1?"":"s"} e ${state.data.tasks.filter(t=>!t.done).length} tarefa${state.data.tasks.filter(t=>!t.done).length===1?"":"s"} em aberto.${late.length?` Entregas atrasadas: ${late.map(c=>c.company).join(", ")}.`:""}`;
    } else if(lower.includes("projeto")||lower.includes("atras")||lower.includes("entreg")){
      const list=(state.data.clients||[]).filter(c=>!["delivered","cancelled"].includes(c.stage));
      answer=list.length ? `Em entrega: ${list.map(c=>`${c.company} (${clientStage(c.stage).label}${c.due?`, prazo ${dayLabel(c.due)}`:""})`).join("; ")}.` : "Nenhum cliente em entrega agora.";
    } else {
      const live=(state.data.clients||[]).filter(c=>c.stage!=="cancelled");
      const mrr=live.filter(c=>c.stage==="delivered").reduce((s,c)=>s+monthlyOf(c),0);
      answer=`A Achilles tem ${live.length} clientes, ${money(mrr)} de recorrência ativa por mês e ${(state.data.proposals||[]).filter(p=>["sent","review"].includes(p.status)).length} propostas abertas.`;
    }
    state.assistantMessages.push({role:"assistant",text:answer});
    renderCurrentPage();
  }

  function toggleTask(id) {
    const task=state.data.tasks.find(t=>t.id===id); if(!task)return; task.done=!task.done; saveData(); syncRecord("tasks",task); renderCurrentPage();
  }

  function openModal(type, id=null) { state.modal={type,id}; renderModal(); }
  function closeModal() { state.modal=null; document.querySelector(".modal-backdrop")?.remove(); }

  function renderModal() {
    document.querySelector(".modal-backdrop")?.remove();
    const wrapper=document.createElement("div");wrapper.className="modal-backdrop";wrapper.innerHTML=modalContent(state.modal.type,state.modal.id);document.body.appendChild(wrapper);
    wrapper.addEventListener("click",e=>{if(e.target===wrapper)closeModal();});
    wrapper.querySelectorAll('[data-action="close-modal"]').forEach(b=>b.addEventListener("click",closeModal));
    bindModalEvents(state.modal.type,state.modal.id);
  }

  function modalContent(type,id) {
    if(type==="lead") return modalFrame("Novo lead","Cadastre uma oportunidade para entrar no CRM.",`<form id="modal-form" class="form-grid"><div class="form-group"><label class="label">Empresa</label><input class="input" name="company" required /></div><div class="form-group"><label class="label">Contato</label><input class="input" name="contact" required /></div><div class="form-group"><label class="label">WhatsApp</label><input class="input" name="phone" required /></div><div class="form-group"><label class="label">Origem</label><select class="select" name="source"><option>Instagram</option><option>WhatsApp</option><option>Site</option><option>Indicação</option><option>Prospecção</option></select></div><div class="form-group"><label class="label">Serviço</label><select class="select" name="service">${state.data.services.map(s=>`<option>${escapeHtml(s.name)}</option>`).join("")}</select></div><div class="form-group"><label class="label">Valor estimado</label><input class="input" name="value" type="number" value="1500" /></div><div class="form-group full"><label class="label">Observações</label><textarea class="textarea" name="notes"></textarea></div></form>`, `<button class="btn btn-secondary" data-action="close-modal">Cancelar</button><button class="btn btn-primary" data-action="save-lead">Cadastrar lead</button>`);
    if(type==="campaign") { const c=state.data.campaigns.find(x=>x.id===id); return modalFrame(c?"Editar campanha":"Nova campanha","Monte o público e a mensagem antes de escolher o canal.",`<form id="modal-form" class="form-grid"><div class="form-group full"><label class="label">Nome</label><input class="input" name="name" value="${escapeHtml(c?.name||"")}" required /></div><div class="form-group full"><label class="label">Público</label><input class="input" name="audience" value="${escapeHtml(c?.audience||"Leads ativos")}" /></div><div class="form-group full"><label class="label">Mensagem</label><textarea class="textarea" name="message" required>${escapeHtml(c?.message||"Olá, {{nome}}. Posso te apresentar uma oportunidade para a {{empresa}}?")}</textarea><div class="help">Variáveis disponíveis: {{nome}} e {{empresa}}.</div></div></form>`,`<button class="btn btn-secondary" data-action="close-modal">Cancelar</button><button class="btn btn-primary" data-action="save-campaign">Salvar campanha</button>`); }
    if(type==="proposal") { const p=(state.data.proposals||[]).find(x=>x.id===id); return modalFrame(p?`Editar proposta · ${p.client}`:"Nova proposta","Implantação, mensalidade e situação. O PDF você anexa na própria proposta.",proposalForm(p||{}),`<button class="btn btn-secondary" data-action="close-modal">Cancelar</button><button class="btn btn-primary" data-action="save-proposal">${p?"Salvar alterações":"Cadastrar proposta"}</button>`); }
    if(type==="proposal-details") { const p=(state.data.proposals||[]).find(x=>x.id===id); if(!p) return modalFrame("Proposta","","<p>Proposta não encontrada.</p>",`<button class="btn btn-primary" data-action="close-modal">Fechar</button>`); return modalFrame(p.client,`${p.service||"Serviço a definir"} · ${proposalStage(p.status).label}`,proposalDetails(p),`<button class="btn btn-secondary" data-action="close-modal">Fechar</button><button class="btn btn-secondary" data-action="edit-proposal">${icon("edit")} Editar</button>${p.clientId?"":`<button class="btn btn-primary" data-action="proposal-to-client">${icon("briefcase")} ${p.status==="accepted"?"Criar cliente":"Fechou: criar cliente"}</button>`}`); }
    if(type==="project") return modalFrame("Novo projeto","Transforme um fechamento em uma estrutura de entrega.",`<form id="modal-form" class="form-grid"><div class="form-group"><label class="label">Cliente</label><input class="input" name="client" required /></div><div class="form-group"><label class="label">Projeto</label><input class="input" name="name" required /></div><div class="form-group"><label class="label">Prazo</label><input class="input" name="due" type="date" value="2026-08-30" /></div><div class="form-group"><label class="label">Valor</label><input class="input" name="value" type="number" value="0" /></div><div class="form-group full"><label class="label">Descrição</label><textarea class="textarea" name="description"></textarea></div></form>`,`<button class="btn btn-secondary" data-action="close-modal">Cancelar</button><button class="btn btn-primary" data-action="save-project">Criar projeto</button>`);
    if(type==="project-details") { const p=state.data.projects.find(x=>x.id===id); const pr=projectProgress(p); const tasks=state.data.tasks.filter(t=>t.projectId===p.id); return modalFrame(p.name,`${p.client} · entrega ${shortDate(p.due)}`,`<div class="grid grid-2"><div class="card card-pad"><div class="contact-label">Progresso</div><div class="contact-value">${pr.pct}% ${pr.derived?`(${pr.done} de ${pr.total} tarefas)`:"(sem tarefas vinculadas)"}</div></div><div class="card card-pad"><div class="contact-label">Valor</div><div class="contact-value">${money(p.value)}</div></div></div><div class="progress" style="margin-top:14px"><span style="width:${pr.pct}%"></span></div><div class="contact-section"><div class="contact-label">Tarefas do projeto</div>${tasks.length?`<div class="task-list" style="margin-top:10px">${tasks.map(taskItem).join("")}</div>`:`<p class="text-muted" style="font-size:11px;margin-top:8px">Nenhuma tarefa vinculada. O progresso deste projeto ainda é manual.</p>`}</div>`,`<button class="btn btn-secondary" data-action="close-modal">Fechar</button><button class="btn btn-primary" data-action="new-task">${icon("plus")} Nova tarefa</button>`); }
    if(type==="task") { const team=state.data.team||[]; return modalFrame("Nova tarefa","Toda tarefa pertence a um projeto e tem um responsável.",`<form id="modal-form" class="form-grid"><div class="form-group full"><label class="label">Título</label><input class="input" name="title" required /></div><div class="form-group"><label class="label">Projeto</label><select class="select" name="projectId">${state.data.projects.map(p=>`<option value="${p.id}">${escapeHtml(p.name)}</option>`).join("")}</select></div><div class="form-group"><label class="label">Responsável</label><select class="select" name="assignee"><option value="">A designar</option>${team.map(m=>`<option value="${m.id}">${escapeHtml(m.name)}</option>`).join("")}</select></div><div class="form-group"><label class="label">Prazo</label><input class="input" name="due" type="date" value="${todayISO()}" /></div><div class="form-group"><label class="label">Prioridade</label><select class="select" name="priority"><option value="low">Baixa</option><option value="medium" selected>Média</option><option value="high">Alta</option></select></div></form>`,`<button class="btn btn-secondary" data-action="close-modal">Cancelar</button><button class="btn btn-primary" data-action="save-task">Criar tarefa</button>`); }
    if(type==="client") { const c=(state.data.clients||[]).find(x=>x.id===id); return modalFrame(c?`Editar ${c.company}`:"Novo cliente fechado","Implantação, parcelas, mensalidade e prazo de entrega.",clientForm(c||{}),`<button class="btn btn-secondary" data-action="close-modal">Cancelar</button><button class="btn btn-primary" data-action="save-client">${c?"Salvar alterações":"Cadastrar cliente"}</button>`); }
    if(type==="client-details") { const c=(state.data.clients||[]).find(x=>x.id===id); if(!c) return modalFrame("Cliente","","<p>Cliente não encontrado.</p>",`<button class="btn btn-primary" data-action="close-modal">Fechar</button>`); return modalFrame(c.company,`${c.service||"Serviço a definir"} · ${clientStage(c.stage).label}`,clientDetails(c),`<button class="btn btn-secondary" data-action="close-modal">Fechar</button>${c.phone?`<button class="btn btn-secondary" data-action="client-whatsapp">${icon("send")} WhatsApp</button>`:""}<button class="btn btn-primary" data-action="edit-client">${icon("edit")} Editar</button>`); }
    if(type==="incoming") return modalFrame("Simular mensagem recebida","Teste o chatbot por regras sem conectar o WhatsApp.",`<form id="modal-form"><label class="label">Mensagem do cliente</label><textarea class="textarea" name="message" required>Quanto custa um site para minha empresa?</textarea></form>`,`<button class="btn btn-secondary" data-action="close-modal">Cancelar</button><button class="btn btn-primary" data-action="simulate-message">Processar mensagem</button>`);
    if(type==="prospect-approach") {
      const p=findProspect(id); if(!p) return modalFrame("Preparar abordagem","","<p>Prospect não encontrado.</p>",`<button class="btn btn-primary" data-action="close-modal">Fechar</button>`);
      const wa=whatsappDigits(p);
      return modalFrame("Preparar abordagem",`${p.name} · score ${p.score}`,
        `<div class="form-group"><label class="label">Mensagem</label><textarea class="textarea approach-editor" id="prospect-approach-text">${escapeHtml(approachText(p))}</textarea><div class="help">Edite à vontade. A mensagem salva passa a ser usada também pelo botão WhatsApp do card. <strong>{{saudacao}}</strong> vira Bom dia, Boa tarde ou Boa noite na hora do envio; <strong>{{empresa}}</strong> vira o nome do estabelecimento.</div></div>
        <div class="form-group"><label class="label">Observação para o Claude <span class="label-optional">opcional</span></label><textarea class="textarea approach-note" id="prospect-approach-note" placeholder="Ex.: falar que a concorrência da região já tem site; citar que atendem convênio; usar tom mais informal">${escapeHtml(p.approachNote||'')}</textarea><div class="help">O que você escrever aqui vira o ângulo principal da mensagem gerada.</div></div>
        <div class="prospect-approach-context"><strong>Contexto usado</strong><p>${escapeHtml(`Modelo: ${ANGLE_LABEL[approachAngle(p)]} · saudação agora: ${greeting()} · melhor encaixe: ${p.recommendedService||'Diagnóstico digital'} · Site ${p.siteScore||0} · Digital ${p.digitalScore||0} · IA ${p.automationScore||0} · ${(p.reasons||p.scoreReasons||[]).join(' · ')}`)}</p>${wa?`<p class="approach-target">WhatsApp: +${escapeHtml(wa)}</p>`:`<p class="approach-target warn">Sem celular publicado no Google. Use Enriquecer ou complete o número no CRM antes de enviar.</p>`}</div>`,
        `<button class="btn btn-ghost" data-action="save-prospect-approach" data-prospect="${p.id}">${icon('check')} Salvar</button><button class="btn btn-secondary" data-action="generate-prospect-approach" data-prospect="${p.id}">${icon('spark')} Gerar com Claude</button><button class="btn btn-primary" data-action="open-prospect-whatsapp" data-prospect="${p.id}" ${wa?'':'disabled'}>${icon('send')} Abrir WhatsApp</button>`);
    }
    if(type==="lead-details") { const l=state.data.leads.find(x=>x.id===id); if(!l) return modalFrame("Lead","","<p>Lead não encontrado.</p>",`<button class="btn btn-primary" data-action="close-modal">Fechar</button>`); return modalFrame(l.company,`${l.contact}${l.phone?` · ${l.phone}`:''}`,`<div class="form-group"><label class="label">Etapa do pipeline</label><div class="stage-picker">${LEAD_STAGES.map(s=>`<button type="button" class="stage-chip ${l.stage===s.id?'active':''}" data-move-stage="${s.id}" data-lead="${l.id}" aria-pressed="${l.stage===s.id?'true':'false'}"><span class="stage-dot" style="background:${s.color}"></span>${escapeHtml(s.short)}</button>`).join('')}</div></div><div class="grid grid-2"><div class="card card-pad"><div class="contact-label">Serviço</div><div class="contact-value">${escapeHtml(l.service)}</div></div><div class="card card-pad"><div class="contact-label">Valor</div><div class="contact-value">${money(l.value)}</div></div><div class="card card-pad"><div class="contact-label">Score</div><div class="contact-value">${l.score}</div></div><div class="card card-pad"><div class="contact-label">Próxima ação</div><div class="contact-value">${escapeHtml(l.nextAction)}</div></div></div><div class="contact-section"><div class="contact-label">Contexto</div><div class="contact-value text-muted">${escapeHtml(l.notes)}</div></div>`,`<button class="btn btn-secondary" data-action="close-modal">Fechar</button>${l.stage==="won"&&!(state.data.clients||[]).some(c=>c.leadId===l.id)?`<button class="btn btn-secondary" data-action="lead-to-client" data-lead="${l.id}">${icon("briefcase")} Levar para Clientes</button>`:""}<button class="btn btn-primary" data-action="manual-message" data-lead="${l.id}" ${l.phone?'':'disabled'}>${icon("send")} Abrir WhatsApp</button>`); }
    if(type==="connection") { const info={supabase:["Supabase","Informe URL e chave pública no config.js, execute o schema SQL e desative demoMode."],whatsapp:["WhatsApp Cloud API","Opcional. O envio assistido já funciona sem API. Quando ativar a Cloud API, configure as variáveis Meta no Netlify."],ai:["Claude API","Defina AI_PROVIDER=anthropic, AI_MODEL=claude-haiku-4-5 e ANTHROPIC_API_KEY no Netlify. Nenhuma chave fica no navegador."]}[id]; return modalFrame(info[0],"Conexão preparada para ativação gradual.",`<div class="card card-pad"><div class="flex gap-12"><span class="metric-icon">${icon("link")}</span><div><strong>${info[0]}</strong><p class="text-muted" style="font-size:11px;line-height:1.65">${info[1]}</p></div></div></div><p class="text-muted" style="font-size:10px;line-height:1.6;margin-top:14px">Consulte docs/GUIA_IMPLEMENTACAO.md para o passo a passo completo.</p>`,`<button class="btn btn-primary" data-action="close-modal">Entendi</button>`); }
    return modalFrame("Achilles Command","",`<p>Conteúdo indisponível.</p>`,`<button class="btn btn-primary" data-action="close-modal">Fechar</button>`);
  }

  function modalFrame(title,subtitle,body,actions) { return `<div class="modal"><div class="modal-head"><div><h3>${escapeHtml(title)}</h3><p>${escapeHtml(subtitle)}</p></div><button class="close-btn" data-action="close-modal">${icon("close")}</button></div><div class="modal-body">${body}</div><div class="modal-actions">${actions}</div></div>`; }

  function bindModalEvents(type,id) {
    if(type==="client"||type==="client-details") bindClientModal(type,id);
    if(type==="proposal"||type==="proposal-details") bindProposalModal(type,id);
    document.querySelector('[data-action="save-lead"]')?.addEventListener("click",()=>{const f=new FormData(document.getElementById("modal-form"));const lead={id:uid("lead"),company:f.get("company"),contact:f.get("contact"),phone:f.get("phone"),email:"",service:f.get("service"),source:f.get("source"),stage:"new",value:Number(f.get("value")),lastContact:todayISO(),nextAction:"Realizar diagnóstico",notes:f.get("notes")};lead.score=window.AchillesCore?window.AchillesCore.scoreLead(lead):60;state.data.leads.unshift(lead);logActivity("Lead cadastrado",`${lead.company} entrou no pipeline com score ${lead.score}.`);saveData();syncRecord("leads",lead);closeModal();toast("Lead cadastrado",`${lead.company} entrou no pipeline.`);if(state.route==="leads")renderCurrentPage();});
    document.querySelector('[data-action="save-campaign"]')?.addEventListener("click",()=>{const f=new FormData(document.getElementById("modal-form"));let c=state.data.campaigns.find(x=>x.id===id);if(c){c.name=f.get("name");c.audience=f.get("audience");c.message=f.get("message");}else{c={id:uid("camp"),name:f.get("name"),audience:f.get("audience"),message:f.get("message"),status:"draft",total:state.data.leads.filter(l=>l.stage!=="lost").length,sent:0,replies:0,createdAt:todayISO()};state.data.campaigns.unshift(c);}saveData();syncRecord("campaigns",c);closeModal();toast("Campanha salva",`${c.name} está pronta para revisão.`);renderCurrentPage();});
    document.querySelector('[data-action="save-project"]')?.addEventListener("click",()=>{const f=new FormData(document.getElementById("modal-form"));const p={id:uid("proj"),client:f.get("client"),name:f.get("name"),status:"planning",progress:5,due:f.get("due"),value:Number(f.get("value")),description:f.get("description")};state.data.projects.unshift(p);saveData();syncRecord("projects",p);closeModal();toast("Projeto criado",`${p.name} entrou em planejamento.`);renderCurrentPage();});
    document.querySelector('[data-action="simulate-message"]')?.addEventListener("click",()=>{const f=new FormData(document.getElementById("modal-form"));const c=state.data.conversations.find(x=>x.id===state.selectedConversation);const text=f.get("message");c.messages.push({id:uid("m"),direction:"in",text,time:"agora"});c.summary=text;c.lastAt="agora";if(c.status==="bot")c.messages.push({id:uid("m"),direction:"bot",text:ruleReply(text),time:"agora"});saveData();closeModal();renderCurrentPage();});
    document.querySelector('[data-action="new-task"]')?.addEventListener("click",()=>openModal("task"));
    document.querySelectorAll("[data-task-toggle]").forEach(b=>b.addEventListener("click",()=>toggleTask(b.dataset.taskToggle)));
    document.querySelector('[data-action="save-task"]')?.addEventListener("click",()=>{const f=new FormData(document.getElementById("modal-form"));const proj=state.data.projects.find(p=>p.id===f.get("projectId"));const t={id:uid("task"),title:f.get("title"),projectId:proj?proj.id:"",project:proj?proj.name:"Sem projeto",assignee:f.get("assignee")||"",due:f.get("due"),priority:f.get("priority"),done:false};state.data.tasks.unshift(t);logActivity("Tarefa criada",`${t.title}${t.assignee?` · ${memberName(t.assignee)}`:" · sem responsável"}.`);saveData();syncRecord("tasks",t);closeModal();toast("Tarefa criada",t.assignee?`Designada para ${memberName(t.assignee)}.`:"Ainda sem responsável.");renderCurrentPage();});
    document.querySelector('[data-action="download-proposal"]')?.addEventListener("click",()=>downloadProposal(id));
    document.querySelector('[data-action="save-prospect-approach"]')?.addEventListener("click",e=>{saveApproachDraft(e.currentTarget.dataset.prospect);toast('Abordagem salva','O botão WhatsApp do card já usa essa mensagem.');});
    document.querySelector('[data-action="generate-prospect-approach"]')?.addEventListener("click",async e=>{
      const btn=e.currentTarget;btn.disabled=true;btn.innerHTML=`${icon('refresh')} Gerando...`;
      const note=document.getElementById('prospect-approach-note')?.value||'';
      const result=await generateProspectApproach(btn.dataset.prospect,note);
      const area=document.getElementById('prospect-approach-text');
      if(area && result.text) area.value=result.text;
      btn.disabled=false;btn.innerHTML=`${icon('spark')} Gerar novamente`;
      if(result.generated) saveApproachDraft(btn.dataset.prospect);
      else toast('Claude ainda não respondeu',result.error||'Mantive a abordagem padrão. Configure AI_PROVIDER e ANTHROPIC_API_KEY no Netlify para gerar com o Claude.');
    });
    document.querySelector('[data-action="open-prospect-whatsapp"]')?.addEventListener("click",e=>{const pid=e.currentTarget.dataset.prospect;saveApproachDraft(pid);openProspectWhatsApp(pid,document.getElementById('prospect-approach-text')?.value||'');closeModal();});
    document.querySelector('[data-action="manual-message"]')?.addEventListener("click",e=>{const l=state.data.leads.find(x=>x.id===e.currentTarget.dataset.lead);openWhatsApp(l.phone,`${greeting()}, ${l.contact.split(" ")[0]}. Posso te atualizar sobre o próximo passo da ${l.company}?`,l.id);});
    document.querySelector('[data-action="lead-to-client"]')?.addEventListener("click",e=>{const l=state.data.leads.find(x=>x.id===e.currentTarget.dataset.lead);if(!l)return;const me=currentUser();const c={id:uid("cli"),company:l.company,contact:l.contact,phone:l.phone,email:l.email,service:l.service,stage:"closed",setupValue:Number(l.value||0),setupInstallments:1,recurringItems:[],monthlyValue:0,closedAt:todayISO(),notes:l.notes||"",leadId:l.id,payments:[],vault:"",createdAt:new Date().toISOString(),createdBy:me.id,organizationId:me.orgId||null,owner:me.id==="local"?null:me.id};state.data.clients=[c,...(state.data.clients||[])];logActivity("Cliente cadastrado",`${c.company} veio do CRM (lead fechado).`,"client",c.id);saveData();syncRecord("clients",c);state.route="clients";state.clientsView.tab="overview";render();openModal("client",c.id);toast("Cliente criado","Complete parcelas e mensalidade.");});
    document.querySelectorAll("[data-move-stage]").forEach(b=>b.addEventListener("click",()=>{moveLeadStage(b.dataset.lead,b.dataset.moveStage);closeModal();renderCurrentPage();}));
  }

  function ruleReply(text) {
    const t=text.toLowerCase();
    if(t.includes("humano")||t.includes("pessoa")||t.includes("arthur")) return "Certo. Vou pausar o atendimento automático e avisar o Arthur com o contexto desta conversa.";
    if(t.includes("preço")||t.includes("valor")||t.includes("custa")) return "O investimento depende do tipo de entrega e das integrações necessárias. Qual solução você procura: site, automação, chatbot ou gestão de tráfego?";
    if(t.includes("site")||t.includes("landing")) return "A Achilles desenvolve sites e landing pages com foco em posicionamento e conversão. Qual é o principal objetivo da página?";
    if(t.includes("chatbot")||t.includes("robô")||t.includes("atendimento")) return "Podemos estruturar um atendimento que responda dúvidas, qualifique contatos e chame uma pessoa no momento certo. Hoje vocês atendem por qual canal?";
    return "Entendi. Para direcionar corretamente, me conte qual processo ou resultado você quer melhorar na empresa.";
  }

  /* `jaTemDDI` existe por causa da prospecção fora do Brasil. A regra de
     completar com 55 vale para telefone digitado no CRM, que vem sem código
     de país; um número canadense tem 11 dígitos e cairia nela, virando
     wa.me/5516045551234, que não existe. */
  function openWhatsApp(phone,text,leadId=null,jaTemDDI=false) {
    let clean=String(phone||"").replace(/\D/g,"");
    if(!jaTemDDI && (clean.length===10 || clean.length===11)) clean=`55${clean}`;
    if(!clean){toast('Contato sem telefone','Complete o número antes de abrir o WhatsApp.');return;}
    const url=`https://wa.me/${clean}${text?`?text=${encodeURIComponent(text)}`:""}`;
    window.open(url,"_blank","noopener,noreferrer");
    // Registra o contato: antes o envio manual não deixava rastro nenhum.
    if(leadId && window.AchillesCore){
      const updated=window.AchillesCore.logWhatsAppContact(leadId,text);
      if(updated){ state.data=loadData(); renderCurrentPage(); }
    }
  }

  function exportData() {
    const blob=new Blob([JSON.stringify(state.data,null,2)],{type:"application/json"});
    const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=`achilles-command-backup-${todayISO()}.json`;a.click();URL.revokeObjectURL(url);toast("Backup gerado", "O arquivo JSON foi baixado.");
  }

  function downloadProposal(id) {
    const p=state.data.proposals.find(x=>x.id===id);const html=`<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Proposta ${p.client}</title><style>body{font-family:Inter,"Helvetica Neue",Arial,sans-serif;max-width:760px;margin:60px auto;padding:0 28px;color:#1a1713;line-height:1.65;-webkit-font-smoothing:antialiased}.brand{color:#8a6a1f;font-weight:700;font-size:11px;letter-spacing:.18em;font-family:ui-monospace,Menlo,Consolas,monospace}.brand::after{content:"";display:block;width:44px;height:2px;margin-top:14px;background:linear-gradient(90deg,#c9a241,#e3c877)}h1{margin:26px 0 0;font-size:42px;line-height:1.05;letter-spacing:-.035em;font-weight:700}p{color:#4a453d}.value{margin-top:34px;padding:24px 26px;background:#faf3e0;border-left:3px solid #c9a241;border-radius:4px 16px 16px 4px;font-size:24px;font-weight:700;letter-spacing:-.02em;color:#1a1713}.meta{margin-top:22px;color:#7a7367;font-size:12px;letter-spacing:.04em}@media(max-width:520px){body{margin:34px auto;padding:0 20px}h1{font-size:29px}.value{font-size:20px;padding:18px 20px}}</style><body><div class="brand">ACHILLES MEDIA</div><h1>${escapeHtml(p.service)}</h1><p>Proposta preparada para ${escapeHtml(p.client)}.</p><p>Construiremos uma entrega orientada a posicionamento, eficiência e resultado.</p><div class="value">Investimento: ${money(p.value)}</div><p class="meta">Validade da proposta: ${shortDate(p.validUntil)}</p></body></html>`;const blob=new Blob([html],{type:"text/html"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=`proposta-${p.client.toLowerCase().replace(/\s+/g,"-")}.html`;a.click();URL.revokeObjectURL(url);
  }

  async function logout() {
    if(supabaseClient) await supabaseClient.auth.signOut();
    state.loggedIn=false;sessionStorage.removeItem(SESSION_KEY);render();
  }

  function toast(title,message) {
    let stack=document.getElementById("toast-stack");
    if(!stack){stack=document.createElement("div");stack.id="toast-stack";stack.className="toast-stack";document.body.appendChild(stack);}
    const el=document.createElement("div");el.className="toast";el.innerHTML=`<strong>${escapeHtml(title)}</strong><span>${escapeHtml(message)}</span>`;stack.appendChild(el);setTimeout(()=>el.remove(),4200);
  }

  /* Link de convite ou de recuperação de senha: o Supabase lê o token do
     endereço e abre a sessão; falta só a pessoa escolher a senha. */
  async function boot() {
    const hash = new URLSearchParams(location.hash.slice(1));
    const linkType = hash.get("type");
    if (hash.get("error_description")) {
      history.replaceState(null, "", location.pathname);
      setTimeout(() => toast("Link inválido ou expirado", "Peça um novo convite ou use Esqueci minha senha."), 300);
    }
    if (supabaseClient && (linkType === "invite" || linkType === "recovery")) {
      const { data } = await supabaseClient.auth.getSession();
      if (data?.session) { await loadIdentity(); state.needsPassword = true; }
    } else if (supabaseClient && state.loggedIn) {
      await loadIdentity();
    }
    render();
  }

  bindExtensionBridge();
  boot();
})();
