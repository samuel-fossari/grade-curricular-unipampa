# Especificação de Requisitos de Software

Sistema de Acompanhamento de Grade Curricular e Planejamento Acadêmico

Projeto Grades Curriculares, UNIPAMPA, Campus Alegrete.

Versão de trabalho, posterior à entrega de MPA, sem número de release. Consolidada em 17 de novembro de 2026.

Norma de estrutura: ISO/IEC/IEEE 29148:2018, cláusula 9.6. Os títulos das seções seguem o índice público dessa norma.

Autor: Samuel Fossari.

## Histórico de revisão

O PDF da entrega de MPA não traz data, número de versão nem autor na capa. A data da primeira linha é a do arquivo na pasta `Entregas definitivas`, não uma data impressa no documento. O nome do autor é o que o próprio sistema publica no rodapé: Samuel Fossari.

| Quando | Documento | O que é |
|---|---|---|
| 8 de junho de 2026 (data do arquivo) | PDF em `METODOLOGIA DA PESQUISA ACADEMICA/Entregas definitivas` | ERS da entrega de MPA. Sem número de versão. Organizado pela IEEE 830-1998. Trazia RF-01 a RF-19, RNF-01 a RNF-08, RS-01 a RS-05 e US-01 a US-19. |
| 17 de novembro de 2026 | `docs/ers.md` | Versão de trabalho, sem número de release. Organizada pela ISO/IEC/IEEE 29148:2018, cláusula 9.6. É o texto consolidado nesta revisão: papéis sem nome, requisitos alinhados ao código, MoSCoW só onde já havia decisão e suplementares sem categoria. |

## Definições

Termos que este documento usa. As siglas de currículo vêm do glossário do FAQ. MoSCoW, CSV, PDF e PNG vêm do ERS da entrega de MPA. GURI vem do Guia do Calouro da UNIPAMPA.

- **PPC.** Projeto Pedagógico de Curso: documento oficial que define matriz, integralização, ementas e normas do curso.
- **CCOG.** Componente Curricular Obrigatório de Graduação: disciplinas fixas da matriz. O FAQ registra que as engenharias costumam usar CCG e que Engenharia de Software e Ciência da Computação usam CCOG. Este documento usa CCOG.
- **CCCG.** Componente Curricular Complementar de Graduação: eletivas escolhidas nos slots da grade, dentro da cota de horas do semestre.
- **Cota.** Horas de CCCG daquele semestre. No FAQ, o cartão CCCG por semestre é uma organização de planejamento, com cota de horas por coluna.
- **Integralização.** Conjunto de requisitos que a pessoa precisa cumprir para concluir o curso. No PPC, isso está na tabela do plano de integralização. Neste sistema, o que se mostra é a soma das horas por categoria.
- **ACG.** Atividade Complementar de Graduação: atividades extras, com horas mínimas definidas no PPC. Na US-23, entra como bucket manual.
- **Extensão.** Palavra da US-23 para horas lançadas à mão, ao lado de ACG. O FAQ separa a atividade curricular de extensão em ACEV, vinculada a componentes da matriz, e ACEE, fora da grade.
- **Bucket.** Categoria de carga horária do plano de integralização, nome que o FAQ e `js/grade/ch.js` usam. O bucket manual é o que tem campo numérico, de 0 até a carga exigida.
- **Disciplina avulsa.** Disciplina incluída na agenda semanal sem alterar o progresso da grade.
- **MoSCoW.** Priorização em Must (deve ter), Should (deveria ter), Could (poderia ter) e Won't (não terá por enquanto). Esta versão usa Must e Should. RS-01 a RS-06 continuam sem categoria.
- **CSV, PDF e PNG.** Formatos de planilha, documento e imagem, respectivamente.
- **JSON.** Formato do arquivo de backup do RF-16. O ERS de MPA já nomeava a exportação e a importação em JSON, sem expandir a sigla.
- **GURI.** Sistema de Gestão Unificada de Recursos Institucionais. O Guia do Calouro da UNIPAMPA descreve esse sistema como o usado na informatização dos processos administrativos e acadêmicos da universidade. Este site não o substitui, como diz o RNF-08.

## Referências

- **ISO/IEC/IEEE 29148:2018.** *Systems and software engineering — Life cycle processes — Requirements engineering.* Organiza este documento pela cláusula 9.6. Os títulos das cláusulas usados aqui são os do índice público dessa norma.
- **IEEE 830-1998.** Norma que organizou o ERS da entrega de MPA.
- **COHN, Mike.** *User Stories Applied: For Agile Software Development.* Addison-Wesley, 2004. As stories desta versão seguem essa forma. A referência é o livro, sem número de capítulo.
- **ERS da entrega de MPA.** *Documento de Especificação de Requisitos de Software. Sistema de Acompanhamento de Grade Curricular e Planejamento Acadêmico.* Projeto Grades Curriculares, UNIPAMPA, Campus Alegrete. PDF em `Entregas definitivas`, com data de arquivo em 8 de junho de 2026. O arquivo não traz número de versão na capa.

Os PPCs públicos do Campus Alegrete, no ano que o código desta versão declara:

| Curso | Ano no código |
|---|---|
| Engenharia de Software | PPC 2020 (`js/cursos/es.js`) |
| Ciência da Computação | PPC 2023 |
| Engenharia Elétrica | PPC 2023 |
| Engenharia Mecânica | PPC 2023 |
| Engenharia Agrícola | PPC 2023. O comentário em `js/cursos/ea.js` aponta `cursos.unipampa.edu.br/engenhariaagricola` |
| Engenharia Civil | O código diz «PPC vigente» (`js/cursos/ec.js`) |
| Engenharia de Telecomunicações | O código diz «PPC vigente» (`js/cursos/et.js`) |

O FAQ, ao apresentar a lista de siglas, dá como exemplo Engenharia de Software, 2025. A grade de Engenharia de Software nesta versão está marcada como PPC 2020. A referência registra os dois.

## Visão geral deste documento

O texto se organiza assim:

- Identificação, histórico de revisão, definições e referências.
- Propósito e escopo do que esta versão faz e do que fica fora.
- Perspectiva do produto, papéis, premissas e dependências.
- Requisitos funcionais, de RF-01 a RF-21, e requisitos não funcionais, de RNF-01 a RNF-08. O card de cada requisito não funcional é o próprio texto.
- O que ficou para depois, de RS-01 a RS-06, sem MoSCoW.
- Interfaces externas e conformidade com normas de produto.
- Stories, de US-01 a US-25, como informação de apoio, na forma citada de Cohn (2004), e a matriz de rastreio.
- Declaração de uso de IA.

## 1. Propósito

Este documento especifica o que o sistema faz e as qualidades que deve ter, para orientar o desenvolvimento, os testes, a validação e a manutenção. Quem o lê é o autor do TCC, na construção e na manutenção, e o orientador, na avaliação do trabalho.

## 2. Escopo

**Esta versão faz:** A pessoa abre a grade de um dos sete cursos. Marca cada disciplina como não iniciada, em andamento ou concluída, e o estado fica gravado. O site calcula se a disciplina está disponível ou bloqueada pelos pré-requisitos e, quando o componente tem mínimo, pela carga horária. No detalhe aparecem código, categoria, carga horária, ementa, objetivo e pré-requisitos. A busca aceita nome ou código e ignora acentos. Há filtro por status. A lista «Disponíveis agora» mostra o que já pode ser cursado com o progresso atual.

A pessoa escolhe CCCG dentro da cota de carga horária do semestre, sem repetir código, e pode cadastrar um componente fora do catálogo. A integralização aparece por categoria do PPC. Nos grupos de horas lançadas à mão, ela informa as horas, de zero até a carga exigida daquele grupo.

Na agenda semanal entram as disciplinas em andamento, com horário, sala, professor e e-mail. Uma disciplina avulsa entra na agenda sem alterar o progresso da grade. A grade sai em CSV ou pela impressão do navegador. A agenda sai em PDF e em PNG.

Sem conta, o progresso fica naquele navegador e o menu mostra os sete cursos. Com conta, o curso é obrigatório no primeiro acesso, o menu mostra só esse curso, e a pessoa grava e recupera os dados na nuvem à mão. Há backup em JSON. Apagar o progresso de um curso ou de todos pede confirmação, e tema e fonte permanecem.

Tema e fonte valem em todo o sistema. Qualquer uso tem claro, escuro e contraste. Com conta há também ocean, sepia, nord, kitty, cyberpunk e miku. Sem conta, o tema efetivo é o claro. A fonte é 14, 16 ou 18 px, e o padrão é 16. No diálogo da disciplina, abrir e fechar funciona pelo teclado, com o foco visível e preso no diálogo. Há FAQ com busca e glossário, e a página Sobre. Na primeira visita, a introdução aparece na tela inicial e o tour nas outras páginas. Os dois não se repetem depois de concluídos ou dispensados, salvo se o endereço pedir `replay-tour` igual a `intro`, `nav` ou `all`. No celular, em tela de até 768 px, a grade e o menu seguem utilizáveis e as ações do cartão funcionam por toque.

**Esta versão não faz:** agenda de provas e trabalhos, lembretes, sincronização automática, importação de oferta oficial, redesenho do tema escuro a partir de feedback e agente de IA para dúvidas acadêmicas. Esses seis ficam sem MoSCoW até a avaliação com usuários. Também não restringe o login a e-mail institucional.

## Perspectiva do produto

O produto desta versão é um site estático. A pessoa o abre no navegador do computador ou do celular. O endereço publicado no README é `https://grade-curricular-unipampa.vercel.app`. O produto roda no navegador que a pessoa já usa.

Sem conta, o progresso fica naquele navegador. Com conta, a pessoa grava e recupera os dados na nuvem, à mão. O README e o `docs/backend.md` nomeiam o Supabase como esse serviço. O login com Google passa pelo Supabase e volta ao site. Os requisitos chamam isso de conta e de nuvem.

Os dados de grade estão nos arquivos do próprio site, copiados dos PPCs públicos. Na hora do uso, a pessoa vê essa cópia. Sobre e FAQ dizem que o projeto é independente e que a cópia não substitui coordenação, secretaria ou GURI.

O `sw.js` guarda os arquivos estáticos da mesma origem no cache `grade-unipampa-v85`. Quando um GET dessa origem falha, a resposta é o arquivo que já está no cache. `supabase-config.js` continua vindo da rede. Em `localhost` e em `127.0.0.1` o service worker não é registrado, e o site é servido pela rede. Uma sessão inteira sem rede não foi executada nesta revisão.

Os complementos previstos para depois desta versão estão na seção 6, de RS-01 a RS-06. As fronteiras com o navegador, os arquivos exportados e o Supabase estão na seção de interfaces externas.

## 3. Usuários

O sistema é usado por discentes dos sete cursos de graduação do Campus Alegrete. Uma mesma pessoa pode ocupar mais de um papel. Papel é o uso, não um nome.

| Papel | O que representa |
|---|---|
| Visitante | Usa sem conta. O menu mostra os sete cursos. O progresso fica neste navegador. |
| Aluno com conta | Entra com Google ou com e-mail e senha. Informa o curso, que é obrigatório. O menu mostra só esse curso. |
| Calouro | No primeiro acesso, quer saber o que já pode cursar. |
| Veterano em planejamento | Escolhe CCCG dentro da cota, acompanha a integralização e monta a agenda. |
| Aluno no fim do curso | Encontra TCC ou estágio bloqueado até a carga horária mínima. |
| Aluno com horas fora da grade | Informa horas de ACG ou extensão que não são disciplina. |
| Aluno com componente fora do catálogo | Cadastra um CCCG que o PPC não lista, só para planejamento. |
| Aluno em mais de um aparelho | Com conta, grava e recupera os dados em outro dispositivo. |
| Aluno que depende de acessibilidade | Precisa de teclado, contraste ou fonte maior para usar o sistema por completo. |

O celular é a tela de até 768 px, no papel que a pessoa já tem. Quem está com conta e quer ver outro curso abre o site como visitante. Quem troca de navegador leva o progresso no backup JSON. O login aceita e-mail de qualquer domínio, como no RF-02.

## Premissas e dependências

**Premissas**

- Quem usa esta versão é discente dos sete cursos de graduação do Campus Alegrete, nos papéis da seção 3.
- O registro no site é de planejamento. Aproveitamento, matrícula e integralização oficial ficam com a coordenação, como o FAQ e o RNF-08 já dizem.

**Dependências**

- O navegador da pessoa, para abrir o site e manter o progresso de quem está sem conta. Esse progresso fica naquele navegador. Outro navegador, ou os dados locais apagados, não o trazem de volta. O backup JSON e a conta existem para isso. A restrição 2.3 do ERS de MPA já dizia que o progresso fica no navegador e que a nuvem é opcional.
- Os arquivos `js/cursos/`, com a cópia do PPC de cada curso. O site não consulta o PPC na hora do uso. O FAQ avisa que a comissão pode alterar CCCGs e que a lista do site pode divergir da oferta do semestre.
- O Supabase, para conta e para gravar ou recuperar a nuvem. Sem ele, o uso sem conta continua. O login com Google e o link de confirmação de e-mail dependem das Redirect URLs, como o ERS de MPA já restringia e como `docs/backend.md` descreve.
- O provedor Google no Supabase, apenas para o botão Google. Entrar com e-mail e senha não usa esse provedor.
- O host do endereço publicado no README, para a instância pública. Os mesmos arquivos abrem em `localhost` e em `127.0.0.1`, e nesses endereços o service worker não é registrado.

## 4. Requisitos funcionais

- **RF-01 (Must).** Sem conta, a pessoa abre a grade de um dos sete cursos, marca disciplinas, abre o detalhe, busca, consulta «Disponíveis agora», monta a agenda e exporta. O progresso fica gravado neste navegador.
- **RF-02 (Must).** A pessoa entra com Google ou com e-mail e senha, e pode criar a conta por e-mail. O e-mail não precisa ser do domínio institucional. No Google, a identidade fica ligada àquele e-mail e a pessoa não cria uma senha só deste site.
- **RF-03 (Must).** No primeiro acesso com conta, a pessoa informa o curso para gravar o perfil. Depois de gravado, o menu mostra só esse curso. Sem conta, o menu mostra os sete.
- **RF-04 (Must).** Em cada disciplina, a pessoa marca não iniciada, em andamento ou concluída. O estado escolhido fica gravado.
- **RF-05 (Must).** O site calcula o estado da disciplina a partir dos pré-requisitos e, quando o componente tem mínimo, da carga horária de CCOG já integralizada. No detalhe, o status aparece como «Disponível (não iniciada)», «Em andamento», «Concluída» ou «Bloqueada». Cada pré-requisito aparece marcado como cumprido ou não. Quando há mínimo, a linha mostra quantas horas de CCOG já estão integralizadas e qual é o mínimo.
- **RF-06 (Must).** O detalhe da disciplina mostra código, eixo ou categoria, status, carga horária e ementa. Quando o PPC traz objetivo, o detalhe mostra o objetivo. A seção de pré-requisitos lista os que a disciplina tem. Quando não há pré-requisito por disciplina, o texto é «Sem pré-requisitos por disciplina».
- **RF-07 (Must).** O botão «Disponíveis agora» abre a lista das disciplinas que já podem ser cursadas com o progresso atual.
- **RF-08 (Must).** O campo de busca traz o texto «Buscar por nome ou código…». A busca aceita nome ou código e ignora acentos. Os filtros são «Todas», «Disponíveis», «Em andamento» e «Concluídas». «Todas» começa ativo.
- **RF-09 (Must).** Na disciplina de CCCG, a pessoa escolhe «Escolher componentes» e marca itens do catálogo dentro da cota de carga horária do semestre, sem repetir código. O cartão resume o que já foi escolhido naquele espaço.
- **RF-10 (Must).** A grade mostra a integralização por categoria do PPC. A faixa traz «N / total concluídas» e a porcentagem. Os contadores são Concluídas, Em andamento, Disponíveis, Bloqueadas e Total. Cada categoria da grade mostra «feitas/exigidas h», e o cabeçalho mostra o total de horas feitas sobre o total exigido. Nos grupos de horas lançadas à mão, a pessoa informa as horas, de 0 até a carga exigida daquele grupo. Essas horas permanecem como ela informou.
- **RF-11 (Should).** Na grade, «Exportar CSV» baixa a planilha do estado atual. As colunas, separadas por ponto e vírgula e em UTF-8, são Semestre, Código, Disciplina, Categoria, CH (h), Status, Pré-requisitos e CCCG escolhidas. O arquivo se chama `grade-`, a sigla do curso, a data e `.csv`. «PDF / imprimir» abre o diálogo de impressão do navegador, com a grade no estado atual. O PDF, se a pessoa quiser, é o que esse diálogo salvar.
- **RF-12 (Must).** A página de horários monta a agenda da semana, de segunda a sábado, com as disciplinas marcadas como em andamento. Em cada uma, a pessoa informa um ou mais blocos, com dias, início, fim e sala, e também professor e e-mail. A anotação é gravada ao sair do campo e permanece neste navegador. Sem disciplina em andamento, a página mostra «Nenhuma disciplina em andamento» e pede para marcar os componentes na grade do curso.
- **RF-13 (Should).** Na página de horários, «+ Adicionar disciplina avulsa» abre o formulário. O texto diz que a avulsa é um componente cursado fora da grade, como CCCG, optativa ou disciplina de outro curso: aparece nos horários do semestre e não afeta o progresso da grade. O nome é obrigatório, com até 200 caracteres. A pessoa informa dias, início, término, sala, professor e e-mail, e grava em «Salvar». A avulsa fica na agenda daquele curso.
- **RF-14 (Should).** Na página de horários, «Imprimir / salvar PDF» abre o diálogo de impressão do navegador com a agenda no estado atual. O título é «Horários do semestre:» seguido do nome do curso. O PDF, se a pessoa quiser, é o que esse diálogo salvar. «Salvar imagem» baixa a mesma agenda em PNG. O arquivo se chama `horarios-`, a sigla do curso, a data e `.png`. Sem disciplina na agenda, os dois botões ficam desativados. Se a imagem não for gerada, a página mostra «Não foi possível gerar a imagem. Tente imprimir para PDF ou use outro navegador (Chrome ou Firefox recomendados).»
- **RF-15 (Must).** No perfil, com conta, «Salvar na nuvem» envia o backup deste navegador. «Carregar da nuvem» traz de volta esse backup. A opção «Mesclar ao carregar (não substituir tudo)» junta o que veio da nuvem ao que já está neste navegador. Sem essa opção, o carregamento substitui os dados de curso deste navegador pelos da nuvem. No login, se o progresso local ainda é anônimo e a conta já tem progresso na nuvem, entra o snapshot da conta, sem mesclar. Se a conta não tem progresso e há dados locais anônimos, esses dados de curso são apagados.
- **RF-16 (Must).** Em Acessibilidade, «Dados e backup» descreve a exportação e a importação de progresso, CCCGs, horas manuais, anotações de horários e preferências, para trocar de navegador. «Exportar backup» baixa o arquivo `grade-unipampa-backup-`, a data e `.json`, e mostra «Backup exportado. Guarde o arquivo JSON em local seguro.» «Importar backup» abre um arquivo JSON. Com «Mesclar ao importar (não apagar o que já existe)», o que veio no arquivo se junta ao que já está neste navegador. Sem essa opção, a página pede: «Importar substituindo os dados locais atuais? Recomendamos exportar um backup antes.» JSON inválido, arquivo de outro aplicativo ou backup sem cursos respondem com as mensagens da seção de interfaces. Enquanto a pessoa não exportou nem dispensou o aviso, o site mostra um aviso com o link «Exportar backup» e o botão «Entendi». Sem progresso marcado, o texto é «Seus dados ficam salvos apenas neste navegador. Quando começar a marcar a grade, exporte um backup em Acessibilidade.» Com progresso, o texto é «Seu progresso fica só neste navegador. Exporte um backup JSON para não perder ao trocar de aparelho.» O aviso some ao dispensar ou ao exportar.
- **RF-17 (Should).** Em Acessibilidade, a seção «Limpar progresso salvo» avisa que as ações são irreversíveis neste navegador e que a pessoa pode fazer backup antes. Em «Um curso», ela escolhe o curso e «Resetar curso selecionado» pede: «Tem certeza? Todo o progresso salvo deste curso será apagado neste navegador. Esta ação não pode ser desfeita.» Confirmado, saem o progresso, as CCCGs, inclusive as cadastradas fora do catálogo, e as horas manuais daquele curso. Em «Todos os cursos», «Limpar todos os dados salvos» pede para apagar progresso, CCCGs, horas manuais, anotações de horários e disciplinas avulsas dos sete cursos neste navegador. Confirmado, esses dados saem. Tema e fonte permanecem, e o curso escolhido em Horários também.
- **RF-18 (Must).** Em Acessibilidade, «Tema da interface» lista Claro, Escuro e Alto contraste para qualquer uso. Com conta, a lista também mostra Ocean, Sépia, Nord, Kitty, Cyberpunk e Miku, cada um com a marca «(conta)». Sem conta, o tema aplicado é o claro, e essas seis opções ficam ocultas. Ao sair da conta, um tema desses seis volta para o claro. O texto da seção diz que o tema vale em todas as páginas e entra na nuvem quando a pessoa salva no Perfil. Em «Tamanho do texto», «A−» e «A+» percorrem 14, 16 e 18 px. O padrão é 16 px. O texto diz que o tamanho afeta todo o site.
- **RF-19 (Should).** A página FAQ se chama «Perguntas frequentes». O campo «Buscar no FAQ», com o texto «Buscar palavras…», filtra as perguntas. O índice «Neste guia» leva a Uso do sistema, Exportações, Terminologia do PPC, Componentes e integralização, Carga horária e créditos, ACG, ACE e extensão, e Dados, backup e offline. Há o glossário de termos gerais do PPC e o glossário de componentes curriculares. A página Sobre diz que o projeto é independente, que os dados vêm dos PPCs públicos e que o site não é oficial nem substitui coordenação, secretaria ou GURI. Em «Limitações», diz que ementa, pré-requisito, catálogo de CCCG e carga horária podem estar desatualizados, que o site serve para planejar e que matrícula e integralização se confirmam com a coordenação. O autor indicado é Samuel Fossari, discente de Engenharia de Software no Campus Alegrete.
- **RF-20 (Must).** No seletor de CCCG, «Não encontrou? Adicionar componente fora do catálogo» abre o formulário. O texto diz: «Cadastro para planejamento. Não substitui aproveitamento oficial (equivalência ou AL0000).» Nome, até 200 caracteres, e carga horária, inteira de 1 a 300, são obrigatórios. O código aceita até 24 caracteres e traz o texto «Gerado se vazio». A ementa aceita até 2000 caracteres, no campo «Ementa ou observação». «Salvar e selecionar» grava e marca o componente. Nome com menos de 2 caracteres responde «Informe o nome do componente (mínimo 2 caracteres).» Carga fora de 1 a 300 responde «Informe a carga horária em horas (1 a 300).» Código já usado no PPC ou nos cadastros responde «Este código já está no catálogo do PPC ou nos seus cadastros.» Sem ementa, grava «Componente cadastrado pelo aluno: fora do catálogo do PPC. Confirme o aproveitamento com a coordenação.» A cota do semestre e a proibição de código repetido continuam valendo na escolha.
- **RF-21 (Must).** Na primeira visita à tela inicial, abre o diálogo «Oi! É sua primeira vez por aqui?». Os quatro slides são «Bem-vindo», «Sua grade na palma da mão», «Complementares e integralização» e «Horários, conta e backup». A pessoa avança com «Próximo», volta com «Anterior» e, no último slide, «Começar» fecha a introdução. «Pular» também fecha. Nas outras páginas, o tour destaca Menu lateral, Progresso na grade, Busca e filtros, Cartões da grade, Horários do semestre e Dúvidas frequentes. Os botões são «Pular tour», «Anterior», «Próximo» e, no último passo, «Concluir». Introdução e tour não se repetem depois de concluídos ou dispensados, salvo se o endereço pedir `replay-tour` igual a `intro`, `nav` ou `all`.

## 5. Requisitos não funcionais

O card de cada requisito não funcional é o próprio texto desta seção.

- **RNF-01.** O `sw.js` guarda os arquivos estáticos no cache `grade-unipampa-v85`. Num GET da mesma origem, se a rede falha, a resposta é o arquivo em cache. `supabase-config.js` vem sempre da rede. Outra origem não entra no cache. Em `localhost` e `127.0.0.1` o service worker não é registrado. Se o registro falha, o site segue só online. Não houve sessão sem rede nesta revisão.
- **RNF-02.** A pessoa marca a disciplina como não iniciada, em andamento ou concluída. Abre o detalhe e vê código, categoria, carga horária, ementa, objetivo e pré-requisitos. Consulta a lista do que já pode cursar com o progresso atual. Na avaliação, cada cenário recebe a SEQ, de 1 a 7, e o formulário fecha com as dez frases do SUS. A satisfação fica descrita por essa escala. Não há tempo máximo nem nota de corte.
- **RNF-03.** No campo «Buscar por nome ou código…», cada tecla nova reinicia a espera. A grade redesenha 150 ms depois da última tecla, com o texto que ficou no campo.
- **RNF-04.** Nestas sessões, o autor abriu o sistema no Chrome do computador, no Chrome do celular, no Firefox e no Brave. A grade, o menu e as ações do cartão funcionaram. Brave usa a base do Chrome. No celular, em tela de até 768 px, a grade e o menu seguem utilizáveis e as ações do cartão funcionam por toque. O relato é o dessas sessões. Edge e Safari ficaram fora delas.
- **RNF-05.** As regras de pré-requisito, carga horária, CCCG e CCCG fora do catálogo estão em `js/grade/` e têm teste em `tests/grade-core.test.mjs`. O site é um conjunto de arquivos estáticos.
- **RNF-06.** No login, o site compara o progresso deste navegador com o snapshot da conta. Se o progresso local ainda é anônimo e a conta já tem progresso na nuvem, entra esse snapshot, sem mesclar: os dados de curso deste navegador passam a ser os da conta. Se o progresso local ainda é anônimo, a conta não tem progresso e há dados de curso neste navegador, esses dados de curso são apagados.
- **RNF-07.** Alto contraste e fonte de 14, 16 ou 18 px valem em todo o sistema. No diálogo da disciplina, a pessoa abre e fecha pelo teclado. O foco fica visível e preso nesse diálogo. A verificação de teclado desta versão é esse diálogo.
- **RNF-08.** Sobre diz que o projeto é independente, que os dados vêm dos PPCs públicos e que o site não é oficial nem substitui coordenação, secretaria ou GURI. Em «Limitações», diz que ementa, pré-requisito, catálogo de CCCG e carga horária podem estar desatualizados, que o site serve para planejar e que matrícula e integralização se confirmam com a coordenação. No FAQ, «Posso confiar nos dados da grade?» responde que não é fonte oficial: o projeto é independente, baseado nos PPCs públicos, e ementas, pré-requisitos, catálogo de CCCGs e cargas horárias podem estar desatualizados ou conter imprecisões. A mesma resposta pede para usar o site para planejar e confirmar matrícula, aproveitamentos e integralização com a coordenação e a secretaria.

A documentação completa e atualizada é critério do trabalho, não requisito do software.

## 6. Fora desta versão

- **RS-01.** Agenda de compromissos por disciplina, com prazos de provas, trabalhos e entregas.
- **RS-02.** Lembretes ou notificações desses compromissos.
- **RS-03.** Sincronização automática na nuvem ao marcar disciplina.
- **RS-04.** Importação de oferta semestral e de catálogo de CCCG a partir de CSV ou PDF oficial.
- **RS-05.** Redesenho do tema escuro a partir de feedback de usuários.
- **RS-06.** Agente de IA para tirar dúvidas acerca de questões acadêmicas.

Nenhum dos seis tem MoSCoW.

Hipótese do autor, sem efeito nesta versão: a agenda de compromissos (RS-01) seria Should. A prioridade de RS-01 a RS-06, inclusive a do agente de IA (RS-06), será a que os participantes atribuírem na avaliação.

## Interfaces externas

A pessoa usa o navegador que já tem, no computador ou no celular. A fronteira desta versão é a que os requisitos e o código mostram.

**Pessoa**

A interface é o site no navegador: tela inicial, grade do curso, horários, perfil, acessibilidade, FAQ e Sobre. No celular, em tela de até 768 px, vale o RNF-04. No diálogo da disciplina, o teclado abre, fecha e mantém o foco preso, como no RNF-07.

**Arquivos que saem e entram**

- **Backup JSON.** O arquivo é o objeto de `exportAll()` em `js/grade-storage.js`, versão 2. Traz `app` igual a `grade-curricular-unipampa`, a data, o perfil, tema, fonte e, por curso, progresso, CCCGs, CCCGs fora do catálogo, horas manuais, anotações e disciplinas avulsas. Na importação, JSON inválido responde «Arquivo inválido: JSON esperado.» Outro aplicativo responde «Este arquivo não parece ser um backup deste projeto.» Sem a parte de cursos, responde «Backup sem dados de cursos.»
- **CSV da grade.** Colunas separadas por ponto e vírgula, em UTF-8: semestre, código, disciplina, categoria, carga horária, status, pré-requisitos e CCCGs escolhidas. O nome do arquivo é `grade-`, a sigla do curso, a data e `.csv`.
- **PDF.** A grade e a agenda abrem o diálogo de impressão do navegador. O arquivo PDF, se a pessoa quiser, é o que esse diálogo salvar.
- **PNG da agenda.** O nome do arquivo é `horarios-`, a sigla do curso, a data e `.png`.

**Conta e nuvem**

O navegador fala com o Supabase. O botão Google redireciona pelo Supabase e volta a `index.html`. E-mail e senha usam o mesmo serviço, sem o provedor Google. A nuvem guarda um JSON por usuário, o mesmo `exportAll()`, na tabela `user_sync_snapshots`. Cada usuário só acessa a própria linha. O site publicado leva no navegador a chave pública do Supabase. A chave secreta não vai para o navegador. `supabase-config.js` vem sempre da rede, como no RNF-01.

**Dados de grade**

Na hora do uso, a pessoa vê a cópia que está nos arquivos do próprio site. Sobre e FAQ dizem que essa cópia é independente de coordenação, secretaria e GURI.

## Conformidade com normas de produto

A ISO/IEC/IEEE 29148:2018 organiza este documento pela cláusula 9.6. A IEEE 830-1998 organizou o ERS da entrega de MPA. As duas organizam documentos. O comportamento do site que esta versão confirma está nos requisitos, em especial no RNF-07 e na US-15.

O código usa atributos `aria-*` em páginas e scripts. No diálogo da disciplina, o teclado abre, fecha e mantém o foco visível e preso no diálogo, como o RNF-07 descreve. Em `css/style.css`, um comentário cita WCAG para justificar texto preto nos botões do tema de alto contraste. A exigência escrita é a do RNF-07 e da US-15: no alto contraste, os textos seguem legíveis, inclusive os dos botões.

Menções a ABNT dentro das ementas são o texto do PPC copiado para os arquivos do curso.

Observação do autor, sem relatório salvo: a auditoria de acessibilidade do Lighthouse, aberta na inspeção do navegador, foi feita nas páginas do site. O autor lembra 100 em umas páginas e 95 em outras, e não guardou o relatório nem a lista das auditorias que tiraram pontos. A nota é a média das auditorias automáticas dessa ferramenta. O que esta versão confirma à mão segue no RNF-07.

Esta versão não declara conformidade do software a uma norma de produto.

## 7. Stories

A confirmação é o critério de verificação do requisito ligado à story.

- **US-01 (Must).** Como visitante, quero usar o sistema sem criar conta, para consultar minha grade imediatamente. Ao escolher «Continuar sem conta», a grade abre sem login. O progresso permanece ao recarregar, no mesmo navegador. Os sete cursos ficam no menu.
- **US-02 (Must).** Como usuário do sistema, quero marcar uma disciplina como não iniciada, em andamento ou concluída, para acompanhar meu progresso. «Concluída» atualiza a barra e as estatísticas. O estado permanece ao recarregar. Disciplina bloqueada mostra o que falta e não muda de estado.
- **US-03 (Must).** Como usuário do sistema, quero abrir uma disciplina e ver carga horária, ementa, objetivo e pré-requisitos, para conhecer o componente. O detalhe mostra código, categoria, carga horária, ementa, objetivo e pré-requisito atendido ou não. Sem ementa, avisa para consultar o PPC.
- **US-04 (Must).** Como usuário do sistema, quero buscar por nome ou código e filtrar por status, para localizar disciplinas. Buscar «calculo» encontra «Cálculo». O filtro «Concluídas» mostra só as concluídas.
- **US-05 (Must).** Como aluno com conta, quero informar meu curso ao entrar pela primeira vez, para personalizar a grade. Sem curso, o cadastro não conclui. Depois de salvar, o menu mostra só esse curso. O formulário não volta, salvo se eu pedir edição.
- **US-06 (Must).** Como calouro, quero ver as disciplinas disponíveis agora, para saber por onde começar. O painel lista só as que têm pré-requisito cumprido. O clique leva ao cartão na grade.
- **US-07 (Must).** Como usuário do sistema, quero usar a grade e o menu no celular, para consultar o sistema sem estar no computador. Em tela pequena, grade e menu seguem utilizáveis. As ações do cartão funcionam por toque.
- **US-08.** Como veterano em planejamento, quero planejar quais disciplinas pegar no próximo semestre, para montar uma matrícula viável. Este épico se desdobra na US-06, na US-09, na US-10 e na US-12. A prioridade fica nessas quatro stories.
- **US-09 (Must).** Como veterano em planejamento, quero escolher CCCGs nos slots da grade, para planejar as eletivas. Na disciplina de CCCG, «Escolher componentes» abre o catálogo. A escolha fica dentro da cota de carga horária do semestre e não repete código. O cartão resume o que já foi escolhido naquele espaço, e a escolha entra na integralização.
- **US-10 (Must).** Como veterano em planejamento, quero ver a carga horária integralizada por categoria, para saber quanto falta. Ao marcar uma disciplina como concluída, a faixa mostra «N / total concluídas» e a porcentagem. Os contadores Concluídas, Em andamento, Disponíveis, Bloqueadas e Total mudam. Cada categoria da grade mostra as horas feitas sobre as horas exigidas, no formato «feitas/exigidas h», e o total de horas no cabeçalho muda junto. As horas que a pessoa lança à mão, nos grupos fora da grade, permanecem como ela informou.
- **US-11 (Must).** Como aluno em mais de um aparelho, quero salvar e carregar meus dados na nuvem, para continuar em outro dispositivo. No perfil, «Salvar na nuvem» envia o backup deste navegador. «Carregar da nuvem» traz de volta esse backup. Com «Mesclar ao carregar (não substituir tudo)», o que veio da nuvem se junta ao que já está neste navegador. Sem essa opção, o carregamento substitui os dados de curso deste navegador pelos da nuvem. No login, se o progresso local ainda é anônimo e a conta já tem progresso na nuvem, entra o snapshot da conta, sem mesclar. Se a conta não tem progresso e há dados locais anônimos, esses dados de curso são apagados.
- **US-12 (Must).** Como veterano em planejamento, quero ver as disciplinas em andamento numa grade semanal e anotar horário, sala, professor e e-mail, para me organizar. A página de horários monta a agenda de segunda a sábado com as disciplinas marcadas como em andamento. Em cada uma, a pessoa informa um ou mais blocos, com dias, início, fim e sala, e também professor e e-mail. A anotação é gravada ao sair do campo e permanece neste navegador. Sem disciplina em andamento, a página mostra «Nenhuma disciplina em andamento» e pede para marcar os componentes na grade do curso.
- **US-13 (Should).** Como veterano em planejamento, quero incluir disciplina de fora da minha grade na agenda, sem afetar o progresso. Na página de horários, «+ Adicionar disciplina avulsa» abre o formulário. O texto diz que a avulsa é um componente cursado fora da grade, como CCCG, optativa ou disciplina de outro curso: aparece nos horários do semestre e não afeta o progresso da grade. O nome é obrigatório, com até 200 caracteres. A pessoa informa dias, início, término, sala, professor e e-mail, e grava em «Salvar». A avulsa fica na agenda daquele curso.
- **US-14 (Should).** Como usuário do sistema, quero exportar a grade (CSV/PDF) e a agenda (PDF/PNG), para guardar ou compartilhar. Na grade, «Exportar CSV» baixa a planilha do estado atual, com colunas separadas por ponto e vírgula, em UTF-8: Semestre, Código, Disciplina, Categoria, CH (h), Status, Pré-requisitos e CCCG escolhidas. O arquivo se chama `grade-`, a sigla do curso, a data e `.csv`. «PDF / imprimir» abre o diálogo de impressão do navegador com a grade no estado atual. Na página de horários, «Imprimir / salvar PDF» abre o diálogo de impressão com a agenda no estado atual, sob o título «Horários do semestre:» e o nome do curso. «Salvar imagem» baixa a mesma agenda em PNG, no arquivo `horarios-`, a sigla, a data e `.png`. Sem disciplina na agenda, os dois botões de horários ficam desativados. Se a imagem não for gerada, a página mostra «Não foi possível gerar a imagem. Tente imprimir para PDF ou use outro navegador (Chrome ou Firefox recomendados).»
- **US-15 (Must).** Como aluno que depende de acessibilidade, quero o alto contraste e a fonte maior, para ler com conforto. Em Acessibilidade, «Tema da interface» lista Claro, Escuro e Alto contraste para qualquer uso. Com conta, a lista também mostra Ocean, Sépia, Nord, Kitty, Cyberpunk e Miku, cada um com a marca «(conta)». Sem conta, o tema aplicado é o claro, e essas seis opções ficam ocultas. Ao sair da conta, um tema desses seis volta para o claro. O tema vale em todas as páginas e entra na nuvem quando a pessoa salva no Perfil. No alto contraste, os textos continuam legíveis, inclusive os dos botões. Em «Tamanho do texto», «A−» e «A+» percorrem 14, 16 e 18 px. O padrão é 16 px, e o tamanho afeta todo o site. Tema e fonte permanecem neste navegador.
- **US-16 (Must).** Como aluno que depende de acessibilidade, quero operar as principais ações sem mouse, para usar o sistema com autonomia. No diálogo da disciplina, a pessoa abre e fecha pelo teclado. O foco fica visível e preso nesse diálogo. A verificação de teclado desta versão é esse diálogo.
- **US-17 (Must).** Como usuário do sistema, quero exportar e importar um backup completo, para não perder o progresso ao trocar de navegador. Em Acessibilidade, «Dados e backup» descreve a exportação e a importação de progresso, CCCGs, horas manuais, anotações de horários e preferências. «Exportar backup» baixa o arquivo `grade-unipampa-backup-`, a data e `.json`, e mostra «Backup exportado. Guarde o arquivo JSON em local seguro.» «Importar backup» abre um arquivo JSON. Com «Mesclar ao importar (não apagar o que já existe)», o que veio no arquivo se junta ao que já está neste navegador. Sem essa opção, a página pede: «Importar substituindo os dados locais atuais? Recomendamos exportar um backup antes.» JSON inválido, arquivo de outro aplicativo ou backup sem cursos respondem com as mensagens da seção de interfaces. Enquanto a pessoa não exportou nem dispensou o aviso, o site mostra um aviso com o link «Exportar backup» e o botão «Entendi». Sem progresso marcado, o texto é «Seus dados ficam salvos apenas neste navegador. Quando começar a marcar a grade, exporte um backup em Acessibilidade.» Com progresso, o texto é «Seu progresso fica só neste navegador. Exporte um backup JSON para não perder ao trocar de aparelho.» O aviso some ao dispensar ou ao exportar.
- **US-18 (Should).** Como usuário do sistema, quero limpar o progresso de um curso ou de todos, para recomeçar. Em Acessibilidade, a seção «Limpar progresso salvo» avisa que as ações são irreversíveis neste navegador e que a pessoa pode fazer backup antes. Em «Um curso», ela escolhe o curso e «Resetar curso selecionado» pede: «Tem certeza? Todo o progresso salvo deste curso será apagado neste navegador. Esta ação não pode ser desfeita.» Confirmado, saem o progresso, as CCCGs, inclusive as cadastradas fora do catálogo, e as horas manuais daquele curso. Em «Todos os cursos», «Limpar todos os dados salvos» pede para apagar progresso, CCCGs, horas manuais, anotações de horários e disciplinas avulsas dos sete cursos neste navegador. Confirmado, esses dados saem. Tema e fonte permanecem, e o curso escolhido em Horários também.
- **US-19.** Como veterano em planejamento, quero registrar prazos de provas e trabalhos em cada disciplina, para acompanhar meus compromissos junto dos horários. Esta story é a agenda de compromissos do RS-01. A prioridade será a que os participantes atribuírem na avaliação.
- **US-20 (Must).** Como aluno com conta, quero entrar com Google ou com e-mail e senha, para guardar o curso e recuperar meus dados. O botão do Google inicia o redirecionamento. Entrar ou criar conta exige e-mail e senha. Se faltar um, a mensagem é «Informe e-mail e senha.» Ao criar conta, o sistema pode pedir que o link de confirmação seja aberto antes de entrar. Sair encerra a sessão e volta à tela inicial. O e-mail não é restrito ao domínio institucional.
- **US-21 (Should).** Como usuário do sistema, quero buscar no FAQ, ler o glossário e abrir a página Sobre, para entender os termos e o caráter do projeto. A página FAQ se chama «Perguntas frequentes». O campo «Buscar no FAQ», com o texto «Buscar palavras…», filtra as perguntas. O índice «Neste guia» leva a Uso do sistema, Exportações, Terminologia do PPC, Componentes e integralização, Carga horária e créditos, ACG, ACE e extensão, e Dados, backup e offline. Há o glossário de termos gerais do PPC e o glossário de componentes curriculares. A página Sobre diz que o projeto é independente, que os dados vêm dos PPCs públicos e que o site não é oficial nem substitui coordenação, secretaria ou GURI. Em «Limitações», diz que ementa, pré-requisito, catálogo de CCCG e carga horária podem estar desatualizados, que o site serve para planejar e que matrícula e integralização se confirmam com a coordenação. O autor indicado é Samuel Fossari, discente de Engenharia de Software no Campus Alegrete.
- **US-22 (Must).** Como aluno no fim do curso, quero saber quanta carga horária ainda falta para um componente com mínimo obrigatório, para não marcá-lo antes da hora. Com carga horária mínima especial, o componente fica bloqueado enquanto a carga de CCOG for menor que o mínimo. A mensagem mostra o mínimo e o quanto já foi integralizado. Marcar em andamento ou concluída não altera o estado enquanto o bloqueio existir.
- **US-23 (Must).** Como aluno com horas fora da grade, quero informar as horas de um bucket manual, para que ACG ou extensão entrem na integralização. Só o bucket manual tem campo numérico. O valor vai de 0 até a carga exigida. Entra na soma e permanece ao recarregar.
- **US-24 (Must).** Como aluno com componente fora do catálogo, quero incluir nome, carga horária e, se quiser, ementa e código, para planejar um componente que o PPC não lista. No seletor de CCCG, «Não encontrou? Adicionar componente fora do catálogo» abre o formulário. O texto diz: «Cadastro para planejamento. Não substitui aproveitamento oficial (equivalência ou AL0000).» Nome, até 200 caracteres, e carga horária, inteira de 1 a 300, são obrigatórios. O código aceita até 24 caracteres e traz o texto «Gerado se vazio». A ementa aceita até 2000 caracteres, no campo «Ementa ou observação». «Salvar e selecionar» grava e marca o componente. Nome com menos de 2 caracteres responde «Informe o nome do componente (mínimo 2 caracteres).» Carga fora de 1 a 300 responde «Informe a carga horária em horas (1 a 300).» Código já usado no PPC ou nos cadastros responde «Este código já está no catálogo do PPC ou nos seus cadastros.» Sem ementa, grava «Componente cadastrado pelo aluno: fora do catálogo do PPC. Confirme o aproveitamento com a coordenação.» A cota do semestre e a proibição de código repetido continuam valendo na escolha.
- **US-25 (Must).** Como usuário do sistema, quero ver a introdução na primeira abertura e o tour numa página ainda não apresentada, para entender o sistema antes de usá-lo. Na primeira visita à tela inicial, abre o diálogo «Oi! É sua primeira vez por aqui?». Os quatro slides são «Bem-vindo», «Sua grade na palma da mão», «Complementares e integralização» e «Horários, conta e backup». A pessoa avança com «Próximo», volta com «Anterior» e, no último slide, «Começar» fecha a introdução. «Pular» também fecha. Nas outras páginas, o tour destaca Menu lateral, Progresso na grade, Busca e filtros, Cartões da grade, Horários do semestre e Dúvidas frequentes. Os botões são «Pular tour», «Anterior», «Próximo» e, no último passo, «Concluir». Introdução e tour não se repetem depois de concluídos ou dispensados, salvo se o endereço pedir `replay-tour` igual a `intro`, `nav` ou `all`.

## 8. Rastreio

| Requisito | Story |
|---|---|
| RF-01 | US-01 |
| RF-02 | US-20 |
| RF-03 | US-05 |
| RF-04 | US-02 |
| RF-05 | US-02, US-22 |
| RF-06 | US-03 |
| RF-07 | US-06 |
| RF-08 | US-04 |
| RF-09 | US-09, US-24 |
| RF-10 | US-10, US-23 |
| RF-11 | US-14 |
| RF-12 | US-12 |
| RF-13 | US-13 |
| RF-14 | US-14 |
| RF-15 | US-11 |
| RF-16 | US-17 |
| RF-17 | US-18 |
| RF-18 | US-15 |
| RF-19 | US-21 |
| RF-20 | US-24 |
| RF-21 | US-25 |

US-07 fica no RNF-04. US-16 fica no RNF-07. A US-08 é o épico da US-06, da US-09, da US-10 e da US-12, e o rastreio dela está nessas quatro. A US-19 é a agenda de compromissos do RS-01, e o rastreio dela fica na seção 6.

## Declaração de uso de IA

Um assistente de inteligência artificial generativa ajudou a reunir, no texto acima, as decisões já aprovadas pelo autor e o que o código do projeto mostra. As decisões de escopo, prioridade e o que fica de fora são do autor. O autor revisa e responde pelo texto final.
