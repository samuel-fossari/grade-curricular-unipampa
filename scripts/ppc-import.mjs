/**
 * Gera a referência curricular versionada a partir do relatório de estrutura
 * curricular da coordenação acadêmica, exportado do GURI.
 *
 * Uso:
 *   node scripts/ppc-import.mjs --csv "/caminho/4284_Currículo Cursos - PPC todos.csv"
 *   PPC_CSV="/caminho/arquivo.csv" node scripts/ppc-import.mjs
 *
 * O CSV não é versionado: ele contém dados institucionais e fica fora do
 * repositório. A saída, `data/ppc-corrente.json`, é versionada e serve de
 * referência para `tests/ppc-consistency.test.mjs`.
 *
 * Decisões de leitura do CSV, todas verificadas contra os dados (ver
 * `docs/auditoria-dados.md`):
 *
 * - `versao = CORRENTE` é a estrutura vigente. `ATIVO` são estruturas anteriores
 *   ainda cursadas por quem ingressou sob elas, e `INATIVO` são extintas.
 * - `periodo_ideal` é o semestre da disciplina no curso. `semestre_ideal`, apesar
 *   do nome, é atributo do curso: a sua duração em semestres.
 * - `pre-requisitos` e `equivalencias` são atributos globais do código da
 *   disciplina, idênticos em todos os cursos e em todas as versões de PPC que a
 *   usam. Não descrevem a exigência de um curso e por isso NÃO entram aqui.
 * - Nem toda linha é componente curricular. `AL0000` é o marcador de componentes
 *   cursados fora do currículo e `ALACG` é o de aproveitamento de carga horária
 *   vinda de migração curricular. Ambos ficam de fora: não têm parte numérica no
 *   código, que é o que distingue uma disciplina de um marcador de lançamento.
 *   As Atividades Curriculares de Extensão Vinculadas (ACEVs), por outro lado,
 *   são componentes de verdade, com código, carga horária e créditos, e entram.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SAIDA = `${RAIZ}/data/ppc-corrente.json`;

const CURSOS = [
  { sigla: 'es', cod: 'ALES' },
  { sigla: 'cc', cod: 'ALCC' },
  { sigla: 'ec', cod: 'ALEC' },
  { sigla: 'ee', cod: 'ALEE' },
  { sigla: 'em', cod: 'ALEM' },
  { sigla: 'ea', cod: 'ALEA' },
  { sigla: 'et', cod: 'ALET' },
];

/**
 * Marcadores de lançamento do GURI, que ocupam linha de disciplina sem serem uma:
 * `AL0000` (cursados fora do currículo) e `ALACG` (aproveitamento por migração).
 * O que os separa de uma disciplina é não ter parte numérica no código.
 */
const ehMarcador = (codigo) => codigo === 'AL0000' || !/\d/.test(String(codigo || ''));

function caminhoCsv() {
  const i = process.argv.indexOf('--csv');
  const arg = i >= 0 ? process.argv[i + 1] : process.env.PPC_CSV;
  if (!arg) {
    console.error('Informe o CSV: --csv "<caminho>" ou PPC_CSV="<caminho>"');
    process.exit(1);
  }
  return arg;
}

function parseCsv(text, delimiter = ';') {
  const linhas = [];
  let linha = [], campo = '', aspas = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (aspas) {
      if (c === '"' && text[i + 1] === '"') { campo += '"'; i++; }
      else if (c === '"') aspas = false;
      else campo += c;
    } else if (c === '"') aspas = true;
    else if (c === delimiter) { linha.push(campo); campo = ''; }
    else if (c === '\n') { linha.push(campo); linhas.push(linha); linha = []; campo = ''; }
    else if (c !== '\r') campo += c;
  }
  if (campo || linha.length) { linha.push(campo); linhas.push(linha); }
  const cabecalho = linhas.shift().map((h) => h.trim());
  return linhas
    .filter((l) => l.length > 1)
    .map((l) => Object.fromEntries(cabecalho.map((h, i) => [h, (l[i] ?? '').trim()])));
}

/** O GURI exporta nomes em caixa alta. Converte para o padrão do catálogo. */
const MINUSCULAS = new Set(['de', 'da', 'do', 'das', 'dos', 'e', 'em', 'a', 'o', 'as', 'os', 'para', 'com', 'na', 'no', 'à']);
function nomeLegivel(bruto) {
  const texto = String(bruto || '').trim();
  if (!texto) return texto;
  // Nome já em caixa mista fica como está. A comparação ignora trechos como
  // "(EaD)", que sozinhos fariam um nome todo em caixa alta parecer misto.
  const semMarcadores = texto.replace(/\(ead\)/gi, '');
  if (semMarcadores !== semMarcadores.toUpperCase()) return texto;
  return texto
    .toLowerCase()
    .split(/(\s+|\(|\)|\/|-)/)
    .map((parte, i) => {
      if (/^\s+$/.test(parte) || /^[()/-]$/.test(parte)) return parte;
      if (i > 0 && MINUSCULAS.has(parte)) return parte;
      if (parte === 'ead') return 'EaD';
      if (parte === 'i' || /^[ivx]+$/.test(parte)) return parte.toUpperCase();
      return parte.charAt(0).toUpperCase() + parte.slice(1);
    })
    .join('');
}

const numero = (v) => {
  const texto = String(v ?? '').trim();
  if (!texto) return null;
  const n = Number(texto);
  return Number.isFinite(n) ? n : null;
};

const csv = caminhoCsv();
const linhas = parseCsv(readFileSync(csv, 'latin1'));

const referencia = {
  fonte: {
    arquivo: csv.split('/').pop(),
    recorte: 'versao = CORRENTE',
    geradoEm: new Date().toISOString().slice(0, 10),
    observacao:
      'Pré-requisitos e equivalências não entram: no CSV são atributos globais ' +
      'do código da disciplina, não da sua relação com o curso.',
  },
  cursos: {},
};

for (const { sigla, cod } of CURSOS) {
  const doCurso = linhas.filter(
    (r) => r.cod_curso === cod && r.versao === 'CORRENTE' && r.cod_disciplina && !ehMarcador(r.cod_disciplina)
  );
  if (!doCurso.length) {
    console.error(`Nenhuma linha CORRENTE para ${cod}. Abortando para não gerar referência incompleta.`);
    process.exit(1);
  }

  const mapear = (r) => ({
    codigo: r.cod_disciplina,
    nome: nomeLegivel(r.nome_disciplina),
    ch: numero(r.ch_total),
    creditos: numero(r.creditos),
    estrutura: r.nome_estrutura,
  });

  const obrigatorias = doCurso
    .filter((r) => r.tipo_disciplina === 'Obrigatória')
    .map((r) => ({ ...mapear(r), periodo: numero(r.periodo_ideal) }))
    .sort((a, b) => (a.periodo ?? 99) - (b.periodo ?? 99) || a.codigo.localeCompare(b.codigo));

  // "Disciplinas Complementares de Pós-Gradua[ção]" vem truncado no relatório. São
  // componentes de pós ofertados como CCCG na graduação, sob o mesmo grupo de
  // estrutura, e por isso contam como complementares.
  const ehComplementar = (r) =>
    r.tipo_disciplina === 'Disciplina Complementar de Graduação' ||
    r.tipo_disciplina.startsWith('Disciplinas Complementares de Pós-Gradua');

  const complementares = doCurso
    .filter(ehComplementar)
    .map(mapear)
    .sort((a, b) => a.codigo.localeCompare(b.codigo));

  const optativas = doCurso
    .filter((r) => r.tipo_disciplina === 'Optativa')
    .map(mapear)
    .sort((a, b) => a.codigo.localeCompare(b.codigo));

  // Trava contra descarte silencioso: um valor novo de `tipo_disciplina` numa
  // exportação futura não pode sumir da referência sem ninguém notar.
  const naoClassificadas = doCurso.filter(
    (r) => r.tipo_disciplina !== 'Obrigatória' && !ehComplementar(r) && r.tipo_disciplina !== 'Optativa'
  );
  if (naoClassificadas.length) {
    const tipos = [...new Set(naoClassificadas.map((r) => r.tipo_disciplina))];
    console.error(`${cod}: tipo_disciplina não previsto, ${naoClassificadas.length} linha(s): ${tipos.join(', ')}`);
    process.exit(1);
  }

  // Deduplica: o mesmo código pode vir em mais de um grupo de estrutura.
  const unicos = (lista) => {
    const vistos = new Map();
    for (const item of lista) if (!vistos.has(item.codigo)) vistos.set(item.codigo, item);
    return [...vistos.values()];
  };

  referencia.cursos[sigla] = {
    codCurso: cod,
    curso: doCurso[0].curso,
    semestres: numero(doCurso[0].semestre_ideal),
    obrigatorias: unicos(obrigatorias),
    complementares: unicos(complementares),
    optativas: unicos(optativas),
  };
}

mkdirSync(`${RAIZ}/data`, { recursive: true });
writeFileSync(SAIDA, JSON.stringify(referencia, null, 2) + '\n');

console.log(`Referência gravada em ${SAIDA.replace(RAIZ + '/', '')}`);
for (const [sigla, c] of Object.entries(referencia.cursos)) {
  console.log(
    `  ${sigla.toUpperCase().padEnd(3)} ${String(c.obrigatorias.length).padStart(3)} obrigatórias` +
    `  ${String(c.complementares.length).padStart(3)} complementares` +
    `  ${String(c.optativas.length).padStart(2)} optativas` +
    `  ${c.semestres ?? '?'} semestres`
  );
}
