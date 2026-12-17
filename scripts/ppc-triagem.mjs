/**
 * Gera `docs/triagem-dados.md`, o roteiro de conferência manual contra os PPCs.
 *
 * Uso:
 *   node scripts/ppc-triagem.mjs --csv "/caminho/4284_Currículo Cursos - PPC todos.csv"
 *
 * Só entra aqui o que a fonte NÃO consegue decidir sozinha. O que ela decide
 * está em `data/ppc-corrente.json` e é verificado por
 * `tests/ppc-consistency.test.mjs`.
 *
 * Sobre pré-requisitos: o campo `pre-requisitos` do relatório é atributo global
 * do código da disciplina, idêntico em todos os cursos e em todas as versões de
 * PPC (ver `docs/auditoria-dados.md`). Ele é, portanto, a união das exigências de
 * todos os currículos que já usaram aquele código. Para extrair dele algo útil,
 * duas restrições são aplicadas, nenhuma das quais torna o resultado conclusivo:
 *
 *   1. a exigência só conta se o código exigido pertence à estrutura vigente do
 *      próprio curso;
 *   2. a exigência só conta se algum dos códigos equivalentes que a satisfazem
 *      tem período ideal anterior ao da disciplina, já que um pré-requisito
 *      cursado depois é impossível.
 *
 * Códigos equivalentes são agrupados por nome: o relatório lista alternativas
 * como itens separados, e declarar qualquer uma satisfaz a exigência.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { createContext, runInContext } from 'node:vm';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SAIDA = `${RAIZ}/docs/triagem-dados.md`;
const referencia = JSON.parse(readFileSync(`${RAIZ}/data/ppc-corrente.json`, 'utf8'));

const NOME_CURSO = {
  es: 'Engenharia de Software', cc: 'Ciência da Computação', ec: 'Engenharia Civil',
  ee: 'Engenharia Elétrica', em: 'Engenharia Mecânica', ea: 'Engenharia Agrícola',
  et: 'Engenharia de Telecomunicações',
};

function caminhoCsv() {
  const i = process.argv.indexOf('--csv');
  const arg = i >= 0 ? process.argv[i + 1] : process.env.PPC_CSV;
  if (!arg) { console.error('Informe o CSV: --csv "<caminho>" ou PPC_CSV="<caminho>"'); process.exit(1); }
  return arg;
}
function parseCsv(text, delimiter = ';') {
  const linhas = []; let linha = [], campo = '', aspas = false;
  for (let i = 0; i < text.length; i++) { const c = text[i];
    if (aspas) { if (c === '"' && text[i+1] === '"') { campo += '"'; i++; } else if (c === '"') aspas = false; else campo += c; }
    else if (c === '"') aspas = true;
    else if (c === delimiter) { linha.push(campo); campo = ''; }
    else if (c === '\n') { linha.push(campo); linhas.push(linha); linha = []; campo = ''; }
    else if (c !== '\r') campo += c; }
  if (campo || linha.length) { linha.push(campo); linhas.push(linha); }
  const cab = linhas.shift().map((h) => h.trim());
  return linhas.filter((l) => l.length > 1).map((l) => Object.fromEntries(cab.map((h, i) => [h, (l[i] ?? '').trim()])));
}
function carregarCurso(sigla) {
  const s = { globalThis: {} }; s.globalThis = s; s.window = s;
  const ctx = createContext(s);
  runInContext(readFileSync(`${RAIZ}/js/cursos/${sigla}.js`, 'utf8'), ctx);
  return ctx.globalThis.GRADE_CURSO_CONFIG;
}

const norm = (s) => String(s || '').trim().toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const chave = (s) => norm(s).replace(/[^A-Z0-9]+/g, ' ').trim();

const linhas = parseCsv(readFileSync(caminhoCsv(), 'latin1'));
const nomeDoCodigo = new Map();
for (const r of linhas) { const c = norm(r.cod_disciplina); if (c && !nomeDoCodigo.has(c)) nomeDoCodigo.set(c, chave(r.nome_disciplina)); }
const rotuloDoCodigo = new Map();
for (const r of linhas) { const c = norm(r.cod_disciplina); if (c && !rotuloDoCodigo.has(c)) rotuloDoCodigo.set(c, r.nome_disciplina); }

/**
 * Nome curado do site tem prioridade sobre o nome do relatório, que vem em caixa
 * alta e com acentuação incompleta. Cobre disciplinas e catálogo de complementares.
 */
const nomeCurado = new Map();
for (const sigla of Object.keys(referencia.cursos)) {
  const cfg = carregarCurso(sigla);
  for (const d of cfg.disciplines || []) if (d.codigo && d.name) nomeCurado.set(norm(d.codigo), d.name);
  for (const x of cfg.cccgs || []) if (x.codigo && x.nome) nomeCurado.set(norm(x.codigo), x.nome);
}
const rotulo = (codigo) => nomeCurado.get(norm(codigo)) || rotuloDoCodigo.get(norm(codigo)) || '';

const md = [];
const w = (s = '') => md.push(s);

w('# Triagem dos dados curriculares');
w('');
w('Roteiro de conferência manual contra os Projetos Pedagógicos de Curso. Cada');
w('item aqui é uma dúvida que o relatório da coordenação **não resolve**, e não');
w('um erro confirmado. O que o relatório resolve está em `data/ppc-corrente.json`');
w('e é verificado por `tests/ppc-consistency.test.mjs`.');
w('');
w('Gerado por `scripts/ppc-triagem.mjs`. A metodologia está em `docs/auditoria-dados.md`.');
w('');

// ---------------------------------------------------------------- período ideal
w('## 1. Período ideal divergente');
w('');
w('O relatório e o site discordam sobre o semestre em que o componente é oferecido.');
w('Conferir no PPC qual está correto.');
w('');
let nPeriodo = 0;
for (const sigla of Object.keys(referencia.cursos)) {
  const cfg = carregarCurso(sigla);
  const porCodigo = new Map((cfg.disciplines || []).filter((d) => d.codigo && !/^cccg/i.test(String(d.id || ''))).map((d) => [String(d.codigo), d]));
  const divergentes = referencia.cursos[sigla].obrigatorias
    .filter((r) => porCodigo.has(r.codigo) && r.periodo != null && Number(porCodigo.get(r.codigo).sem) !== r.periodo);
  if (!divergentes.length) continue;
  w(`### ${NOME_CURSO[sigla]}`);
  w('');
  w('| componente | site | relatório | correto |');
  w('| --- | --- | --- | --- |');
  for (const r of divergentes) { nPeriodo++; w(`| \`${r.codigo}\` ${rotulo(r.codigo)} | ${porCodigo.get(r.codigo).sem} | ${r.periodo} | |`); }
  w('');
}

// ------------------------------------------------- CCCG fora da estrutura vigente
w('## 2. Complementar no catálogo que a estrutura vigente não lista');
w('');
w('O site oferece o componente como complementar, mas ele não consta da estrutura');
w('vigente daquele curso. Pode ser oferta que saiu do PPC, pode ser engano.');
w('');
w('| curso | componente | situação no relatório | manter? |');
w('| --- | --- | --- | --- |');
let nExcedente = 0;
for (const sigla of Object.keys(referencia.cursos)) {
  const cfg = carregarCurso(sigla);
  const ref = referencia.cursos[sigla];
  const noPpc = new Set([...ref.complementares, ...ref.optativas].map((r) => r.codigo));
  for (const item of cfg.cccgs || []) {
    const cod = String(item.codigo);
    if (noPpc.has(cod)) continue;
    nExcedente++;
    const todas = linhas.filter((r) => norm(r.cod_disciplina) === norm(cod));
    const noProprio = todas.filter((r) => r.cod_curso === ref.codCurso);
    const obrigatoriaVigente = ref.obrigatorias.some((r) => norm(r.codigo) === norm(cod));
    let situacao;
    if (obrigatoriaVigente) situacao = 'é **obrigatória** na estrutura vigente, não complementar';
    else if (noProprio.length) situacao = `consta do curso só como \`${[...new Set(noProprio.map((r) => r.versao))].join('`, `')}\``;
    else if (todas.length) situacao = `código é de outro curso (${[...new Set(todas.map((r) => r.cod_curso))].join(', ')})`;
    else situacao = 'código não existe no relatório';
    w(`| ${sigla.toUpperCase()} | \`${cod}\` ${item.nome} | ${situacao} | |`);
  }
}
w('');

// ------------------------------------------------------------- pré-requisitos
const casos = [];
const inversos = [];
for (const sigla of Object.keys(referencia.cursos)) {
  const cfg = carregarCurso(sigla);
  const ref = referencia.cursos[sigla];
  const idParaCodigo = new Map((cfg.disciplines || []).map((d) => [d.id, norm(d.codigo)]));
  const porCodigo = new Map((cfg.disciplines || []).filter((d) => d.codigo && !/^cccg/i.test(String(d.id || ''))).map((d) => [String(d.codigo), d]));
  const daEstrutura = new Set([...ref.obrigatorias, ...ref.complementares, ...ref.optativas].map((r) => norm(r.codigo)));
  const periodoDe = new Map(ref.obrigatorias.map((r) => [norm(r.codigo), r.periodo]));

  for (const r of ref.obrigatorias) {
    const d = porCodigo.get(r.codigo);
    if (!d) continue;
    const bruto = linhas.find((x) => x.cod_curso === ref.codCurso && x.versao === 'CORRENTE' && norm(x.cod_disciplina) === norm(r.codigo));
    const exigidos = (bruto?.['pre-requisitos'] || '').split(',').map((s) => norm(s.split('-')[0])).filter(Boolean);
    const noSite = new Set((d.prereqs || []).map((p) => idParaCodigo.get(p) || norm(p)).filter(Boolean));

    if (exigidos.length) {
      const doCurso = exigidos.filter((k) => daEstrutura.has(k));
      const grupos = new Map();
      for (const k of doCurso) { const n = nomeDoCodigo.get(k) || k; if (!grupos.has(n)) grupos.set(n, []); grupos.get(n).push(k); }
      const faltam = [...grupos]
        .filter(([, ks]) => !ks.some((k) => noSite.has(k)))
        .filter(([, ks]) => ks.some((k) => { const p = periodoDe.get(k); return p && r.periodo && p < r.periodo; }));
      if (faltam.length) {
        casos.push({ sigla, codigo: r.codigo, nome: r.nome, periodo: r.periodo,
          critico: noSite.size === 0,
          falta: faltam.map(([, ks]) => ks.map((k) => `\`${k}\` ${rotulo(k)} (período ${periodoDe.get(k) ?? '?'})`).join(' ou ')),
          declara: [...noSite] });
      }
    }
    const extras = [...noSite].filter((k) => !exigidos.includes(k));
    if (extras.length) inversos.push({ sigla, codigo: r.codigo, nome: r.nome, extras });
  }
}

w('## 3. Pré-requisito exigido só pelo site');
w('');
w('O site bloqueia o componente por uma exigência que o relatório não registra.');
w('É o grupo de maior risco para o discente: bloquear indevidamente faz perder');
w('matrícula a que ele tinha direito. Como o campo do relatório mistura cursos, a');
w('ausência ali não prova que a exigência seja indevida.');
w('');
w('| curso | componente | exigência só do site | confere no PPC? |');
w('| --- | --- | --- | --- |');
for (const c of inversos) {
  w(`| ${c.sigla.toUpperCase()} | \`${c.codigo}\` ${rotulo(c.codigo)} | ${c.extras.map((k) => `\`${k}\` ${rotulo(k)}`).join('; ')} | |`);
}
w('');

w('## 4. Exigência do relatório que o site não declara');
w('');
w('Passou pelas duas restrições descritas no cabeçalho deste documento, isto é,');
w('o componente exigido pertence à estrutura vigente do curso e é cursado antes.');
w('Marcados como **crítico** os casos em que o site não declara pré-requisito');
w('nenhum para o componente, que são os candidatos mais prováveis a lacuna real.');
w('');
for (const sigla of Object.keys(referencia.cursos)) {
  const doCurso = casos.filter((c) => c.sigla === sigla);
  if (!doCurso.length) continue;
  w(`### ${NOME_CURSO[sigla]}`);
  w('');
  for (const c of doCurso.sort((a, b) => Number(b.critico) - Number(a.critico))) {
    w(`- [ ] ${c.critico ? '**crítico** ' : ''}\`${c.codigo}\` ${rotulo(c.codigo)} (período ${c.periodo})`);
    for (const f of c.falta) w(`    - relatório exige: ${f}`);
    w(`    - site declara: ${c.declara.length ? c.declara.map((k) => `\`${k}\``).join(', ') : '_nenhum pré-requisito_'}`);
  }
  w('');
}

w('## Resumo');
w('');
w('| seção | itens |');
w('| --- | --- |');
w(`| 1. Período ideal divergente | ${nPeriodo} |`);
w(`| 2. Complementar fora da estrutura vigente | ${nExcedente} |`);
w(`| 3. Pré-requisito exigido só pelo site | ${inversos.length} |`);
w(`| 4. Exigência do relatório não declarada no site | ${casos.length}, dos quais ${casos.filter((c) => c.critico).length} críticos |`);
w('');

writeFileSync(SAIDA, md.join('\n'));
console.log(`Triagem gravada em ${SAIDA.replace(RAIZ + '/', '')}`);
console.log(`  período divergente ............ ${nPeriodo}`);
console.log(`  complementar excedente ........ ${nExcedente}`);
console.log(`  pré-requisito só do site ...... ${inversos.length}`);
console.log(`  exigência não declarada ....... ${casos.length} (${casos.filter((c) => c.critico).length} críticos)`);
