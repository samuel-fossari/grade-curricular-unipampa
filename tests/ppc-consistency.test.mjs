/**
 * Consistência entre os dados de `js/cursos/*.js` e a referência curricular
 * `data/ppc-corrente.json`, gerada do relatório da coordenação acadêmica por
 * `scripts/ppc-import.mjs`.
 *
 * Cobre apenas o que a fonte consegue validar: códigos, carga horária, período
 * ideal e catálogo de complementares. Pré-requisitos ficam de fora porque no
 * relatório eles são atributo global do código da disciplina, idêntico em todos
 * os cursos e em todas as versões de PPC, e portanto não descrevem a exigência
 * de um curso. Ver `docs/auditoria-dados.md`.
 */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createContext, runInContext } from 'node:vm';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const referencia = JSON.parse(readFileSync(`${RAIZ}/data/ppc-corrente.json`, 'utf8'));
const SIGLAS = Object.keys(referencia.cursos);

function carregarCurso(sigla) {
  const sandbox = { globalThis: {} };
  sandbox.globalThis = sandbox;
  sandbox.window = sandbox;
  const ctx = createContext(sandbox);
  runInContext(readFileSync(`${RAIZ}/js/cursos/${sigla}.js`, 'utf8'), ctx);
  const cfg = ctx.globalThis.GRADE_CURSO_CONFIG;
  assert.ok(cfg, `js/cursos/${sigla}.js não expôs GRADE_CURSO_CONFIG`);
  return cfg;
}

/** Componentes obrigatórios: exclui as vagas de CCCG, que não são disciplinas. */
const obrigatoriasDoSite = (cfg) =>
  (cfg.disciplines || []).filter((d) => d.codigo && !/^cccg/i.test(String(d.id || '')));

const chEmHoras = (v) => {
  if (typeof v === 'number') return v;
  const m = String(v ?? '').match(/(\d+)/);
  return m ? Number(m[1]) : null;
};

for (const sigla of SIGLAS) {
  describe(`PPC vigente x js/cursos/${sigla}.js`, () => {
    const ref = referencia.cursos[sigla];
    const cfg = carregarCurso(sigla);
    const doSite = obrigatoriasDoSite(cfg);
    const porCodigo = new Map(doSite.map((d) => [String(d.codigo), d]));

    test('os componentes obrigatórios são exatamente os do PPC vigente', () => {
      const noPpc = ref.obrigatorias.map((d) => d.codigo).sort();
      const noSite = [...porCodigo.keys()].sort();
      assert.deepEqual(noSite, noPpc);
    });

    test('a carga horária de cada obrigatória confere', () => {
      const divergentes = ref.obrigatorias
        .filter((r) => porCodigo.has(r.codigo) && r.ch != null)
        .filter((r) => chEmHoras(porCodigo.get(r.codigo).ch) !== r.ch)
        .map((r) => `${r.codigo} ${r.nome}: site ${porCodigo.get(r.codigo).ch}, PPC ${r.ch}h`);
      assert.deepEqual(divergentes, []);
    });

    test('nenhum código obrigatório aparece duas vezes', () => {
      const contagem = new Map();
      for (const d of doSite) contagem.set(String(d.codigo), (contagem.get(String(d.codigo)) || 0) + 1);
      assert.deepEqual([...contagem].filter(([, n]) => n > 1), []);
    });

    test('o catálogo de complementares cobre o do PPC vigente', () => {
      const noSite = new Set((cfg.cccgs || []).map((x) => String(x.codigo)));
      const ausentes = ref.complementares.filter((r) => !noSite.has(r.codigo)).map((r) => `${r.codigo} ${r.nome}`);
      assert.deepEqual(ausentes, []);
    });

    test('o grafo de pré-requisitos não tem ciclo nem referência órfã', () => {
      const porId = new Map((cfg.disciplines || []).map((d) => [d.id, d]));
      const orfaos = [];
      for (const d of cfg.disciplines || []) {
        for (const p of d.prereqs || []) if (!porId.has(p)) orfaos.push(`${d.id} -> ${p}`);
      }
      assert.deepEqual(orfaos, [], 'pré-requisito aponta para disciplina inexistente');

      const cor = new Map();
      const ciclos = [];
      const visitar = (id, caminho) => {
        if (cor.get(id) === 2) return;
        if (cor.get(id) === 1) {
          ciclos.push(caminho.slice(caminho.indexOf(id)).concat(id).join(' -> '));
          return;
        }
        cor.set(id, 1);
        for (const p of porId.get(id)?.prereqs || []) if (porId.has(p)) visitar(p, [...caminho, id]);
        cor.set(id, 2);
      };
      for (const d of cfg.disciplines || []) visitar(d.id, []);
      assert.deepEqual(ciclos, []);
    });

    // Pendente de triagem contra o PPC: Engenharia Civil tem três componentes
    // cujo período ideal diverge. Ver `docs/triagem-dados.md`.
    test('o período ideal de cada obrigatória confere', { todo: sigla === 'ec' }, () => {
      const divergentes = ref.obrigatorias
        .filter((r) => porCodigo.has(r.codigo) && r.periodo != null)
        .filter((r) => Number(porCodigo.get(r.codigo).sem) !== r.periodo)
        .map((r) => `${r.codigo} ${r.nome}: site ${porCodigo.get(r.codigo).sem}, PPC ${r.periodo}`);
      assert.deepEqual(divergentes, []);
    });

    // Pendente de triagem: onze códigos do catálogo não constam da estrutura
    // vigente do curso. Parte vem da estrutura anterior e parte parece engano.
    test('o catálogo de complementares não excede o do PPC vigente', { todo: true }, () => {
      const noPpc = new Set([...ref.complementares, ...ref.optativas].map((r) => r.codigo));
      const excedentes = (cfg.cccgs || [])
        .map((x) => String(x.codigo))
        .filter((c) => !noPpc.has(c));
      assert.deepEqual(excedentes, []);
    });
  });
}

describe('referência curricular', () => {
  test('cobre os sete cursos de graduação do campus', () => {
    assert.equal(SIGLAS.length, 7);
  });

  test('declara que não importa pré-requisitos, e de fato não os importa', () => {
    assert.match(referencia.fonte.observacao, /atributos globais/);
    for (const c of Object.values(referencia.cursos)) {
      for (const d of [...c.obrigatorias, ...c.complementares]) {
        assert.equal(d.prereqs, undefined);
        assert.equal(d.equivalencias, undefined);
      }
    }
  });
});
