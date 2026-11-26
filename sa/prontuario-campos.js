/* Sá+ Odontologia — perguntas da anamnese (usadas pela página do paciente e pelo prontuário da equipe).
   Baseado no modelo de prontuário odontológico da clínica. Para mudar uma pergunta, edite aqui. */
window.ANAMNESE = [
  { id: 'paciente', titulo: 'Dados do paciente', campos: [
    { id: 'nome', tipo: 'text', label: 'Nome completo', obrig: true, auto: 'name' },
    { id: 'nascimento', tipo: 'date', label: 'Data de nascimento', obrig: true },
    { id: 'sexo', tipo: 'radio', label: 'Sexo', opcoes: ['Feminino', 'Masculino', 'Prefiro não informar'] },
    { id: 'cpf', tipo: 'text', label: 'CPF', mask: 'cpf' },
    { id: 'rg', tipo: 'text', label: 'RG' },
    { id: 'rg_orgao', tipo: 'text', label: 'Órgão expedidor' },
    { id: 'naturalidade', tipo: 'text', label: 'Naturalidade' },
    { id: 'nacionalidade', tipo: 'text', label: 'Nacionalidade', valor: 'Brasileira' },
    { id: 'estado_civil', tipo: 'radio', label: 'Estado civil', so: 'adulto', opcoes: ['Solteiro(a)', 'Casado(a)', 'União estável', 'Divorciado(a)', 'Viúvo(a)'] },
    { id: 'profissao', tipo: 'text', label: 'Profissão', so: 'adulto' },
    { id: 'telefone', tipo: 'tel', label: 'Telefone / WhatsApp', obrig: true, mask: 'tel' },
    { id: 'email', tipo: 'email', label: 'E-mail' },
    { id: 'endereco', tipo: 'textarea', label: 'Endereço residencial', linhas: 2 },
    { id: 'endereco_prof', tipo: 'textarea', label: 'Endereço profissional', linhas: 2, so: 'adulto' },
    { id: 'indicado', tipo: 'text', label: 'Como conheceu a Sá+ / indicado por' },
    { id: 'convenio', tipo: 'text', label: 'Convênio' },
    { id: 'convenio_num', tipo: 'text', label: 'Nº de inscrição no convênio' },
    { id: 'dentista_anterior', tipo: 'text', label: 'Dentista anterior' },
    { id: 'dentista_anterior_data', tipo: 'text', label: 'Atendido em (mês/ano)' }
  ]},
  { id: 'responsavel', titulo: 'Responsável pelo tratamento', so: 'menor', campos: [
    { id: 'resp_nome', tipo: 'text', label: 'Nome do responsável legal', obrig: true },
    { id: 'resp_parentesco', tipo: 'radio', label: 'Parentesco', opcoes: ['Mãe', 'Pai', 'Avó / Avô', 'Outro'] },
    { id: 'resp_cpf', tipo: 'text', label: 'CPF', mask: 'cpf' },
    { id: 'resp_rg', tipo: 'text', label: 'RG' },
    { id: 'resp_rg_orgao', tipo: 'text', label: 'Órgão expedidor' },
    { id: 'resp_estado_civil', tipo: 'text', label: 'Estado civil' },
    { id: 'resp_tel', tipo: 'tel', label: 'Telefone / WhatsApp', obrig: true, mask: 'tel' },
    { id: 'resp_email', tipo: 'email', label: 'E-mail' },
    { id: 'conj_nome', tipo: 'text', label: 'Cônjuge do responsável' },
    { id: 'conj_cpf', tipo: 'text', label: 'CPF do cônjuge', mask: 'cpf' },
    { id: 'conj_tel', tipo: 'tel', label: 'Telefone do cônjuge', mask: 'tel' }
  ]},
  { id: 'queixa', titulo: 'Motivo da consulta', campos: [
    { id: 'queixa', tipo: 'textarea', label: 'O que te trouxe à Sá+? Conte o que sente e desde quando.', linhas: 4, doc: 'Queixa principal e evolução da doença atual' }
  ]},
  { id: 'medica', titulo: 'História médica', campos: [
    { id: 'trat_medico', tipo: 'sn', label: 'Faz tratamento médico atualmente?', det: [{ id: 'trat_medico_pq', label: 'Qual e por quê?' }] },
    { id: 'ultimo_trat', tipo: 'text', label: 'Quando fez seu último tratamento médico e por quê?' },
    { id: 'alergia', tipo: 'sn', ns: true, label: 'Tem alergia ou sensibilidade a algum medicamento?', det: [{ id: 'alergia_qual', label: 'Qual medicamento?' }] },
    { id: 'medicamento', tipo: 'sn', label: 'Está tomando algum medicamento?', det: [{ id: 'medicamento_qual', label: 'Qual e por quê?' }] },
    { id: 'antibiotico', tipo: 'sn', label: 'Já tomou antibiótico?', det: [{ id: 'antibiotico_qual', label: 'Qual e por quê?' }] },
    { id: 'antiinflamatorio', tipo: 'sn', label: 'Já tomou anti-inflamatório?', det: [{ id: 'antiinflamatorio_qual', label: 'Qual?' }] },
    { id: 'analgesico', tipo: 'sn', label: 'Já tomou analgésico?', det: [{ id: 'analgesico_qual', label: 'Qual?' }] },
    { id: 'doenca', tipo: 'sn', label: 'Tem alguma doença ou alteração de saúde?', det: [{ id: 'doenca_qual', label: 'Qual?' }] },
    { id: 'cirurgia', tipo: 'sn', label: 'Já foi hospitalizado(a) ou fez cirurgia?', det: [{ id: 'cirurgia_quando', label: 'Quando e por quê?' }] },
    { id: 'transfusao', tipo: 'sn', label: 'Já recebeu transfusão de sangue?', det: [{ id: 'transfusao_quando', label: 'Quando e por quê?' }] },
    { id: 'gestante', tipo: 'sn', so: 'adulto', label: 'Está grávida ou amamentando?', det: [{ id: 'gestante_sem', label: 'Quantas semanas / meses?' }] },
    { id: 'fuma', tipo: 'sn', so: 'adulto', label: 'Fuma?', det: [{ id: 'fuma_qtd', label: 'Quanto por dia?' }] },
    { id: 'doencas', tipo: 'grade', label: 'Tem ou teve alguma destas condições?', itens: [
      ['cardiopatia', 'Problema no coração'], ['bronquite', 'Bronquite'], ['anemia', 'Anemia'], ['diabetes', 'Diabetes'],
      ['rinite', 'Rinite'], ['sinusite', 'Sinusite'], ['hepatite', 'Hepatite'], ['colesterol', 'Colesterol alto'],
      ['febre_reum', 'Febre reumática'], ['asma', 'Asma'], ['cansaco', 'Cansaço frequente'], ['rins', 'Alteração nos rins ou bexiga'],
      ['sangramento', 'Sangra muito quando se corta']] },
    { id: 'pressao', tipo: 'radio', label: 'Pressão arterial', opcoes: ['Normal', 'Baixa', 'Alta', 'Não sei'] }
  ]},
  { id: 'odonto', titulo: 'História odontológica', campos: [
    { id: 'primeira_visita', tipo: 'sn', label: 'É a primeira vez no dentista?' },
    { id: 'ultimo_odonto', tipo: 'text', label: 'Quando foi o último tratamento odontológico? (mês/ano)' },
    { id: 'abandonou', tipo: 'sn', label: 'Já abandonou algum tratamento odontológico?', det: [{ id: 'abandonou_pq', label: 'Por quê?' }] },
    { id: 'anestesia', tipo: 'sn', label: 'Já recebeu anestesia no dentista?', det: [{ id: 'anestesia_reacao', label: 'Teve alguma reação?' }] },
    { id: 'regular', tipo: 'sn', label: 'Vai ao dentista regularmente?', det: [{ id: 'regular_freq', label: 'De quanto em quanto tempo?' }] },
    { id: 'comportamento', tipo: 'text', so: 'menor', label: 'Como a criança se comportou em atendimentos anteriores?' },
    { id: 'gravidade', tipo: 'radio', so: 'menor', label: 'Como você definiria os problemas na boca do seu filho(a)?', opcoes: ['Simples', 'Médio', 'Grave', 'Muito grave'] },
    { id: 'primeiro_dente', tipo: 'text', so: 'menor', label: 'Com quantos meses nasceu o primeiro dente?' }
  ]},
  { id: 'higiene', titulo: 'Higiene bucal', campos: [
    { id: 'escova_freq', tipo: 'radio', label: 'Quantas vezes por dia escova os dentes?', opcoes: ['1 vez', '2 vezes', '3 vezes ou mais', 'Nem todo dia'] },
    { id: 'creme', tipo: 'text', label: 'Qual creme dental usa?' },
    { id: 'fio', tipo: 'sn', label: 'Usa fio dental?' },
    { id: 'bochecho', tipo: 'sn', label: 'Faz bochecho com enxaguante / flúor?', det: [{ id: 'bochecho_qual', label: 'Qual?' }] },
    { id: 'lingua', tipo: 'sn', label: 'Escova a língua?' },
    { id: 'quem_higieniza', tipo: 'text', so: 'menor', label: 'Quem faz a escovação da criança?' },
    { id: 'inicio_creme', tipo: 'text', so: 'menor', label: 'Com que idade começou a usar creme dental?' }
  ]},
  { id: 'habitos', titulo: 'Hábitos', campos: [
    { id: 'habitos', tipo: 'checks', label: 'Marque o que acontece com frequência', itens: [
      ['boca_aberta', 'Dorme de boca aberta'], ['ronca', 'Ronca'], ['baba', 'Baba no travesseiro'], ['morde_obj', 'Morde objetos'],
      ['morde_labio', 'Morde os lábios'], ['range', 'Range ou aperta os dentes'], ['unhas', 'Rói unhas']] },
    { id: 'succao_dedo', tipo: 'text', so: 'menor', label: 'Chupa / chupou o dedo? Até que idade?' },
    { id: 'chupeta', tipo: 'text', so: 'menor', label: 'Usa / usou chupeta? Até que idade?' },
    { id: 'mamadeira_hab', tipo: 'text', so: 'menor', label: 'Usa / usou mamadeira? Até que idade?' }
  ]},
  { id: 'alimentacao', titulo: 'Alimentação', so: 'menor', campos: [
    { id: 'mamadeira', tipo: 'checks', label: 'Mamadeira', itens: [['acucar', 'Com açúcar'], ['sem_acucar', 'Sem açúcar'], ['diurna', 'Durante o dia'], ['noturna', 'À noite']] },
    { id: 'alimentacao', tipo: 'radio', label: 'Alimentação predominante', opcoes: ['Sólida', 'Pastosa', 'Líquida'] },
    { id: 'refeicoes', tipo: 'text', label: 'Quantas refeições por dia?' },
    { id: 'belisca', tipo: 'sn', label: 'Costuma beliscar entre as refeições?' },
    { id: 'acucar', tipo: 'text', label: 'Principal forma de açúcar (doces, sucos, refrigerante...)' }
  ]},
  { id: 'perfil', titulo: 'Perfil da criança', so: 'menor', campos: [
    { id: 'perfil', tipo: 'checks', label: 'Como você descreveria seu filho(a)?', itens: [
      ['calma', 'Calma'], ['agitada', 'Agitada'], ['extrovertida', 'Extrovertida'], ['introvertida', 'Introvertida'], ['comunicativa', 'Comunicativa'], ['reservada', 'Reservada']] }
  ]},
  { id: 'gerais', titulo: 'Outras informações', campos: [
    { id: 'info_gerais', tipo: 'textarea', label: 'Algo mais que a equipe deve saber?', linhas: 3 }
  ]}
];

/* ===== utilitários compartilhados ===== */
window.PRONT = (() => {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const soAttr = x => x.so ? ` data-so="${x.so}"` : '';

  function campoHTML(c) {
    const req = c.obrig ? ' required' : '';
    const lab = `${esc(c.label)}${c.obrig ? ' <em aria-hidden="true">*</em>' : ''}`;
    switch (c.tipo) {
      case 'text': case 'email': case 'tel': case 'date':
        return `<div class="campo"${soAttr(c)}><label for="f-${c.id}">${lab}</label><input type="${c.tipo}" id="f-${c.id}" name="${c.id}"${c.auto ? ` autocomplete="${c.auto}"` : ''}${c.mask ? ` data-mask="${c.mask}" inputmode="numeric"` : ''}${c.valor ? ` value="${esc(c.valor)}"` : ''}${req}></div>`;
      case 'textarea':
        return `<div class="campo largo"${soAttr(c)}><label for="f-${c.id}">${lab}</label><textarea id="f-${c.id}" name="${c.id}" rows="${c.linhas || 3}"${req}></textarea></div>`;
      case 'radio':
        return `<fieldset class="campo largo"${soAttr(c)}><legend>${lab}</legend><div class="chips">${c.opcoes.map(o => `<label class="chip"><input type="radio" name="${c.id}" value="${esc(o)}"><span>${esc(o)}</span></label>`).join('')}</div></fieldset>`;
      case 'sn': {
        const ops = ['Sim', 'Não'].concat(c.ns ? ['Não sei'] : []);
        return `<fieldset class="campo largo sn"${soAttr(c)} data-sn="${c.id}"><legend>${lab}</legend><div class="chips">${ops.map(o => `<label class="chip"><input type="radio" name="${c.id}" value="${o}"><span>${o}</span></label>`).join('')}</div>${(c.det || []).map(d => `<div class="det" hidden><label for="f-${d.id}">${esc(d.label)}</label><input type="text" id="f-${d.id}" name="${d.id}"></div>`).join('')}</fieldset>`;
      }
      case 'grade':
        return `<fieldset class="campo largo grade"${soAttr(c)}><legend>${lab}</legend><div class="grade-lista">${c.itens.map(([k, t]) => `<div class="grade-item"><span>${esc(t)}</span><div class="chips mini"><label class="chip"><input type="radio" name="${c.id}.${k}" value="Sim"><span>Sim</span></label><label class="chip"><input type="radio" name="${c.id}.${k}" value="Não"><span>Não</span></label></div></div>`).join('')}</div></fieldset>`;
      case 'checks':
        return `<fieldset class="campo largo"${soAttr(c)}><legend>${lab}</legend><div class="chips">${c.itens.map(([k, t]) => `<label class="chip"><input type="checkbox" name="${c.id}" value="${k}"><span>${esc(t)}</span></label>`).join('')}</div></fieldset>`;
    }
  }

  function render(alvo) {
    alvo.innerHTML = ANAMNESE.map((s, i) => `<section class="bloco" id="s-${s.id}"${soAttr(s)}><h2><span class="num">${String(i + 1).padStart(2, '0')}</span>${esc(s.titulo)}</h2><div class="grid">${s.campos.map(campoHTML).join('')}</div></section>`).join('');
  }

  function idade(nasc) {
    if (!nasc) return null;
    const [y, m, d] = nasc.split('-').map(Number); const h = new Date();
    let a = h.getFullYear() - y; if (h.getMonth() + 1 < m || (h.getMonth() + 1 === m && h.getDate() < d)) a--;
    return a;
  }

  function atualizar(form) {
    const a = idade(form.elements.nascimento?.value);
    const menor = a !== null && a < 18;
    form.dataset.menor = menor ? '1' : '0';
    form.querySelectorAll('[data-so]').forEach(el => {
      const ok = el.dataset.so === 'menor' ? menor : !menor;
      el.hidden = !ok;
      el.querySelectorAll('input,textarea').forEach(i => i.disabled = !ok);
    });
    form.querySelectorAll('[data-sn]').forEach(fs => {
      const v = (fs.querySelector('input[type=radio]:checked') || {}).value;
      fs.querySelectorAll('.det').forEach(d => { d.hidden = v !== 'Sim'; });
    });
    return { idade: a, menor };
  }

  function mascaras(form) {
    form.addEventListener('input', e => {
      const m = e.target.dataset.mask; if (!m) return;
      const d = e.target.value.replace(/\D/g, '');
      if (m === 'cpf') { const x = d.slice(0, 11); e.target.value = x.replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})\.(\d{3})(\d)/, '$1.$2.$3').replace(/(\d{3})\.(\d{3})\.(\d{3})(\d{1,2})/, '$1.$2.$3-$4'); }
      if (m === 'tel') { const x = d.slice(0, 11); let v = x; if (x.length > 2) v = `(${x.slice(0, 2)}) ${x.slice(2)}`; if (x.length > 6) v = `(${x.slice(0, 2)}) ${x.slice(2, x.length - 4)}-${x.slice(-4)}`; e.target.value = v; }
    });
  }

  function ler(form, prefixo) {
    const o = {};
    for (const el of form.elements) {
      if (!el.name || el.disabled || (prefixo && !el.closest(prefixo))) continue;
      if (el.type === 'radio') { if (el.checked) o[el.name] = el.value; }
      else if (el.type === 'checkbox') { o[el.name] = o[el.name] || []; if (el.checked) o[el.name].push(el.value); }
      else if (el.value.trim()) o[el.name] = el.value.trim();
    }
    return o;
  }

  function preencher(form, dados) {
    for (const el of form.elements) {
      if (!el.name || !(el.name in dados)) continue;
      const v = dados[el.name];
      if (el.type === 'radio') el.checked = el.value === v;
      else if (el.type === 'checkbox') el.checked = Array.isArray(v) && v.includes(el.value);
      else el.value = v;
    }
  }

  function faltando(form) {
    const f = [];
    form.querySelectorAll('[required]').forEach(el => { if (!el.disabled && !el.value.trim()) f.push(el); });
    return f;
  }

  /* documento: anamnese em formato de leitura */
  function docAnamnese(d, menor) {
    const val = v => (v === undefined || v === '' || (Array.isArray(v) && !v.length)) ? '<span class="vz">—</span>' : esc(Array.isArray(v) ? v.join(', ') : v);
    return ANAMNESE.filter(s => !s.so || (s.so === 'menor') === menor).map(s => {
      const linhas = s.campos.filter(c => !c.so || (c.so === 'menor') === menor).map(c => {
        const lab = esc(c.doc || c.label);
        if (c.tipo === 'grade') {
          return `<tr><th colspan="2">${lab}</th></tr>` + `<tr><td colspan="2"><div class="dgrade">${c.itens.map(([k, t]) => `<span><b class="${d[c.id + '.' + k] === 'Sim' ? 'sim' : ''}">${val(d[c.id + '.' + k])}</b> ${esc(t)}</span>`).join('')}</div></td></tr>`;
        }
        if (c.tipo === 'checks') {
          const nomes = (d[c.id] || []).map(k => (c.itens.find(i => i[0] === k) || [k, k])[1]);
          return `<tr><th>${lab}</th><td>${val(nomes)}</td></tr>`;
        }
        let v = val(d[c.id]);
        if (c.tipo === 'sn' && d[c.id] === 'Sim' && c.det) v += c.det.map(x => d[x.id] ? ` — ${esc(x.label.replace(/\?$/, ''))}: ${esc(d[x.id])}` : '').join('');
        if (c.tipo === 'date' && d[c.id]) { const [y, m, dd] = d[c.id].split('-'); v = `${dd}/${m}/${y}`; }
        return `<tr><th>${lab}</th><td>${v}</td></tr>`;
      }).join('');
      return `<h3>${esc(s.titulo)}</h3><table class="dt">${linhas}</table>`;
    }).join('');
  }

  return { esc, render, atualizar, mascaras, ler, preencher, faltando, idade, docAnamnese };
})();
