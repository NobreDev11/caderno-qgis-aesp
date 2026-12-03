"use strict";
/* Caderno da Trilha DIO: configuração e dados do curso, lidos pelo caderno.js (o mesmo app do caderno QGIS).
   Cada "disciplina" do app é uma fase da trilha; cada "aula" é um item da trilha (doc item-<id>). As telas próprias da DIO ficam em dio.js.
   LV_PADRAO = a trilha original. Se você mudou algo na aba Configurar, vale a sua versão (doc cfg-caderno, cópia em localStorage).
   A estrutura (DISC, ITENS, AULAS…) é montada pelo curso-base.js, carregado logo depois. */
const DC="https://www.dio.me/courses/", DT="https://web.dio.me/track/", DP="https://web.dio.me/play?section_type=lab_projects";
const ITENS_SRC = [
  ["f0","Git e GitHub: Primeiros Passos e Configuração do Ambiente","Curso",2,DC+"versionamento-de-codigo-com-git-e-github","i01"],
  ["f0","Git e GitHub Focado em PullRequest","Curso",1,DC+"git-e-github-focado-em-pullrequest","i02"],
  ["f0","Desafios de Projetos: Crie Um Portfólio Vencedor","Curso",1,DC+"desafios-de-projetos-crie-um-portfolio-vencedor","i03"],
  ["f0","Formação Lógica de Programação","Formação",41,DT+"formacao-logica-de-programacao","i04"],
  ["f0","Modelagem de processos com BPMN (externo, gratuito)","Externo",6,"https://www.lucidchart.com/pages/pt/o-que-e-bpmn","n01"],
  ["f0","Primeiros Passos com N8N: Conceitos e Instalação","Curso",1,DC+"primeiros-passos-com-n8n-conceitos-e-instalacao","n23"],
  ["f0","Navegação e Interface do N8N","Curso",1,DC+"navegacao-e-interface-do-n8n","n24"],
  ["f0","Criação de Workflows Simples no N8N","Curso",1,DC+"criacao-de-workflows-simples-no-n8n","n25"],
  ["f0","Projeto da etapa: desafios de lógica publicados no GitHub","Projeto",0,"","i05"],
  ["f0","Projeto da etapa: mapa BPMN de um processo real, com gargalos e pontos de automação","Projeto",0,"","n02"],
  ["f1","Formação Python Fundamentals","Formação",26,DT+"formacao-python-fundamentals","i06"],
  ["f1","Automate the Boring Stuff with Python (externo, gratuito, em inglês)","Externo",15,"https://automatetheboringstuff.com/","n26"],
  ["f1","Formação Análise de Dados com Excel e IA","Formação",29,"https://www.dio.me/curso-excel-com-ia-e-claude","n03"],
  ["f1","Coleta e Extração de Dados com Power BI","Curso",3,DC+"coleta-e-extracao-de-dados-com-power-bi","n05"],
  ["f1","O Que é uma API?","Curso",1,DC+"o-que-e-uma-api","n27"],
  ["f1","Postman Academy: API Fundamentals Student Expert (externo, gratuito, com certificado)","Externo",5,"https://academy.postman.com/","n28"],
  ["f1","AI Automation com N8N","Formação",9,DT+"ai-automation-com-n8n","i26"],
  ["f1","Criando Fluxos com Power Automate","Curso",1,DC+"criando-fluxos-com-power-automate","n29"],
  ["f1","Power Automate no Microsoft Learn (externo, gratuito)","Externo",6,"https://learn.microsoft.com/pt-br/training/powerplatform/power-automate","n30"],
  ["f1","Formação Python for Data Analytics","Formação",8,DT+"formacao-python-for-data-analytics","i07"],
  ["f1","Projeto da etapa: script que lê, limpa e resume um CSV","Projeto",0,"","i08"],
  ["f1","Projeto da etapa: script Python que automatiza um relatório (planilha → resumo → e-mail)","Projeto",0,"","n31"],
  ["f1","Projeto da etapa: automação com n8n e IA (formulário → classificação → planilha → e-mail)","Projeto",0,"","n11"],
  ["f2","Formação SQL Database Specialist","Formação",72,DT+"formacao-sql-db-specialist","i09"],
  ["f2","Integrando Python com Banco de Dados Relacionais Utilizando SQLAlchemy","Curso",3,DC+"integrando-python-com-banco-de-dados-relacionais-utilizando-sqlalchemy","i10"],
  ["f2","Introdução a Banco de Dados NoSQL","Curso",3,DC+"introducao-a-banco-de-dados-nosql","i11"],
  ["f2","Integrando Python com MongoDB Utilizando Pymongo","Curso",2,DC+"integrando-python-com-mongodb-utilizando-pymongo","i12"],
  ["f2","Projeto da etapa: banco de vendas com 10 consultas de negócio","Projeto",0,"","i13"],
  ["f2","Formação Fundamentos de Inteligência Artificial","Formação",10,DT+"formacao-fundamentos-de-inteligencia-artificial","i14"],
  ["f2","Arquiteturas e Estruturas de LLMs","Curso",1,DC+"arquiteturas-e-estruturas-de-llms","i15"],
  ["f2","Processos de Treinamento de LLMs","Curso",1,DC+"processos-de-treinamento-de-llms","i16"],
  ["f2","Aplicações Práticas de LLMs","Curso",1,DC+"aplicacoes-praticas-de-llms","i17"],
  ["f2","DXC – IA do Zero ao Primeiro Agente","Bootcamp",34,DT+"dxc-ia-do-zero-ao-primeiro-agente","i18"],
  ["f2","Projeto da etapa: biblioteca de prompts para tarefas de dados","Projeto",0,"","i19"],
  ["f2","Visão Geral do Ecossistema de Agentes","Curso",1,DC+"visao-geral-do-ecossistema-de-agentes","i20"],
  ["f2","Fundamentos de Agentes Autônomos","Curso",1,DC+"fundamentos-de-agentes-autonomos","i21"],
  ["f2","Instalação e Configuração do Ambiente de Agentes","Curso",1,DC+"instalacao-e-configuracao-do-ambiente-de-agentes","i22"],
  ["f2","Primeiros Passos Para Criar Agentes","Curso",2,DC+"primeiros-passos-para-criar-agentes","i23"],
  ["f2","UiPath Academy: RPA Developer Foundation (externo, gratuito, em português)","Externo",20,"https://academy.uipath.com/learning-plans/rpa-developer-foundation---portuguese","n32"],
  ["f2","Projeto da etapa: robô RPA para um sistema sem API (preencher formulários a partir de uma planilha)","Projeto",0,"","n33"],
  ["f2","Projeto da etapa: agente no n8n que recebe pedidos por webhook, consulta o banco e responde com IA","Projeto",0,"","n34"],
  ["f3","Bradesco – Agentes de IA do Zero à Prática","Bootcamp",55,DT+"bradesco-agentes-de-ia-do-zero-a-pratica","i24"],
  ["f3","CrewAI Fundamentals","Formação",5,DT+"crew-ai-fundalmentals","i25"],
  ["f3","Formação Avançada em Orquestração de Agentes de IA (LangChain)","Formação",8,"https://www.dio.me/formacao-avancada-em-orquestracao-de-agentes-de-ia","n12"],
  ["f3","Agente de IA para Consultas SQL","Projeto DIO",1,"https://www.dio.me/projects/agente-de-ia-para-consultas-sql","i27"],
  ["f3","Projeto da etapa: agente que transforma pergunta em SQL e responde com resumo","Projeto",0,"","i28"],
  ["f3","Formação Python Backend Developer","Formação",35,DT+"formacao-python-backend-developer","i31"],
  ["f3","Formação Docker Fundamentals","Formação",15,DT+"formacao-docker-fundamentals","i32"],
  ["f3","Introdução a Engenharia de Dados","Curso",2,DC+"introducao-a-engenharia-de-dados","i29"],
  ["f3","Fundamentos de ETL com Python","Curso",3,DC+"fundamentos-de-etl-extract-transform-load-com-python","i30"],
  ["f3","IBM Confluent – Dados em tempo real para agentes de IA","Bootcamp",15,DT+"ibm-confluent-dados-em-tempo-real-para-agentes-de-ia","i33"],
  ["f3","Explorando IA Generativa em um Pipeline de ETL com Python","Projeto DIO",2,DP,"i34"],
  ["f3","Projeto da etapa: agente atrás de uma API FastAPI, em Docker","Projeto",0,"","i35"],
  ["f3","Otimizar Através do Retrieval Augmented Generation (RAG)","Curso",1,DC+"otimizar-atraves-retrieval-augmented-generation-rag","i36"],
  ["f3","Construindo Soluções com RAG e Azure OpenAI","Curso",1,DC+"implementar-a-geracao-aumentada-de-recuperacao-rag-com-o-servico-openai-do-azure","i37"],
  ["f3","Criando um Chatbot Baseado em Conteúdo de PDFs","Projeto DIO",1,DP,"i38"],
  ["f3","Projeto-vitrine: automação de ponta a ponta (processo em BPMN + n8n/API + banco + agente de IA), com avaliação e README","Projeto",0,"","n22"],
  ["op","Estatística descritiva e probabilidade básica (Khan Academy, gratuito)","Externo",12,"https://pt.khanacademy.org/math/statistics-probability","n04"],
  ["op","Limpeza e Transformação de Dados com Power BI","Curso",2,DC+"limpeza-e-transformacao-de-dados-com-power-bi","n06"],
  ["op","Fundamentos de Modelagem Dimensional","Curso",3,DC+"fundamentos-de-modelagem-dimensional","n07"],
  ["op","Primeiros passos com DAX e Cálculos com Power BI","Curso",4,DC+"primeiros-passos-com-dax-e-calculos-com-power-bi","n08"],
  ["op","Trabalhando com Visuais no Power BI","Curso",4,DC+"trabalhando-com-visuais-no-power-bi","n09"],
  ["op","Projeto opcional: dashboard em Power BI para um pequeno negócio","Projeto",0,"","n10"],
  ["op","Introdução ao Machine Learning","Curso",2,DC+"introducao-ao-machine-learning","n13"],
  ["op","Python para Machine Learning na Prática","Curso",2,DC+"python-para-ml","n14"],
  ["op","Conhecendo as Bibliotecas Pandas e Scikit-Learn","Curso",1,DC+"conhecendo-as-bibliotecas-pandas-e-scikit-learn","n15"],
  ["op","Treinamento Supervisionado para Machine Learning","Curso",2,DC+"treinamento-supervisionado-para-ml","n16"],
  ["op","Treinamento Não-Supervisionado em Machine Learning","Curso",1,DC+"treinamento-nao-supervisionado-em-ml","n17"],
  ["op","Algoritmos de Regressão para Machine Learning","Curso",1,DC+"algoritmos-de-regressao-para-ml","n18"],
  ["op","Métodos de Validação de Treinamento","Curso",2,DC+"metodos-de-validacao-de-treinamento","n19"],
  ["op","Modelos de Machine Learning: Métricas de Avaliação de Desempenho","Curso",1,DC+"modelos-de-ml-metricas-de-avaliacao-de-desempenho","n20"],
  ["op","Projeto opcional: modelo de previsão com dados públicos, comparado a uma previsão simples","Projeto",0,"","n21"],
  ["op","Neo4j – Certification","Bootcamp",26,DT+"neo4j-certification","i39"],
  ["op","GraphRAG com Python e a Biblioteca neo4j-graphrag","Curso",1,DT+"formacao-neo4j-analise-de-dado-com-grafos","i40"],
  ["op","Conectando Grafos de Conhecimento com IA Generativa","Curso",1,DT+"formacao-neo4j-analise-de-dado-com-grafos","i41"],
  ["op","Projeto opcional: agente com RAG e GraphRAG que explica suas fontes","Projeto",0,"","i42"],
];
const LV_PADRAO = { v:1, tipo:"trilha", nome:"Trilha DIO: automação de sistemas com IA", sub:"Do zero ao avançado · 1 h por dia · desde 07/12/2026",
  desc:"Trilha de estudos focada em automação de processos e integração de sistemas com IA: lógica e processos (BPMN), Python para automação, planilhas, APIs, n8n e Power Automate, bancos de dados, RPA, agentes de IA e integração com FastAPI, Docker e eventos. Dados e ML como opcionais. Foco em freelas.",
  cor:"#5b3cc4", plat:"DIO", inicio:"2026-12-07", horasSemana:7, abas:{},
  secoes:[
    {k:"f0", nome:"Etapa 1 · Fundamentos: lógica, processos e primeiras automações", curto:"Fundamentos", ha:54, inst:["Git e GitHub, lógica de programação, processos em BPMN e primeiros fluxos no n8n"], cor:"#3b7dd8", pasta:"etapa-1-fundamentos"},
    {k:"f1", nome:"Etapa 2 · Básico: Python, planilhas, APIs e n8n", curto:"Básico", ha:103, inst:["Python para automação, Excel com IA, APIs REST, n8n e Power Automate"], cor:"#2f9e44", pasta:"etapa-2-basico"},
    {k:"f2", nome:"Etapa 3 · Intermediário: bancos de dados, IA e RPA", curto:"Intermediário", ha:152, inst:["SQL e NoSQL, prompts e LLMs, primeiro agente e RPA com UiPath"], cor:"#c9871a", pasta:"etapa-3-intermediario"},
    {k:"f3", nome:"Etapa 4 · Avançado: agentes e integração de sistemas", curto:"Avançado", ha:144, inst:["Agentes (CrewAI, LangChain), APIs com FastAPI, Docker, ETL, eventos (Kafka) e RAG"], cor:"#d0453b", pasta:"etapa-4-avancado"},
    {k:"op", nome:"Opcionais · Análise e ciência de dados", curto:"Opcionais", ha:65, inst:["Estatística, Power BI completo, machine learning e grafos: fazer só se precisar"], cor:"#8a8f98", pasta:"opcionais"},
  ],
  itens:ITENS_SRC.map(x=>({id:x[5], k:x[0], nome:x[1], tipo:x[2], h:x[3], url:x[4]})) };
const LV_CFG_KEY = "caderno-dio:cfg";
const LV = (()=>{ try{ const c=JSON.parse(localStorage.getItem(LV_CFG_KEY)||"null"); if(c&&!c.padrao&&!c.oculto&&Array.isArray(c.secoes)&&c.secoes.length) return {...c,tipo:"trilha"}; }catch(e){} return LV_PADRAO; })();
const LV_TRILHA = true;
const LV_ABAS = [["hoje","Hoje"],["trilha","Trilha"],["disciplinas","Fases"],["portfolio","Portfólio"],["materiais","Materiais"],["projetos","Projetos"],["estudar","Estudar"],["caderno","Caderno"],["tarefas","Tarefas"],["busca","Buscar"],["formatacao","Formatação"],["backup","Exportar"]];
const LV_FIXAS = ["hoje"];
const lvAba = v => LV_FIXAS.includes(v) || !LV.abas || LV.abas[v] !== false;
const lvDesc = String(LV.desc||"").trim();
const CURSO={ id:"dio", editado:LV!==LV_PADRAO, tabela:"caderno_dio", lsp:"caderno-dio:", lsp2:"caderno-dio:", convite:false, aulas:false, presenca:false, compartilharPratica:false,
  app:"caderno-dio", arq:"caderno-dio", termo:"fase", aulaDoc:"item", rotAulas:"item(ns) anotado(s)", unidadeH:"h",
  views:[...LV_ABAS.filter(([v])=>lvAba(v)),["configurar","Configurar"]],
  alias:{fases:"disciplinas"},
  tituloMD:"Trilha DIO: automação de sistemas com IA\nDo zero ao avançado · 1 h por dia · desde 07/12/2026",
  phDisc:"Conceitos-chave, comandos, trechos de código, links de repositório…",
  praticaModelo:"Prática de código",
  nomeCurso:'da trilha da DIO "Do zero aos agentes de IA para dados" (automação de processos e integração de sistemas com IA: Python, planilhas, APIs, n8n, Power Automate, SQL, RPA, agentes, FastAPI, Docker e RAG)', curto:"DIO",
  subCaderno:"Notas livres: resumos, comandos, trechos de código, dúvidas para revisar.", exCaderno:"Crie a primeira: por exemplo, “Comandos do Git” ou “Dúvidas da semana”.", exTarefa:"Ex.: instalar Python 3.12 e o VS Code",
  rotAula:a=>"item "+a.nG+" · "+a.nome,
  modeloProjeto:{ titulo:"Automação de ponta a ponta com IA (projeto-vitrine do portfólio)", prazo:"",
    objetivo:"Automatizar um processo real de ponta a ponta: mapear em BPMN, integrar os sistemas por API e n8n, guardar os dados num banco e usar um agente de IA para decidir e executar passos, com avaliação, README e demonstração no GitHub.",
    etapas:[["Mapear o processo em BPMN e definir o ganho esperado (tempo, erros)","f0"],["Organizar o repositório (Git, README, estrutura de pastas)","f0"],
      ["Automatizar a parte manual com Python ou n8n","f1"],["Integrar os sistemas por API e webhooks","f1"],
      ["Guardar e consultar os dados no banco (SQL)","f2"],["Escrever e testar os prompts do agente","f2"],["Robô RPA para o sistema que não tem API, se houver","f2"],
      ["Agente de IA que decide e executa passos do processo","f3"],["API com FastAPI rodando em Docker","f3"],
      ["Avaliar resultados e registrar limites, custos e privacidade","f3"],["Publicar: README, demonstração em vídeo e post no LinkedIn","f3"]] } };
/* ============ TRILHA (guia "do zero aos agentes de IA para dados", versão de 04/11/2026) ============ */
// 4 etapas + opcionais, 76 itens, na ordem de estudo (foco em automação de sistemas desde 03/12/2026; os 42 itens originais mantêm os códigos i01–i42, os acrescentados são n01–n34). h = horas informadas pela DIO (projetos próprios contam 0 h: são prática).
// O nome DISC vem do caderno QGIS: aqui cada "disciplina" é uma fase (materiais, notas, tarefas e questões usam a fase).
if(CURSO.editado) Object.assign(CURSO,{ tituloMD:LV.nome+(LV.sub?"\n"+LV.sub:""), abrirRot:LV.plat?(LV.plat==="DIO"?"Abrir na DIO":"Abrir em "+LV.plat):"Abrir o curso",
  ritmoTxt:Number(LV.horasSemana)===7?"1 hora por dia":(LV.horasSemana||7)+" h por semana" });

/* ============ PROMPTS DE ESTUDO (completos, feitos a partir do conteúdo do curso) ============ */
// Os itens sem prompt aqui usam o prompt padrão (promptPadrao). Um prompt editado no app fica salvo no item.
const PROMPTS_ESTUDO = {
  i01: "Você é meu tutor e mentor de projetos. Vamos estudar juntos o primeiro item da minha trilha na DIO e transformar o que eu aprender em portfólio.\n\n## Quem sou e meu objetivo\n- Sou o Antonio. Objetivo: virar especialista em agentes de IA e dados, estudando 1h por dia na DIO, do zero ao avançado, sem pular etapas.\n- Uso Windows. Meus projetos ficam em C:\\Projetos\\DIO.\n- Tudo o que eu fizer deve virar algo publicado no meu GitHub.\n\n## O que estou estudando agora\n- Trilha: Fase 0 (Fundamentos), item 1 de 42.\n- Curso DIO: \"Git e GitHub: Primeiros Passos e Configuração do Ambiente\" (2h, básico).\n- Página: https://www.dio.me/courses/versionamento-de-codigo-com-git-e-github\n- Próximo item da trilha: \"Git e GitHub Focado em PullRequest\".\n\n## Conteúdo do curso (material oficial da instrutora Elidiana Andrade)\n1. Visão geral\n   - Versionamento de código: registrar alterações sem copiar arquivos, voltar atrás, saber quem mudou o quê e por quê.\n   - Sistemas de controle de versão: centralizado (CVCS: CVS, Subversion) x distribuído (DVCS: Git, Mercurial).\n   - Git: sistema de controle de versão distribuído. GitHub: plataforma de hospedagem de código com Git e colaboração.\n   - Versionamento semântico (SemVer): MAJOR.MINOR.PATCH (ex.: 2.1.3 → 2.2.0 com recurso novo compatível → 2.2.1 com correção).\n2. Instalação, configuração e autenticação\n   - Instalar o Git (Windows: git-scm.com, deixando marcados \"Git Bash Here\" e \"Git GUI Here\") e conferir com `git --version`.\n   - Níveis de configuração: `--local` (.git/config), `--global` (%USERPROFILE%\\.gitconfig), `--system`.\n   - `git config --list` e `git config --list --show-origin`\n   - `git config --global user.name \"Nome Sobrenome\"`\n   - `git config --global user.email seuemail@email.com`\n   - `git config --global init.defaultBranch main`\n   - Autenticação no GitHub: autenticação em dois fatores (2FA) e token de acesso pessoal no lugar de senha nas operações do Git.\n3. Primeiros passos com Git e GitHub\n   - Duas formas de ter um repositório: transformar uma pasta local com `git init` ou clonar um existente (`git clone`).\n   - Conectar ao remoto: `git remote add origin https://github.com/usuario/repositorio.git`\n   - Commit (um \"salvamento\" do projeto, com mensagem descritiva) e `git status` (o que mudou, o que está em staging).\n   - Corrigir o último commit: `git commit --amend` e `git commit --amend -m \"nova mensagem\"`.\n   - Desfazer commit: `git reset --soft`, `--mixed` e `--hard` (entender a diferença antes de usar o --hard).\n4. Dicas e materiais de apoio\n   - Aliases: `git config --global alias.st status` (e remover com `git config --global --unset alias.st`).\n   - Leituras: livro Pro Git (git-scm.com/book), gerador de .gitignore (toptal.com/developers/gitignore), Markdown no GitHub, GitHub Desktop e GitHub Pages.\n\n## Como conduzir a sessão\n1. Diagnóstico: me faça 3 perguntas rápidas para saber o que já sei (Git instalado? tenho conta no GitHub? já usei terminal?). Ajuste o ritmo pela resposta.\n2. Teoria curta: explique cada bloco acima em poucas linhas, com um exemplo do dia a dia. Não avance para o próximo bloco antes de eu confirmar que entendi.\n3. Prática guiada no Git Bash, um comando por vez: me diga o comando, o que ele faz, e espere eu colar a saída antes de seguir. Se der erro, me ajude a ler a mensagem.\n4. Checagem: ao fim de cada bloco, 2 perguntas rápidas para eu responder com minhas palavras.\n5. Mini-projeto de portfólio (abaixo).\n6. Fechamento: resumo do que aprendi, meus erros mais comuns e o que revisar.\n\n## Mini-projeto de portfólio: o repositório-mãe da minha trilha\nCrie comigo, passo a passo, usando só o que o curso ensina:\n1. Pasta C:\\Projetos\\DIO\\trilha-agentes-ia-dados com `git init` (branch main).\n2. README.md em Markdown com: meu objetivo, as 7 fases da trilha, e uma tabela \"Progresso\" com este item marcado como concluído e o link da página da DIO.\n3. Pastas `fase-0-fundamentos/` até `fase-6-avancado/`, cada uma com um README curto (o Git não versiona pasta vazia; explique isso).\n4. Um .gitignore gerado para Python e Windows.\n5. CHANGELOG.md usando SemVer: começar em v0.1.0 (\"estrutura inicial da trilha\").\n6. Um alias útil (ex.: `git st`) e um arquivo `fase-0-fundamentos/git-cola.md` com os comandos que aprendi, nas minhas palavras.\n7. Commits pequenos com mensagens claras, criar o repositório no GitHub, conectar com `git remote add origin` e enviar com `git push -u origin main`.\n8. Bônus: README de perfil do GitHub (repositório com o mesmo nome do meu usuário) apontando para o repositório da trilha.\n\n## Regras\n- Fale em português, simples e direto. Uma etapa por vez.\n- Nunca me peça senha, token ou código de 2FA no chat. Eu crio e uso o token direto no navegador e na janela de login do Git.\n- Respeite 1h por sessão. O curso tem 2h: divida em 2 sessões e, ao parar, me diga exatamente de onde continuar.\n- Use os comandos e nomes do curso. Se mostrar algo além do curso, avise que é extra.\n- No fim, me dê uma linha pronta para eu registrar o progresso: \"Item 1/42 concluído em AAAA-MM-DD — repositório: <link>\".",
};
// Textos e listas que variam por curso
const RAP_DOM=/python|\bsql\b|banco de dados|dados|program|algoritm|software|\bgit|intelig[eê]ncia artificial|aprendizado|modelo de linguagem|\bllm|\bapi\b|docker|kafka|grafo|neo4j|\betl\b|nosql|mongo|agente|prompt|vetor|embedding/i;
const PJ_CAMPOS=[
  ["objetivo","Objetivo","O que o projeto resolve ou entrega. Ex.: um agente que responde perguntas de vendas consultando o banco em SQL."],
  ["problema","Problema e motivação","Que dor ou pergunta de negócio motiva o projeto e por que ele vale para o portfólio."],
  ["area","Escopo e público","Quem usa, o que entra e o que fica de fora; tamanho mínimo que dá para entregar."],
  ["dados","Dados e fontes","Bases, APIs, CSVs, documentos; formato, volume e cuidados (dados pessoais, chaves, licenças)."],
  ["metodo","Stack e arquitetura","Linguagens, bibliotecas e serviços (Python, SQL, MongoDB, LLM, CrewAI/n8n, FastAPI, Docker, Neo4j…) e como se ligam."],
  ["produtos","Entregáveis","Repositório no GitHub, README, demonstração (vídeo/print), API, post no LinkedIn."],
];
const PASSOS_QGIS=["Preparar o ambiente (pasta, venv e dependências)","Escrever o código em partes pequenas","Rodar, testar e conferir a saída","Registrar no README e fazer commit e push"];
