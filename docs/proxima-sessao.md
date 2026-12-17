# Retomada — onde paramos

Sessão encerrada em 16/12/2026. Fase 0 concluída, Fase 1 com a fundação pronta.
Faltam duas decisões, registradas no fim deste arquivo.

## Estado

**`npm test` está vermelho de propósito:** 74 passam, 6 falham, 8 marcados como
pendência. As 6 falhas são os 83 CCCGs ainda ausentes dos catálogos — é a decisão
nº 1 abaixo. Ele fica verde quando ela for aplicada. Os 8 `todo` são as pendências
de triagem manual e devem continuar marcadas até a conferência nos PPCs.

### Commits desta sessão

Repositório do projeto:

| commit | o que |
| --- | --- |
| `fc6debc` | bloqueia dados pessoais de discentes no `.gitignore` |
| `8f88a20` | ES deixa de afirmar "PPC 2020", que nenhuma fonte sustentava |
| `cf9339f` | referência curricular versionada, teste de consistência e correção do código de Comunicações Móveis |

Monografia, em `~/Documentos/UNIPAMPA/2026.1/TCC/tcc1-overleaf`:

| commit | o que |
| --- | --- |
| `ffee4eb` | baseline: versão defendida em 02/12/2026 |
| `2db85df` | Fase 0: contradições, repetições e leitura do SUS |
| `859bf02` | corrige a análise do straight-lining e passa a três recortes |

**Ainda não subiu para o Overleaf.** Ao subir, é preciso apagar manualmente lá os
seis arquivos removidos aqui: `src/1.Introduction.tex`, `src/2.Normas.tex`,
`imgs/grade-ee.png`, `imgs/tela-grade-ee.png`, `imgs/horarios-es-2026-11-22.png`
e `imgs/OSLCPoint-to-point.png`.

### Pendência de ambiente

O TeX Live desta máquina não compila o projeto: faltam `titlesec`, `booktabs`,
`tikz`, `xcolor`, `float`, `multirow`, `placeins`, `cite` e `algorithmic`, além da
classe `sbc-template.cls`, que não vem no apt e precisa estar na raiz do projeto.
Para habilitar a verificação por compilação:

```
sudo apt install texlive-latex-extra texlive-pictures texlive-science texlive-fonts-extra
```

## Decisões pendentes

### 1. Os 83 CCCGs ausentes dos catálogos

Os nomes vêm do relatório do GURI em caixa alta e **com acentuação faltando na
origem**. Situação dos 83:

| situação | quantos |
| --- | --- |
| Nome idêntico já curado em outro curso do site | 22 |
| Nome que claramente perdeu acento na fonte | 28 |
| Nome que já vem aceitável | 33 |

Os 22 são reaproveitados sem pedir nada, porque a acentuação sai dos próprios
dados do site. Os 28 são do tipo `Laboratorio de Inteligencia Artificial Aplicada`
e `Engenharia de Sistemas de Detecçao de Intrusoes`. São palavras de grafia única
em português, mas corrigi-las é escrever conteúdo que a fonte não tem.

Opções:

- **A.** Corrigir com dicionário de grafia inequívoca e mostrar a lista antes de
  aplicar _(recomendada)_
- **B.** Importar como vem e deixar marcado em `docs/` para revisar depois
- **C.** Mostrar os 28 e receber a grafia correta de cada um
- **D.** Acrescentar só os 55 que estão bons e deixar os 28 de fora por ora

### 2. As cinco entradas suspeitas no catálogo de Ciência da Computação

`AL0326 Resolução de Problemas I`, `AL0346 Resolução de Problemas V`,
`AL0347 Resolução de Problemas VI`, `AL0323 Algoritmos e Programação` e
`JLEAD013 Prática em Linguagem III (EaD)` são códigos exclusivos de Engenharia de
Software que aparecem no catálogo de CC. Tem cara de cópia entre arquivos.

Opções:

- **A.** Deixar na triagem, conferindo no PPC junto com o resto _(recomendada)_
- **B.** Investigar agora, comparando `cc.js` com `es.js` para confirmar se foi cópia
- **C.** Remover já, por serem claramente engano

## Depois das duas decisões

Fase 1 encerra com os 83 CCCGs aplicados e o `npm test` verde. Em seguida, pela
ordem combinada: Fase 2 (método — pergunta de pesquisa, Wieringa ou Peffers,
objetivos específicos, medida de eficácia), Fase 3 (código — validação dos
horários, estado vazio da busca, migração do progresso local no login, exclusão de
dados e de conta, `sobre.html`, validação do perfil, unificação das sete páginas de
curso, reescrita do `horarios.js`), Fase 4 (apêndice com US-01 a US-25, diagrama de
componentes, Figura 1, capturas de tela, RNFs verificáveis, trabalhos relacionados)
e Fase 5 (cognitive walkthrough dos cenários C1 a C14).

Duas entradas obrigatórias da Fase 2, criadas pela Fase 0: a monografia agora
declara que a verificação de straight-lining foi incorporada depois da primeira
coleta e que passa a integrar o protocolo da *release* 2, e promete que a segunda
avaliação aplica essa verificação antes de a coleta encerrar. As duas frases
precisam continuar coerentes com a narrativa DSR que for escolhida.

Continua em aberto, de antes: testar a orientação do PDF de horários no site
publicado, já que o `SCHEDULE_PRINT_CSS` declara `@page{size:A4 landscape}` mas a
banca relatou saída em retrato.
