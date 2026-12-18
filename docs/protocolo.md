# Protocolo de avaliação da release 1

Sistema de Acompanhamento de Grade Curricular e Planejamento Acadêmico

Projeto Grades Curriculares, UNIPAMPA, Campus Alegrete.

Avaliação da release 1. Texto reunido em 17 de novembro de 2026.

Autor: Samuel Fossari.

O ERS desta versão está em `docs/ers.md`. O endereço da avaliação é `https://grade-curricular-unipampa.vercel.app`.

## Enquadramento

Este protocolo é a avaliação da release 1. No artigo, essa avaliação é a etapa 5 de Peffers et al. (2007), dentro do ciclo de Design Science descrito por Wieringa (2014).

A pessoa abre o site no próprio navegador, em `https://grade-curricular-unipampa.vercel.app`. Ela segue os cenários do formulário e responde ali mesmo, sozinha.

Em cada cenário, o formulário diz a ação. A pessoa faz essa ação no site. Em seguida marca a SEQ, de 1 a 7: 1 é muito difícil e 7 é muito fácil. No fim de todos os cenários, responde as dez frases do SUS, de Brooke (2013), de 1 (discordo totalmente) a 5 (concordo totalmente). O artigo justifica essa escala para uma amostra pequena. Sauro e Lewis (2016) estão nas referências do artigo como base para quantificar a experiência. O SUS descreve a satisfação. Ele não é nota de corte, como o RNF-02 já diz.

Depois do SUS, a pessoa escreve o que ajudou e o que confundiu. O que o site disse que faltava, no cenário C3, também entra na leitura. Em seguida ela marca a prioridade de RS-01 a RS-06.

## Versão do site

Todas as respostas usam o endereço publicado no README: `https://grade-curricular-unipampa.vercel.app`. A pessoa abre esse endereço no navegador que já tem e segue os cenários com o site carregado por ali.

Esta avaliação não inclui uma sessão sem rede. O cache do produto continua o do RNF-01.

## Participantes

Pode responder quem é discente de graduação matriculado em Engenharia de Software, Ciência da Computação, Engenharia Civil, Engenharia Elétrica, Engenharia Mecânica, Engenharia Agrícola ou Engenharia de Telecomunicações, no Campus Alegrete, e quem aceita o consentimento do formulário. O autor do sistema não responde.

O formulário pede o curso e o período, do 1º ao 10º ou mais. Pede também a situação da pessoa, nas mesmas nove situações da seção 3 do ERS. No formulário, cada uma está em frase do dia a dia: usar sem conta; entrar com conta; estar no começo e ver o que já pode cursar; escolher disciplina complementar, ver as horas cumpridas ou montar os horários; estar no fim, com TCC ou estágio bloqueado por falta de carga horária; lançar horas de ACG ou extensão; incluir uma disciplina que o curso não lista; guardar os dados da conta para outro aparelho; precisar de teclado, contraste ou letra maior. A pessoa marca todas as que a descrevem.

O convite não separa nove grupos. A resposta é que mostra quais papéis apareceram. Não há cota por curso nem por papel. No relato, cada curso e cada papel sem resposta fica escrito como limite desta avaliação.

## Convite

O formulário vai para grupos da faculdade e para pessoas que o autor conhece. O autor não responde. Não há número mínimo. Não há cota por curso nem por papel.

O formulário pergunta: «Você conhece pessoalmente o autor deste sistema?» A resposta é sim ou não. No relato, entra quantas pessoas disseram sim. Curso ou papel sem resposta continua escrito como limite desta avaliação.

Conhecido não é critério de exclusão. É um dado.

## Viés

O autor do sistema escreve os cenários e as perguntas abertas, e é quem lê as respostas. Ele se propõe a não impor uma leitura aos resultados. Essa proposta é uma promessa dele. A possibilidade de viés permanece.

O formulário também chega a pessoas que o conhecem. Quem o conhece pode, sem intenção, responder de modo mais favorável. Essa possibilidade fica declarada. A pergunta «Você conhece pessoalmente o autor deste sistema?» registra quantos disseram sim. Conhecido não é motivo de exclusão.

As dez frases do SUS ficam as da escala publicada, citando Brooke (2013), sem reescrita. A interpretação dos comentários e a sugestão do que mudar continuam sendo do autor. O SUS não vira nota de corte.

## Consentimento

O formulário abre com este texto. A primeira pergunta é obrigatória: «Li a descrição do estudo e autorizo minha participação.» As opções são «Sim, autorizo» e «Não autorizo». «Não autorizo» encerra o formulário.

A descrição diz: este formulário avalia a release 1 do site de acompanhamento de grade curricular dos sete cursos do Campus Alegrete. O projeto é acadêmico e independente. O site não é oficial da UNIPAMPA. A participação é voluntária. Este formulário é anônimo. Ele não pede nome nem e-mail. Fechar o formulário antes de enviar encerra a participação.

O formulário pede o curso, o período, os papéis da seção 3 do ERS, se a pessoa conhece pessoalmente o autor, as respostas dos cenários, a SEQ de cada cenário, as dez frases do SUS, o que ajudou, o que confundiu, o que o site disse que faltava na disciplina bloqueada no cenário C3, e a prioridade de RS-01 a RS-06. Cada pergunta traz, sob o enunciado, o que se pede e por que aquela resposta entra na avaliação. Quem responde não precisa do protocolo.

O formulário é anônimo. O nome não entra, e o e-mail também não. A coleta de e-mail do Google Forms fica desligada. Na planilha exportada, a primeira resposta vira P01, a segunda P02, e assim por diante. As respostas ficam no formulário do autor até essa exportação.

## Cenários

Não há tempo de referência. Depois de cada cenário, a pessoa marca a SEQ, de 1 a 7. No formulário, o texto do C3 e a nota de 1 a 7 desse cenário ficam em duas perguntas: o Google Forms não reúne parágrafo e escala na mesma. A busca pede «calculo» porque os sete cursos têm disciplina com esse nome, e a busca ignora acento, como a US-04 já diz.

Todo mundo responde estes:

| Cenário | O que a pessoa faz | Story |
|---|---|---|
| C1 | Abre o site, passa pela apresentação inicial e entra sem conta até ver uma grade | US-25, US-01 |
| C2 | Marca duas disciplinas do 1º semestre como concluídas e uma do 2º como em andamento | US-02 |
| C3 | Acha uma disciplina bloqueada e escreve o que o site diz que falta | US-02, US-22 |
| C4 | Busca «calculo», abre uma disciplina da lista e olha o detalhe | US-04, US-03 |
| C5 | Abre «Disponíveis agora» | US-06 |
| C6 | Em Horários, anota um horário fictício numa disciplina em andamento | US-12 |
| C7 | Exporta a grade em CSV ou abre a impressão | US-14 |
| C8 | Acha o backup em JSON ou o glossário de CCCG e CCOG | US-17, US-21 |

Quem marcou o papel correspondente responde também:

| Cenário | O que a pessoa faz | Story |
|---|---|---|
| C9 | Entra com conta, ou cria uma, e grava ou recupera os dados na nuvem | US-20, US-05, US-11 |
| C10 | Escolhe um CCCG dentro da cota e olha a integralização | US-09, US-10 |
| C11 | Abre o TCC ou o estágio bloqueado e lê o que falta de carga horária | US-22 |
| C12 | Informa horas de um bucket manual | US-23 |
| C13 | Cadastra um componente fora do catálogo, só para planejamento | US-24 |
| C14 | Muda o contraste ou o tamanho da fonte | US-15 |

C9 a C14 podem ficar em branco. Branco não é erro: o relato diz que aquele papel não teve essa resposta.

O teclado do diálogo fica fora do formulário, porque ninguém observa a sessão (US-16). O apagar do progresso fica fora do formulário, porque não volta atrás (US-18).

RS-01 a RS-06 não são cenários. Cada um aparece só na pergunta de prioridade, no fim do formulário, com a descrição da seção 6 do ERS. O agente de IA é o RS-06 nessa pergunta.

## Instrumentos

Depois de cada cenário, a pessoa marca a SEQ, de 1 a 7: 1 é muito difícil e 7 é muito fácil. No fim dos cenários, responde as dez frases do SUS, de Brooke (2013), de 1 (discordo totalmente) a 5 (concordo totalmente). As frases ficam na redação publicada, sem reescrita:

1. I think that I would like to use this system frequently.
2. I found the system unnecessarily complex.
3. I thought the system was easy to use.
4. I think that I would need the support of a technical person to be able to use this system.
5. I found the various functions in this system were well integrated.
6. I thought there was too much inconsistency in this system.
7. I would imagine that most people would learn to use this system very quickly.
8. I found the system very cumbersome to use.
9. I felt very confident using the system.
10. I needed to learn a lot of things before I could get going with this system.

Para cada resposta, as frases 1, 3, 5, 7 e 9 contribuem com a marca menos 1. As frases 2, 4, 6, 8 e 10 contribuem com 5 menos a marca. A soma dessas dez contribuições, multiplicada por 2,5, é a nota daquela pessoa, de 0 a 100. O relato traz essa nota. Ela descreve a satisfação. Não é nota de corte.

Em seguida a pessoa escreve o que ajudou, o que confundiu e, no cenário C3, o que o site disse que faltava. Por último, marca a prioridade de RS-01 a RS-06.

A SEQ descreve a facilidade daquele cenário. O SUS descreve a satisfação. Os textos seguem a leitura dos campos abertos. A prioridade dos complementos segue a contagem das quatro marcas.

## Leitura dos campos abertos

A leitura é do autor, com a planilha já exportada, depois que o formulário fecha.

Entram três campos. No primeiro, a pessoa escreveu o que ajudou. No segundo, o que confundiu. No terceiro, no cenário C3, o que o site disse que faltava na disciplina bloqueada. O autor trata esse texto como o relato dela.

O formulário pede curso, período, os papéis e as respostas dos cenários. O formulário é anônimo: nome e e-mail ficam de fora. Na planilha, a primeira resposta vira P01, a segunda P02, e assim por diante. Esse código segue com a frase.

Em cada resposta, o autor faz isto:

1. Lê os três campos dessa pessoa, do começo ao fim.
2. Marca cada trecho em que ela aponta uma dificuldade ou algo que ajudou. Um campo com duas dificuldades vira dois trechos.
3. Copia o trecho como foi escrito, sem corrigir e sem resumir, e anota o código ao lado. Por exemplo: P04, «não achei onde exportar».
4. Compara o trecho com os grupos já abertos. Ele entra num grupo quando os dois falam da mesma parte do site, como a busca, a grade ou os horários, ou do mesmo obstáculo, como não achar um botão ou não entender uma sigla.
5. Quando o trecho não cabe com clareza em nenhum grupo, o autor abre outro. O nome desse grupo repete palavras do próprio trecho. O primeiro trecho de um assunto é o que dá nome ao grupo.

No fim, cada grupo tem nome, trechos, códigos e uma contagem. A contagem é o número de códigos diferentes. Se P04 escreveu duas vezes sobre a busca, P04 conta uma vez nesse grupo.

Quem lê é o autor. Decidir que dois trechos falam do mesmo assunto é julgamento dele, com o viés já declarado. O resultado desta leitura é essa lista. A prioridade de RS-01 a RS-06 fica na seção seguinte.

## Prioridade dos complementos

No fim do formulário, depois dos campos abertos, a pessoa vê os seis complementos da seção 6 do ERS, cada um descrito em frase do dia a dia. Para cada um, marca Precisa ter, Deveria ter, Poderia ter ou Não precisa ter por enquanto. Na contagem, essas quatro opções valem Must, Should, Could e Won't.

No relato, cada complemento tem a contagem das quatro marcas. A categoria com mais marcas é a prioridade registrada para a versão seguinte. Se duas categorias empatam no maior número, o relato escreve o empate. Complemento sem marca fica escrito como limite desta avaliação.

Quem conhece o autor entra na mesma contagem. A pergunta «Você conhece pessoalmente o autor deste sistema?» continua no relato de viés. A hipótese do autor de que RS-01 seria Should continua sem efeito nesta versão.

## Referências

- BROOKE, John. SUS: a retrospective. *Journal of Usability Studies*, v. 8, n. 2, p. 29–40, 2013. As dez frases e a conta da nota vêm dessa escala publicada.
- PEFFERS, Ken et al., 2007. Citado no artigo como a etapa 5 desta avaliação.
- WIERINGA, Roel, 2014. Citado no artigo como o ciclo em que essa etapa se insere.
- SAURO, Jeff; LEWIS, James R. *Quantifying the User Experience*. 2. ed., 2016. Citado no artigo como base para quantificar a experiência.
- ERS desta versão. `docs/ers.md`. Papéis, stories, RNF-01, RNF-02 e RS-01 a RS-06 usados aqui.
