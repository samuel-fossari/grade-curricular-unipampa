# Auditoria dos dados curriculares

Confronto entre os dados de `js/cursos/*.js` e o relatório de estrutura curricular
da coordenação acadêmica (`4284_Currículo Cursos - PPC todos.csv`, exportado do
GURI em 22/10/2026, 2.813 linhas, sete cursos de graduação do Campus Alegrete).

## Qual recorte do CSV é o PPC vigente

O CSV traz três valores no campo `versao`: `CORRENTE`, `ATIVO` e `INATIVO`. A
semântica não está documentada no arquivo. Ela foi determinada empiricamente,
usando como gabarito o conjunto de componentes obrigatórios já publicado no site,
que foi conferido manualmente contra os PPCs:

| recorte | aderência média ao site | cursos com coincidência exata |
| --- | --- | --- |
| `CORRENTE` | 0,9955 | 6 de 7 |
| `ATIVO` | 0,2872 | 0 de 7 |
| `CORRENTE` + `ATIVO` | 0,6061 | 0 de 7 |

`CORRENTE` é, portanto, a estrutura vigente, e `ATIVO` são estruturas anteriores
ainda em uso por discentes que ingressaram sob elas. Todo o restante desta
auditoria usa o recorte `CORRENTE`.

## O campo `pre-requisitos` não é por curso

O campo `pre-requisitos` do CSV **não descreve a exigência daquele curso naquele
PPC**. Ele é um atributo global do código da disciplina. A verificação:

- 380 códigos aparecem em mais de um curso;
- para **todos os 380**, o campo é idêntico em todos os cursos;
- o campo também é idêntico entre `INATIVO`, `ATIVO` e `CORRENTE`.

Zero variação. O campo é a união dos pré-requisitos de todos os cursos e de todas
as versões de PPC que já usaram aquele código.

O caso que expôs o problema é `AL0142 Legislação, Ética e Exercício Profissional
de Engenharia`, cujo campo exige simultaneamente `Telecomunicações`, `Orçamento e
Programação de Obras` e `Introdução a Engenharia Mecânica` — pré-requisitos de
três cursos diferentes, impossíveis de coexistir em um só currículo.

**Consequência para o projeto:** este CSV pode validar códigos, carga horária,
período ideal e o catálogo de CCCG. Ele **não pode** validar pré-requisitos. A
mesma limitação vale para qualquer extração automatizada do GURI que use este
relatório. A cadeia de pré-requisitos só pode ser verificada contra o próprio PPC.

## O que está confirmado íntegro

Sobre os 379 componentes obrigatórios dos sete cursos:

| verificação | resultado |
| --- | --- |
| Carga horária divergente | 0 |
| Componente do PPC ausente do site | 0 |
| Componente no site fora do PPC vigente | 0 |
| Ciclos no grafo de pré-requisitos | 0 |
| Referência de pré-requisito a disciplina inexistente | 0 |

## Divergências encontradas

### 1. Código desatualizado (1 caso)

| curso | disciplina | site | PPC vigente |
| --- | --- | --- | --- |
| ET | Comunicações Móveis | `AL0321` | `AL0387` |

Mesmo nome, mesma carga horária (30h) e mesmo período ideal (8). `AL0321` é o
código da estrutura anterior (`ATIVO`).

### 2. Período ideal divergente (3 casos, todos em Engenharia Civil)

| disciplina | site | PPC vigente |
| --- | --- | --- |
| `AL0109` Hidrologia | 5 | 6 |
| `AL0163` Instalações Hidráulicas Prediais | 6 | 7 |
| `AL0171` Arquitetura | 6 | 5 |

### 3. Catálogo de CCCG incompleto (93 códigos)

| curso | no site | no PPC vigente | faltam |
| --- | --- | --- | --- |
| ES | 58 | 72 | 15 |
| CC | 75 | 100 | 33 |
| EC | 29 | 47 | 18 |
| EE | 32 | 35 | 4 |
| EM | 25 | 34 | 10 |
| EA | 13 | 14 | 1 |
| ET | 12 | 24 | 12 |

### 4. Pré-requisito exigido só pelo site (8 casos)

Estes são os de maior risco para o discente, porque bloqueiam uma disciplina que
o PPC pode liberar.

| curso | disciplina | exigência só do site |
| --- | --- | --- |
| EC | `AL0408` Projeto Integrado | `AL0171` Arquitetura |
| EM | `AL0074` Mecanismos | `AL0010` Cálculo II |
| EM | `AL0098` Transferência de Calor e Massa | `AL0020` Cálculo III |
| EM | `AL0471` Refrigeração e Ar Condicionado | `AL0466` Termodinâmica Aplicada |
| EM | `AL0099` Sistemas Hidráulicos e Pneumáticos | `AL0078` Mecânica dos Fluidos |
| ET | `AL0309` Redes de Comunicação | `AL0341` Sistemas Operacionais |
| ET | `AL0318` Sistemas de Comunicação III | `AL0310` Sistemas de Comunicação I |
| ET | `AL0059` Eletrônica Aplicada e Instrumentação | `AL0421` Circuitos Eletrônicos II |

Como o campo do CSV é a união entre cursos, não se pode concluir que estas
exigências sejam indevidas: o PPC do curso pode declará-las sem que o campo as
registre. Elas entram na triagem manual.

### 5. Exigência oficial não declarada no site (54 casos para triagem)

Esta contagem passou por três filtros sucessivos, e a redução entre eles mostra
por que o número cru não serve:

| recorte | casos | critérios |
| --- | --- | --- |
| campo cru do CSV | 91 | compara com o campo como ele vem |
| restrito ao próprio curso | 63 | descarta exigências cujo código não pertence à estrutura do curso |
| temporalmente plausível | 54 | descarta exigências cujo período ideal é igual ou posterior ao da própria disciplina |

Dos 54, em 15 o site não declara pré-requisito nenhum para a disciplina. São os
candidatos mais prováveis a lacuna real, por exemplo `AL0009 Álgebra Linear` (CC,
período 3), que o campo indica exigir `AL0002 Geometria Analítica` (período 2).

**Nenhum dos 54 é erro confirmado.** Como o campo não distingue PPC vigente de PPC
anterior, a lista é um roteiro de conferência contra o PPC, não uma lista de
correções.

## Reprodução

Os scripts desta auditoria dependem do CSV da coordenação, que contém dados
institucionais e não é versionado. O caminho do arquivo é parâmetro dos scripts.
