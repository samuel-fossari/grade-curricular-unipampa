# Triagem dos dados curriculares

Roteiro de conferência manual contra os Projetos Pedagógicos de Curso. Cada
item aqui é uma dúvida que o relatório da coordenação **não resolve**, e não
um erro confirmado. O que o relatório resolve está em `data/ppc-corrente.json`
e é verificado por `tests/ppc-consistency.test.mjs`.

Gerado por `scripts/ppc-triagem.mjs`. A metodologia está em `docs/auditoria-dados.md`.

## 1. Período ideal divergente

O relatório e o site discordam sobre o semestre em que o componente é oferecido.
Conferir no PPC qual está correto.

### Engenharia Civil

| componente | site | relatório | correto |
| --- | --- | --- | --- |
| `AL0171` Arquitetura | 6 | 5 | |
| `AL0109` Hidrologia | 5 | 6 | |
| `AL0163` Instalações Hidráulicas Prediais | 6 | 7 | |

## 2. Complementar no catálogo que a estrutura vigente não lista

O site oferece o componente como complementar, mas ele não consta da estrutura
vigente daquele curso. Pode ser oferta que saiu do PPC, pode ser engano.

| curso | componente | situação no relatório | manter? |
| --- | --- | --- | --- |
| ES | `AL2241` Libras II (EaD) | consta do curso só como `ATIVO` | |
| CC | `AL0505` Sistemas Distribuídos | código não existe no relatório | |
| CC | `AL2098` Computação e Cidadania | consta do curso só como `ATIVO` | |
| CC | `JLEAD013` Prática em Linguagem III (EaD) | código é de outro curso (ALES) | |
| CC | `AL2013` Redação Técnica | consta do curso só como `ATIVO` | |
| CC | `AL0326` Resolução de Problemas I | código é de outro curso (ALES) | |
| CC | `AL0323` Algoritmos e Programação | código é de outro curso (ALES) | |
| CC | `AL0347` Resolução de Problemas VI | código é de outro curso (ALES) | |
| CC | `AL0346` Resolução de Problemas V | código é de outro curso (ALES) | |
| EE | `AL2222` Qualidade de Energia | código não existe no relatório | |
| EM | `AL0024` Circuitos Elétricos I | consta do curso só como `ATIVO` | |

## 3. Pré-requisito exigido só pelo site

O site bloqueia o componente por uma exigência que o relatório não registra.
É o grupo de maior risco para o discente: bloquear indevidamente faz perder
matrícula a que ele tinha direito. Como o campo do relatório mistura cursos, a
ausência ali não prova que a exigência seja indevida.

| curso | componente | exigência só do site | confere no PPC? |
| --- | --- | --- | --- |
| EC | `AL0408` Projeto Integrado | `AL0171` Arquitetura | |
| EM | `AL0074` Mecanismos | `AL0010` Cálculo II | |
| EM | `AL0098` Transferência de Calor e Massa | `AL0020` Cálculo III | |
| EM | `AL0471` Refrigeração e Ar condicionado | `AL0466` Termodinâmica Aplicada | |
| EM | `AL0099` Sistemas Hidráulicos e Pneumáticos | `AL0078` Mecânica dos Fluidos | |
| ET | `AL0309` Redes de Comunicação | `AL0341` Sistemas Operacionais | |
| ET | `AL0059` Eletrônica Aplicada e Instrumentação | `AL0421` Circuitos Eletrônicos II | |
| ET | `AL0318` Sistemas de Comunicação III | `AL0310` Sistemas de Comunicação I | |

## 4. Exigência do relatório que o site não declara

Passou pelas duas restrições descritas no cabeçalho deste documento, isto é,
o componente exigido pertence à estrutura vigente do curso e é cursado antes.
Marcados como **crítico** os casos em que o site não declara pré-requisito
nenhum para o componente, que são os candidatos mais prováveis a lacuna real.

### Engenharia de Software

- [ ] **crítico** `AL0125` Engenharia Econômica (período 7)
    - relatório exige: `AL0022` Probabilidade e Estatística (período 4)
    - site declara: _nenhum pré-requisito_

### Ciência da Computação

- [ ] **crítico** `AL0023` Arquitetura e Organização de Computadores I (período 2)
    - relatório exige: `AL0013` Circuitos Digitais (período 1)
    - site declara: _nenhum pré-requisito_
- [ ] **crítico** `AL0009` Álgebra Linear (período 3)
    - relatório exige: `AL0002` Geometria Analítica (período 2)
    - site declara: _nenhum pré-requisito_
- [ ] **crítico** `AL0069` Inteligência Artificial (período 5)
    - relatório exige: `AL0009` Álgebra Linear (período 3)
    - relatório exige: `AL0022` Probabilidade e Estatística (período 4)
    - site declara: _nenhum pré-requisito_

### Engenharia Civil

- [ ] **crítico** `AL0006` Eletrotécnica (período 5)
    - relatório exige: `AL0003` Física I (período 2)
    - relatório exige: `AL0011` Física II (período 3)
    - site declara: _nenhum pré-requisito_
- [ ] `AL0011` Física II (período 3)
    - relatório exige: `AL0363` Cálculo I (período 1)
    - site declara: `AL0003`
- [ ] `AL0015` Mecânica Geral (período 3)
    - relatório exige: `AL0002` Geometria Analítica (período 1)
    - site declara: `AL0003`
- [ ] `AL0019` Equações Diferenciais I (período 3)
    - relatório exige: `AL0009` Álgebra Linear (período 2)
    - site declara: `AL0010`
- [ ] `AL0022` Probabilidade e Estatística (período 3)
    - relatório exige: `AL0363` Cálculo I (período 1)
    - site declara: `AL0010`
- [ ] `AL0081` Instalações Elétricas Prediais (período 6)
    - relatório exige: `AL0007` Desenho Técnico (período 1)
    - relatório exige: `AL0171` Arquitetura (período 5)
    - site declara: `AL0006`
- [ ] `AL0163` Instalações Hidráulicas Prediais (período 7)
    - relatório exige: `AL0171` Arquitetura (período 5)
    - site declara: `AL0109`, `AL0170`

### Engenharia Elétrica

- [ ] `AL0011` Física II (período 2)
    - relatório exige: `AL0003` Física I (período 1)
    - site declara: `AL0363`
- [ ] `AL0019` Equações Diferenciais I (período 3)
    - relatório exige: `AL0009` Álgebra Linear (período 2)
    - site declara: `AL0010`
- [ ] `AL0021` Física III (período 3)
    - relatório exige: `AL0011` Física II (período 2)
    - site declara: `AL0003`, `AL0010`
- [ ] `AL0022` Probabilidade e Estatística (período 3)
    - relatório exige: `AL0010` Cálculo II (período 2)
    - site declara: `AL0363`
- [ ] `AL0037` Cálculo Numérico (período 4)
    - relatório exige: `AL0005` Algoritmos e Programação (período 1)
    - site declara: `AL0009`, `AL0010`
- [ ] `AL0038` Fenômenos de Transferência (período 4)
    - relatório exige: `AL0010` Cálculo II (período 2)
    - site declara: `AL0011`
- [ ] `AL0415` Laboratório de Circuitos Elétricos I (período 4)
    - relatório exige: `AL0412` Introdução a Circuitos e Medidas Elétricas (período 2)
    - site declara: `AL0413`
- [ ] `AL0041` Circuitos Magnéticos e Transformadores (período 5)
    - relatório exige: `AL0021` Física III (período 3)
    - site declara: `AL0429`, `AL0413`
- [ ] `AL0419` Circuitos Eletrônicos I (período 5)
    - relatório exige: `AL0413` Circuitos Elétricos I (período 3)
    - site declara: `AL0414`
- [ ] `AL0421` Circuitos Eletrônicos II (período 6)
    - relatório exige: `AL0418` Laboratório de Circuitos Elétricos II (período 5)
    - site declara: `AL0419`
- [ ] `AL0056` Sistemas Hidráulicos e Térmicos (período 7)
    - relatório exige: `AL0011` Física II (período 2)
    - site declara: `AL0038`

### Engenharia Mecânica

- [ ] **crítico** `AL0006` Eletrotécnica (período 2)
    - relatório exige: `AL0003` Física I (período 1)
    - site declara: _nenhum pré-requisito_
- [ ] **crítico** `AL0009` Álgebra Linear (período 2)
    - relatório exige: `AL0002` Geometria Analítica (período 1)
    - site declara: _nenhum pré-requisito_
- [ ] **crítico** `AL0390` Fundamentos da Gestão Ambiental (período 9)
    - relatório exige: `AL0394` Administração (período 8)
    - site declara: _nenhum pré-requisito_
- [ ] `AL0011` Física II (período 2)
    - relatório exige: `AL0003` Física I (período 1)
    - site declara: `AL0363`
- [ ] `AL0021` Física III (período 3)
    - relatório exige: `AL0003` Física I (período 1)
    - relatório exige: `AL0011` Física II (período 2)
    - site declara: `AL0010`
- [ ] `AL0022` Probabilidade e Estatística (período 4)
    - relatório exige: `AL0363` Cálculo I (período 1)
    - site declara: `AL0010`
- [ ] `AL0037` Cálculo Numérico (período 4)
    - relatório exige: `AL0009` Álgebra Linear (período 2)
    - site declara: `AL0010`, `AL0005`
- [ ] `AL0098` Transferência de Calor e Massa (período 5)
    - relatório exige: `AL0075` Termodinâmica I (período 3)
    - site declara: `AL0078`, `AL0020`

### Engenharia Agrícola

- [ ] **crítico** `AL0022` Probabilidade e Estatística (período 3)
    - relatório exige: `AL0010` Cálculo II (período 2)
    - relatório exige: `AL0363` Cálculo I (período 1)
    - site declara: _nenhum pré-requisito_
- [ ] **crítico** `AL0390` Fundamentos da Gestão Ambiental (período 9)
    - relatório exige: `AL0394` Administração (período 6)
    - site declara: _nenhum pré-requisito_
- [ ] `AL0011` Física II (período 2)
    - relatório exige: `AL0363` Cálculo I (período 1)
    - site declara: `AL0003`
- [ ] `AL0006` Eletrotécnica (período 3)
    - relatório exige: `AL0003` Física I (período 1)
    - site declara: `AL0011`
- [ ] `AL0038` Fenômenos de Transferência (período 3)
    - relatório exige: `AL0010` Cálculo II (período 2)
    - site declara: `AL0011`
- [ ] `AL0232` Resistência dos Materiais (período 4)
    - relatório exige: `AL0015` Mecânica Geral (período 2)
    - site declara: `AL0377`
- [ ] `AL0081` Instalações Elétricas Prediais (período 6)
    - relatório exige: `AL0006` Eletrotécnica (período 3)
    - relatório exige: `AL0007` Desenho Técnico (período 1)
    - site declara: `AL0221`

### Engenharia de Telecomunicações

- [ ] **crítico** `AL0009` Álgebra Linear (período 2)
    - relatório exige: `AL0002` Geometria Analítica (período 1)
    - site declara: _nenhum pré-requisito_
- [ ] **crítico** `AL0013` Circuitos Digitais (período 2)
    - relatório exige: `AL0005` Algoritmos e Programação (período 1)
    - site declara: _nenhum pré-requisito_
- [ ] **crítico** `AL0022` Probabilidade e Estatística (período 2)
    - relatório exige: `AL0363` Cálculo I (período 1)
    - site declara: _nenhum pré-requisito_
- [ ] **crítico** `AL0412` Introdução a Circuitos e Medidas Elétricas (período 2)
    - relatório exige: `AL0003` Física I (período 1)
    - site declara: _nenhum pré-requisito_
- [ ] **crítico** `AL0142` Legislação, Ética e Exercício Profissional de Engenharia (período 9)
    - relatório exige: `AL0004` Introdução à Ciência e Tecnologia (período 1)
    - site declara: _nenhum pré-requisito_
- [ ] `AL0011` Física II (período 2)
    - relatório exige: `AL0363` Cálculo I (período 1)
    - site declara: `AL0003`
- [ ] `AL0019` Equações Diferenciais I (período 3)
    - relatório exige: `AL0009` Álgebra Linear (período 2)
    - site declara: `AL0010`
- [ ] `AL0021` Física III (período 3)
    - relatório exige: `AL0003` Física I (período 1)
    - relatório exige: `AL0011` Física II (período 2)
    - site declara: `AL0010`
- [ ] `AL0413` Circuitos Elétricos I (período 3)
    - relatório exige: `AL0412` Introdução a Circuitos e Medidas Elétricas (período 2)
    - site declara: `AL0010`
- [ ] `AL0037` Cálculo Numérico (período 4)
    - relatório exige: `AL0009` Álgebra Linear (período 2)
    - relatório exige: `AL0010` Cálculo II (período 2)
    - site declara: `AL0005`
- [ ] `AL0310` Sistemas de Comunicação I (período 5)
    - relatório exige: `AL0036` Equações Diferenciais II (período 4)
    - site declara: `AL0272`
- [ ] `AL0419` Circuitos Eletrônicos I (período 5)
    - relatório exige: `AL0414` Circuitos Elétricos II (período 4)
    - site declara: `AL0413`
- [ ] `AL0309` Redes de Comunicação (período 6)
    - relatório exige: `AL0005` Algoritmos e Programação (período 1)
    - site declara: `AL0341`
- [ ] `AL0322` Comunicações Ópticas (período 6)
    - relatório exige: `AL0271` Física Aplicada (período 4)
    - relatório exige: `AL0307` Ondas e Linhas (período 5)
    - site declara: `AL2165`
- [ ] `AL0059` Eletrônica Aplicada e Instrumentação (período 7)
    - relatório exige: `AL0414` Circuitos Elétricos II (período 4)
    - site declara: `AL0421`
- [ ] `AL0318` Sistemas de Comunicação III (período 7)
    - relatório exige: `AL0313` Sistemas de Comunicação II (período 6)
    - site declara: `AL0310`
- [ ] `AL0105` Microcontroladores (período 8)
    - relatório exige: `AL0023` Arquitetura e Organização de Computadores I (período 3)
    - site declara: `AL0419`

## Resumo

| seção | itens |
| --- | --- |
| 1. Período ideal divergente | 3 |
| 2. Complementar fora da estrutura vigente | 11 |
| 3. Pré-requisito exigido só pelo site | 8 |
| 4. Exigência do relatório não declarada no site | 54, dos quais 15 críticos |
