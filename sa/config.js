/* Dados editáveis da Sá+ — usados pela página inicial e pela página de agendamento */
window.SA = {
  whatsapp: "5581996055133",
  telefone: "(81) 99605-5133",
  instagram: { usuario: "@sa.maisodonto", url: "https://www.instagram.com/sa.maisodonto/" },
  endereco: "Rua Poeta João Neves, 331, Galeria Estela, Janga, Paulista – PE, CEP 53437-490",
  loja: "Loja 04", // ⚠ confirmar o número da loja com a clínica
  horarios: ["Segunda a sexta, das 8h às 19h", "Sábado, das 8h às 14h", "Domingo, fechado"],
  // Horários usados no selo "Aberto agora" e no Google (0 = domingo ... 6 = sábado). [abre, fecha] em horas.
  funcionamento: { 0: null, 1: [8, 19], 2: [8, 19], 3: [8, 19], 4: [8, 19], 5: [8, 19], 6: [8, 14] },
  fusoHorario: "America/Recife",
  // ⚠ Exigido pelo CFO em publicidade odontológica: nome e CRO do responsável técnico. Preencha antes de publicar.
  responsavelTecnico: { nome: "", cro: "" },
  // Endereço definitivo do site (ex.: "https://www.samais.com.br"). Usado na prévia de compartilhamento.
  siteUrl: "https://samaisodontologia.netlify.app",
  // Encarregado de dados (LGPD), se a clínica tiver um definido. Ex.: "Dra. Beatriz Sá".
  encarregado: "",
  // Endereço conforme fachada e posts da clínica. Para mais precisão, troque por coordenadas do pin, ex.: "-7.9312,-34.8456".
  destinoMapa: "Rua Poeta João Neves, 331, Janga, Paulista - PE, 53437-490",
  mensagens: {
    agendar: "Olá! Encontrei a Sá+ pelo site e gostaria de agendar uma consulta. Quais horários estão disponíveis?",
    duvida: "Olá! Vi o site da Sá+ e fiquei com uma dúvida:",
    tratamento: t => `Olá! Vi no site da Sá+ que vocês atendem ${t}. Gostaria de saber quais horários estão disponíveis para uma avaliação.`
  },
  tratamentos: [
    { nome: "Limpeza e prevenção", termo: "limpeza e prevenção", texto: "Consultas de rotina e limpeza para adultos e crianças.",
      icone: '<path d="M5 20c1-5 2-9 7-9s6 4 7 9"/><path d="M12 11V4"/><path d="M9 4h6"/><path d="M9 7h6"/>' },
    { nome: "Clareamento e estética", termo: "clareamento e estética", texto: "Converse com a equipe sobre a cor e a aparência do seu sorriso.",
      icone: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>' },
    { nome: "Ortodontia", termo: "ortodontia", texto: "Agende uma avaliação para conversar sobre alinhamento dos dentes e uso de aparelho.",
      icone: '<path d="M3 12h18"/><rect x="4.5" y="9.5" width="3" height="5" rx=".6"/><rect x="10.5" y="9.5" width="3" height="5" rx=".6"/><rect x="16.5" y="9.5" width="3" height="5" rx=".6"/>' },
    { nome: "Implantes dentários", termo: "implantes dentários", texto: "Conheça as possibilidades de reposição de dentes em uma avaliação.",
      icone: '<path d="M7 3h10c0 3-1 5-5 5S7 6 7 3Z"/><path d="M9 11h6M9.5 14h5M10 17h4M11 20h2M12 8v3"/>' }
  ]
};
