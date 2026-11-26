/*
 * Adaptador local para a Rotina de Contas.
 * No claude.ai a página usa o banco do Artifact (window.claude.use('db')).
 * Fora dele, como no GitHub Pages, este arquivo oferece a mesma interface
 * guardando os dados no localStorage do navegador, com dados de exemplo.
 */
(function () {
  if (window.claude) return;

  const KEY = 'rc-demo-db-v2';
  const clone = v => JSON.parse(JSON.stringify(v));
  const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
  function merge(t, s) {
    for (const k in s) {
      const v = s[k];
      if (isObj(v)) { if (!isObj(t[k])) t[k] = {}; merge(t[k], v); } else t[k] = v;
    }
    return t;
  }

  /* ---------- dados de exemplo (fictícios) ---------- */
  function mondayOf(d) { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; }
  function addDays(d, n) { const x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function weekKey(mon) {
    const t = new Date(Date.UTC(mon.getFullYear(), mon.getMonth(), mon.getDate() + 3));
    const y = t.getUTCFullYear();
    const w = Math.floor((t - Date.UTC(y, 0, 1)) / 864e5 / 7) + 1;
    return y + '-W' + String(w).padStart(2, '0');
  }
  function localISO(d) { const p = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`; }

  function seed() {
    const mon = mondayOf(new Date());
    const criado = new Date(addDays(mon, -60)).toISOString();
    const R = ['cad', 'ads', 'anu', 'pro'];
    const docs = {
      'config/rotina': {
        bpo: [
          { id: 'cad', label: 'Cadastrar tarefa' },
          { id: 'ads', label: 'Verificar ADS' },
          { id: 'anu', label: 'Verificar anúncios' },
          { id: 'pro', label: 'Verificar promoções' }
        ],
        cons: [
          { id: 'ori', label: 'Enviar orientações' },
          { id: 'apl', label: 'Conferir se aplicou' },
          { id: 'ads', label: 'Verificar ADS' }
        ]
      }
    };
    const cli = [
      ['c1', 'Casa Aurora Utilidades', 'Marina', true, [], 'Reunião toda terça.', ['Mercado Livre', 'Shopee'], 'Bling', 'Mercado Turbo'],
      ['c2', 'Ferragens Ponto Forte', 'Rafael', false, ['Conferir estoque Full'], '', ['Mercado Livre', 'Amazon'], 'Olist', 'Gestor Seller'],
      ['c3', 'Bella Pele Cosméticos', 'Carla', true, [], 'Reunião quinzenal com a dona.', ['Shopee', 'TikTok Shop', 'Loja própria'], 'Tray', 'Nenhum'],
      ['c4', 'Pet Vila Nova', 'Juliana', false, [], '', ['Mercado Livre', 'Magalu'], 'Bling', 'Mercado Turbo'],
      ['c5', 'Moda Ribeira', 'Pedro', false, ['Responder perguntas pendentes'], 'Coleção nova em dezembro.', ['Shein', 'Shopee'], 'Magazord', 'Gestor Seller'],
      ['c6', 'Tech Lar Eletrônicos', 'André', true, [], '', ['Mercado Livre', 'Amazon', 'Magalu'], 'Bling', 'Gestor Seller'],
      ['c7', 'Doce Trigo Empório', 'Lúcia', false, [], '', ['Loja própria'], 'Tray', 'Nenhum'],
      ['c8', 'Atelier Linha Fina', 'Beatriz', false, [], '', ['Mercado Livre'], 'Olist', 'Nenhum']
    ];
    cli.forEach(([id, nome, contato, cons, extras, obs, canais, erp, dre]) => {
      docs['clientes/' + id] = { nome, tipo: cons ? 'cons' : 'bpo', consultoria: cons, contato, canais, erp, dre, extras, obs, arquivado: false, criado };
    });

    const all = (ids, v) => Object.fromEntries(ids.map(i => [i, v]));
    const RC = ['ori', 'apl', 'ads'];
    const consIds = ['c1', 'c3', 'c6'];
    const full = c => consIds.includes(c) ? all(RC, 'ok') : all(R.concat(c === 'c2' ? ['x-conferir-estoque-full'] : c === 'c5' ? ['x-responder-perguntas-pendentes'] : []), 'ok');
    const reunOk = { marcada: true, feita: true, crm: true, bpo: true };

    // semanas anteriores: quase tudo feito, com uma ou outra falha
    for (let n = 1; n <= 5; n++) {
      const key = weekKey(addDays(mon, -7 * n));
      const checks = {}; const reun = {};
      cli.forEach(([id, , , cons]) => {
        checks[id] = full(id);
        if (cons) reun[id] = clone(reunOk);
      });
      if (n === 2) { delete checks.c7; checks.c4 = { cad: 'ok', ads: 'ok' }; }
      if (n === 4) { checks.c8 = { cad: 'ok', ads: 'na', anu: 'ok' }; reun.c6 = { sem: true }; }
      docs['semanas/' + key] = { semana: key, checks, reun, notas: {} };
    }

    // semana atual: em andamento
    const key = weekKey(mon);
    const quinta = addDays(mon, 3); quinta.setHours(14, 0, 0, 0);
    docs['semanas/' + key] = {
      semana: key,
      checks: {
        c1: { ori: 'ok', apl: 'ok', ads: 'ok' },
        c2: { cad: 'ok', ads: 'ok', anu: 'ok', pro: 'ok', 'x-conferir-estoque-full': 'ok' },
        c3: { ori: 'ok' },
        c4: { cad: 'ok', ads: 'ok', anu: 'ok', pro: 'na' },
        c5: { cad: 'ok', anu: 'ok' },
        c6: {}
      },
      reun: {
        c1: { marcada: true, feita: true, crm: true, bpo: true, data: localISO(addDays(mon, 1)).slice(0, 11) + '10:00' },
        c3: { marcada: true, data: localISO(quinta) },
        c6: {}
      },
      notas: {
        c1: 'Combinamos subir o orçamento de ADS dos jogos de panela e ativar a promoção relâmpago até sexta.',
        c4: 'Revisamos os anúncios e ajustamos as campanhas de ADS. Sem promoção ativa nesta semana, a pedido do cliente.'
      }
    };
    return docs;
  }

  /* ---------- armazenamento ---------- */
  let data;
  try { data = JSON.parse(localStorage.getItem(KEY)); } catch (_) { data = null; }
  if (!data || typeof data !== 'object') data = seed();
  function persist() { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (_) {} }
  persist();

  const listeners = new Set();
  function notify() { persist(); setTimeout(() => listeners.forEach(l => l()), 0); }
  const err = (code, message) => Object.assign(new Error(message), { code });
  const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

  function docSnap(path) {
    const exists = Object.prototype.hasOwnProperty.call(data, path);
    const v = exists ? clone(data[path]) : undefined;
    return { id: path.split('/').pop(), ref: docRef(path), exists, data: () => v, metadata: { fromCache: false } };
  }
  function docRef(path) {
    return {
      id: path.split('/').pop(), path,
      async get() { return docSnap(path); },
      async set(v) { data[path] = clone(v); notify(); },
      async update(p) { if (!(path in data)) throw err('not_found', 'Documento não existe.'); merge(data[path], clone(p)); notify(); },
      async delete() { delete data[path]; notify(); },
      onSnapshot(cb) { const l = () => cb(docSnap(path)); listeners.add(l); setTimeout(l, 0); return () => listeners.delete(l); }
    };
  }
  function query(name, opts) {
    const run = () => {
      let docs = Object.keys(data).filter(p => p.startsWith(name + '/') && p.split('/').length === name.split('/').length + 1).map(docSnap);
      if (opts.order) {
        const [f, dir] = opts.order;
        docs.sort((a, b) => { const x = a.data()[f], y = b.data()[f]; return (x > y ? 1 : x < y ? -1 : 0) * (dir === 'desc' ? -1 : 1); });
      }
      if (opts.limit) docs = docs.slice(0, opts.limit);
      return { docs, size: docs.length, empty: !docs.length, metadata: { fromCache: false } };
    };
    return {
      orderBy(f, dir) { return query(name, { ...opts, order: [f, dir || 'asc'] }); },
      limit(n) { return query(name, { ...opts, limit: n }); },
      async get() { return run(); },
      onSnapshot(cb) { const l = () => cb(run()); listeners.add(l); setTimeout(l, 0); return () => listeners.delete(l); }
    };
  }
  function collection(name) {
    return Object.assign(query(name, {}), {
      doc(id) { return docRef(name + '/' + (id || newId())); },
      async add(v) { const id = newId(); data[name + '/' + id] = clone(v); notify(); return docRef(name + '/' + id); }
    });
  }
  const db = { doc: docRef, collection };

  window.claude = { use: async name => (name === 'db' ? db : null) };

  /* ---------- aviso de demonstração ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    const bar = document.createElement('div');
    bar.className = 'demo-note';
    bar.innerHTML = '<span>Demonstração com clientes fictícios. O que você marcar fica salvo só neste navegador.</span><button type="button">Restaurar exemplo</button>';
    bar.querySelector('button').addEventListener('click', () => {
      try { localStorage.removeItem(KEY); } catch (_) {}
      location.reload();
    });
    document.body.appendChild(bar);
  });
})();
