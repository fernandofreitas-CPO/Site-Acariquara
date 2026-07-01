export const SITE_URL = 'https://www.acariquaratech.com';
export const INSTAGRAM_URL = 'https://www.instagram.com/acariquaratech/';
export const SITE_UPDATED_AT = '2026-07-01';

export const serviceLinks = [
  ['/servicos/software-sob-medida/', 'Software sob medida'],
  ['/servicos/inteligencia-artificial/', 'Inteligência artificial'],
  ['/servicos/automacao-empresarial/', 'Automação empresarial'],
  ['/servicos/dashboards-analytics/', 'Dashboards e analytics'],
  ['/servicos/sites/', 'Sites e landing pages'],
];

export const caseLinks = [
  ['/cases/estacionamento-prata/', 'Estacionamento Prata'],
  ['/cases/qi-militar/', 'Qi Militar'],
  ['/cases/barber-pro/', 'Barber Pro'],
];

export const pages = {
  '/servicos/software-sob-medida/': {
    type: 'service',
    serviceType: 'Desenvolvimento de software sob medida',
    eyebrow: 'Serviços',
    title: 'Software sob medida para empresas em Manaus',
    description: 'Desenvolvemos sistemas web, desktop e integrações sob medida para digitalizar operações, centralizar dados e reduzir retrabalho empresarial.',
    intro: 'Projetamos software a partir do processo real da empresa. O trabalho começa pelo diagnóstico da operação e termina com uma solução documentada, implantada e preparada para evoluir.',
    sections: [
      { title: 'Quando faz sentido', text: 'Software sob medida é indicado quando planilhas, ferramentas isoladas ou um SaaS genérico não atendem às regras, integrações e controles da operação.', items: ['Sistemas internos e portais empresariais', 'Integrações com APIs, ERPs, CRMs e pagamentos', 'Aplicações web e desktop', 'Modernização de sistemas existentes'] },
      { title: 'Como desenvolvemos', text: 'Mapeamos usuários, dados, regras e riscos antes de definir a arquitetura. O projeto avança em entregas verificáveis, com validação das áreas responsáveis.', items: ['Diagnóstico e definição de escopo', 'Protótipo dos fluxos críticos', 'Desenvolvimento e testes', 'Implantação, documentação e evolução'] },
    ],
    related: caseLinks.slice(0, 2),
  },
  '/servicos/inteligencia-artificial/': {
    type: 'service',
    serviceType: 'Inteligência artificial para empresas',
    eyebrow: 'Serviços',
    title: 'Inteligência artificial e agentes de IA para empresas',
    description: 'Criamos agentes de IA, busca em documentos e fluxos assistidos para empresas automatizarem tarefas com controle, contexto e supervisão humana.',
    intro: 'Aplicamos IA onde ela resolve uma tarefa concreta: consultar conhecimento interno, classificar solicitações, gerar rascunhos ou apoiar decisões. O projeto inclui limites, validação e rastreabilidade.',
    sections: [
      { title: 'Aplicações possíveis', text: 'A solução é desenhada para o contexto e os dados disponíveis, sem prometer autonomia irrestrita.', items: ['Assistentes conectados a documentos internos', 'Triagem e classificação de atendimentos', 'Extração e organização de informações', 'Agentes integrados a sistemas e APIs'] },
      { title: 'IA com responsabilidade', text: 'Definimos o que pode ser automatizado, quando uma pessoa precisa revisar e quais dados não devem entrar no modelo.', items: ['Avaliação de qualidade por casos de teste', 'Proteção de dados sensíveis', 'Registro de fontes e respostas', 'Monitoramento de custo e falhas'] },
    ],
    related: [['/servicos/automacao-empresarial/', 'Automação empresarial'], ['/contato/', 'Avaliar um caso de uso']],
  },
  '/servicos/automacao-empresarial/': {
    type: 'service',
    serviceType: 'Automação de processos empresariais',
    eyebrow: 'Serviços',
    title: 'Automação empresarial, CRM e WhatsApp em Manaus',
    description: 'Automatizamos processos empresariais, integrações, CRM e atendimento no WhatsApp para reduzir tarefas manuais e melhorar o fluxo de informação.',
    intro: 'Automação útil não é apenas disparar mensagens: é conectar etapas, dados e responsáveis com regras claras. Primeiro identificamos gargalos; depois automatizamos o que é repetitivo e mensurável.',
    sections: [
      { title: 'Processos que podem ser automatizados', text: 'Priorizamos rotinas de alto volume, regras estáveis e custo operacional visível.', items: ['Cadastro e atualização entre sistemas', 'Distribuição e acompanhamento de leads', 'Notificações e atendimento no WhatsApp', 'Aprovações, alertas e relatórios recorrentes'] },
      { title: 'O que medimos', text: 'A linha de base é definida antes da implantação para comparar o processo anterior e o novo fluxo.', items: ['Tempo por tarefa', 'Volume processado', 'Taxa de erro e retrabalho', 'Tempo de resposta e exceções'] },
    ],
    related: [['/insights/como-identificar-processos-para-automacao/', 'Guia de priorização'], ['/contato/', 'Solicitar diagnóstico']],
  },
  '/servicos/dashboards-analytics/': {
    type: 'service',
    serviceType: 'Dashboards e análise de dados',
    eyebrow: 'Serviços',
    title: 'Dashboards e análise de dados para empresas',
    description: 'Unificamos dados operacionais em dashboards e relatórios para acompanhar indicadores, encontrar desvios e apoiar decisões empresariais.',
    intro: 'Construímos painéis a partir de perguntas de negócio, não de gráficos decorativos. Cada indicador recebe definição, fonte, frequência de atualização e responsável.',
    sections: [
      { title: 'Entregas', text: 'O escopo pode partir de uma base existente ou incluir a integração das fontes.', items: ['Dashboards operacionais e executivos', 'Integração e tratamento de dados', 'Indicadores e alertas', 'Relatórios financeiros e de desempenho'] },
      { title: 'Confiabilidade', text: 'Documentamos regras de cálculo e tratamos permissões para que cada pessoa visualize apenas o necessário.', items: ['Dicionário de métricas', 'Validação com responsáveis', 'Controle de acesso', 'Monitoramento da atualização'] },
    ],
    related: [['/cases/estacionamento-prata/', 'Dashboard no Estacionamento Prata'], ['/contato/', 'Falar sobre dados']],
  },
  '/servicos/sites/': {
    type: 'service',
    serviceType: 'Desenvolvimento de sites e landing pages',
    eyebrow: 'Serviços',
    title: 'Sites institucionais e landing pages de alta performance',
    description: 'Criamos sites institucionais e landing pages rápidos, acessíveis e preparados para busca orgânica, campanhas e conversão.',
    intro: 'Sites públicos precisam comunicar a oferta para pessoas e mecanismos de busca. Entregamos arquitetura de informação, conteúdo, desenvolvimento e medição básica.',
    sections: [
      { title: 'Fundamentos da entrega', text: 'A estrutura técnica é tratada junto com mensagem, navegação e conversão.', items: ['HTML rastreável e metadados por página', 'Design responsivo e acessível', 'Performance e otimização de imagens', 'Analytics, formulários e integrações'] },
      { title: 'Tipos de projeto', text: 'O formato depende do objetivo e da quantidade de conteúdo necessária para responder à intenção do usuário.', items: ['Site institucional', 'Landing page de campanha', 'Página de produto ou serviço', 'Portal de conteúdo'] },
    ],
    related: [['/contato/', 'Solicitar orçamento'], ['/sobre/', 'Conhecer a equipe']],
  },
  '/cases/estacionamento-prata/': {
    eyebrow: 'Case · Mobilidade',
    title: 'Estacionamento Prata: gestão operacional e financeira',
    description: 'Conheça o sistema do Estacionamento Prata para entrada e saída de veículos, caixa, mensalistas, convênios, auditoria e emissão fiscal.',
    intro: 'A Acariquara Tech desenvolveu uma aplicação de gestão de estacionamento que reúne a operação de pátio e os controles administrativos em um único ambiente. Este case descreve funcionalidades observáveis no produto; resultados financeiros não foram publicados por falta de dados autorizados.',
    image: '/estacionamento9.jpeg',
    imageWebp: '/estacionamento-prata-dashboard.webp',
    imageWidth: 1033,
    imageHeight: 836,
    imageAlt: 'Dashboard financeiro do sistema Estacionamento Prata',
    sections: [
      { title: 'Problema operacional', text: 'A operação exige registro rápido de veículos e, ao mesmo tempo, rastreabilidade de caixa, permissões e eventos. Informações isoladas dificultam conferência e gestão.' },
      { title: 'Solução entregue', text: 'O sistema centraliza entrada por placa, saída, mensalistas, empresas conveniadas, fechamento de caixa, movimento diário, relatórios e configuração fiscal.', items: ['Painel de operação e pátio', 'Caixa por forma de pagamento', 'Perfis de acesso', 'Histórico de notas e trilha de auditoria'] },
      { title: 'Arquitetura apresentada', text: 'A aplicação utiliza React na interface, Tauri/Rust no aplicativo e PostgreSQL para persistência. Os detalhes publicados evitam expor informações sensíveis da infraestrutura.' },
      { title: 'Como o resultado será comprovado', text: 'Indicadores de tempo de atendimento, divergências de caixa e retrabalho devem ser comparados com uma linha de base e período definidos pelo cliente antes de qualquer afirmação numérica.' },
    ],
    related: [['/servicos/software-sob-medida/', 'Software sob medida'], ['/servicos/dashboards-analytics/', 'Dashboards e analytics']],
    article: true,
    publishedAt: '2026-06-30',
  },
  '/cases/qi-militar/': {
    eyebrow: 'Case · Educação',
    title: 'Qi Militar: plataforma de estudos e avaliações',
    description: 'Case da plataforma Qi Militar com planos de estudo, disciplinas, conteúdos, simulados, missões e acompanhamento de desempenho.',
    intro: 'Qi Militar é o nome canônico adotado para a solução anteriormente apresentada no site como “Plataforma Militar”. O produto organiza a jornada de estudos, conteúdos e avaliações em uma experiência única.',
    image: '/Captura de tela de 2026-05-14 20-26-01.png',
    imageWebp: '/qi-militar-dashboard.webp',
    imageWidth: 1854,
    imageHeight: 965,
    imageAlt: 'Dashboard da plataforma educacional Qi Militar',
    sections: [
      { title: 'Contexto', text: 'Uma plataforma educacional precisa conectar planejamento, materiais, questões e progresso sem fragmentar a experiência do aluno.' },
      { title: 'Funcionalidades apresentadas', text: 'O portfólio demonstra módulos de plano de missões, disciplinas, conteúdo, fórum, banco de questões e acompanhamento da missão prioritária.', items: ['Planos e objetivos de estudo', 'Conteúdo organizado por disciplina', 'Simulados e banco de questões', 'Indicadores de progresso'] },
      { title: 'Tecnologia', text: 'A solução apresentada utiliza React, FastAPI, SQLAlchemy, autenticação JWT e PostgreSQL. Métricas de usuários ou aprendizagem serão publicadas somente quando houver período, fonte e autorização.' },
    ],
    related: [['/servicos/software-sob-medida/', 'Plataformas sob medida'], ['/servicos/dashboards-analytics/', 'Dashboards e analytics']],
    article: true,
    publishedAt: '2026-06-30',
  },
  '/cases/barber-pro/': {
    eyebrow: 'Case · Serviços',
    title: 'Barber Pro: agenda e gestão para barbearias',
    description: 'Conheça o escopo do Barber Pro, solução para organizar agenda, clientes, serviços e rotina operacional de barbearias.',
    intro: 'Barber Pro reúne os fluxos essenciais de uma barbearia em uma solução de gestão. O case é publicado sem números de desempenho porque ainda não há evidência autorizada com período e fonte.',
    sections: [
      { title: 'Problema', text: 'Agendamentos distribuídos entre mensagens e anotações tornam mais difícil acompanhar horários, histórico de clientes e ocupação da equipe.' },
      { title: 'Escopo da solução', text: 'O produto foi concebido para centralizar a rotina comercial e reduzir a troca manual de informações.', items: ['Agenda de profissionais', 'Cadastro e histórico de clientes', 'Catálogo de serviços', 'Visão da operação'] },
      { title: 'Próxima etapa de evidência', text: 'O case poderá receber métricas como redução de conflitos de agenda, taxa de comparecimento e tempo administrativo quando houver linha de base e consentimento para publicação.' },
    ],
    related: [['/servicos/software-sob-medida/', 'Software sob medida'], ['/servicos/automacao-empresarial/', 'Automação empresarial']],
    article: true,
    publishedAt: '2026-06-30',
  },
  '/sobre/': {
    eyebrow: 'Empresa',
    title: 'Acariquara Tech: tecnologia desenvolvida em Manaus',
    description: 'Conheça a Acariquara Tech, empresa de Manaus que desenvolve software sob medida, automação, inteligência artificial, dados e experiências digitais.',
    intro: 'A Acariquara Tech é uma empresa de tecnologia de Manaus que desenvolve software sob medida, automações e soluções de inteligência artificial para reduzir trabalho manual, integrar operações e melhorar decisões empresariais.',
    sections: [
      { title: 'O que fazemos', text: 'Unimos engenharia de software, produto e dados para resolver processos reais. Atendemos desde o diagnóstico até a implantação e evolução da solução.', items: serviceLinks.map(([, label]) => label) },
      { title: 'Equipe apresentada no site', text: 'O trabalho é conduzido por profissionais de arquitetura, backend, frontend, infraestrutura e operações: Breno Santos, Rafael Simões, Fernando Freitas e Thiago Simões.' },
      { title: 'Origem', text: 'A empresa atua a partir de Manaus, Amazonas. Dados de endereço físico não são publicados porque não foram confirmados para atendimento presencial.' },
    ],
    related: [['/contato/', 'Fale com a equipe'], ['/cases/estacionamento-prata/', 'Ver cases']],
  },
  '/contato/': {
    eyebrow: 'Contato',
    title: 'Fale com a Acariquara Tech',
    description: 'Converse com a equipe da Acariquara Tech em Manaus sobre software sob medida, inteligência artificial, automação, dashboards e sites.',
    intro: 'Descreva o processo, problema ou objetivo do projeto. A equipe avalia o contexto antes de sugerir tecnologia ou escopo.',
    sections: [
      { title: 'Canais', text: 'WhatsApp: +55 92 98429-2032 · E-mail: contato@acariquaratech.com', items: ['Informe a situação atual', 'Explique quem usa o processo', 'Indique sistemas que precisam ser integrados', 'Compartilhe prazo ou restrições relevantes'] },
      { title: 'Atendimento', text: 'A Acariquara Tech atende empresas em Manaus e projetos remotos. Prazos de resposta, início e suporte são definidos na proposta comercial; não há promessa pública de operação 24/7.' },
    ],
    related: serviceLinks.slice(0, 3),
  },
  '/insights/': {
    eyebrow: 'Insights',
    title: 'Guias sobre software, automação e inteligência artificial',
    description: 'Conteúdo da Acariquara Tech para empresas avaliarem software sob medida, automação de processos, dados e inteligência artificial.',
    intro: 'Publicamos critérios e métodos aplicados ao diagnóstico de projetos digitais. O objetivo é ajudar empresas a decidir o que automatizar, comprar ou desenvolver.',
    sections: [
      { title: 'Guias publicados', text: 'Conteúdo baseado em decisões comuns de projetos empresariais.', items: ['Como identificar processos que merecem automação', 'Software sob medida ou SaaS pronto: critérios de decisão', 'Como calcular o retorno da automação no WhatsApp'] },
    ],
    related: [
      ['/insights/como-identificar-processos-para-automacao/', 'Identificar processos para automação'],
      ['/insights/software-sob-medida-ou-saas/', 'Software sob medida ou SaaS'],
      ['/insights/roi-automacao-whatsapp/', 'ROI da automação no WhatsApp'],
    ],
  },
  '/insights/como-identificar-processos-para-automacao/': {
    eyebrow: 'Guia · Automação', title: 'Como identificar processos empresariais que merecem automação',
    description: 'Aprenda a priorizar processos para automação usando volume, repetição, regras, erros, tempo e impacto operacional.',
    intro: 'O melhor candidato à automação não é necessariamente o processo mais incômodo. É aquele com repetição, regras identificáveis e resultado que pode ser medido.',
    sections: [
      { title: '1. Registre a linha de base', text: 'Meça volume mensal, tempo por execução, pessoas envolvidas, erros e retrabalho. Sem linha de base, o ganho será apenas uma percepção.' },
      { title: '2. Verifique a estabilidade', text: 'Processos que mudam toda semana devem ser organizados antes de automatizados. Exceções precisam ser conhecidas e encaminhadas para uma pessoa.' },
      { title: '3. Priorize por impacto e viabilidade', text: 'Compare horas recuperadas, risco reduzido, qualidade do dado e esforço de integração. Comece por um fluxo delimitado e valide antes de expandir.' },
    ], related: [['/servicos/automacao-empresarial/', 'Serviço de automação'], ['/contato/', 'Solicitar diagnóstico']], article: true, publishedAt: '2026-06-30',
  },
  '/insights/software-sob-medida-ou-saas/': {
    eyebrow: 'Guia · Software', title: 'Software sob medida ou SaaS pronto: como decidir',
    description: 'Compare software sob medida e SaaS por aderência ao processo, implantação, integração, custo total, dados e evolução.',
    intro: 'SaaS costuma ser a melhor primeira opção quando o processo é comum e a ferramenta atende às regras essenciais. Software sob medida ganha sentido quando a diferença operacional é relevante.',
    sections: [
      { title: 'Escolha SaaS quando', text: 'A necessidade é padronizada, o tempo de implantação é decisivo e as integrações disponíveis atendem à operação.', items: ['Processo comum ao mercado', 'Orçamento inicial limitado', 'Configuração atende às regras', 'Portabilidade de dados aceitável'] },
      { title: 'Avalie software sob medida quando', text: 'A operação possui regras próprias, depende de várias integrações ou o custo de contornar a ferramenta cresce continuamente.', items: ['Fluxo é parte da vantagem competitiva', 'Sistemas atuais geram retrabalho', 'Controle de dados é requisito', 'Evolução precisa seguir a operação'] },
      { title: 'Compare custo total', text: 'Considere licenças, implantação, migração, integrações, treinamento, manutenção e custo de troca. A decisão não deve usar apenas o preço do primeiro mês.' },
    ], related: [['/servicos/software-sob-medida/', 'Software sob medida'], ['/contato/', 'Avaliar o cenário']], article: true, publishedAt: '2026-06-30',
  },
  '/insights/roi-automacao-whatsapp/': {
    eyebrow: 'Guia · Atendimento', title: 'Como calcular o retorno da automação no WhatsApp',
    description: 'Método prático para estimar o retorno de automações no WhatsApp com volume, tempo, custo, conversão e qualidade.',
    intro: 'Automação de atendimento deve ser avaliada pelo resultado do processo, não pelo número de mensagens enviadas. Comece com dados do atendimento atual.',
    sections: [
      { title: 'Defina o cenário atual', text: 'Registre conversas por mês, tempo médio por tipo, custo da equipe, tempo de primeira resposta, abandono e conversão.' },
      { title: 'Calcule o benefício', text: 'Some horas recuperadas, contatos atendidos fora da fila e erros evitados. Separe ganho comprovado de hipótese de aumento de receita.' },
      { title: 'Subtraia o custo completo', text: 'Inclua implantação, plataforma, mensagens, manutenção, revisão humana e integração. ROI = (benefício líquido ÷ custo total) × 100 para o período definido.' },
      { title: 'Proteja a experiência', text: 'Ofereça saída para atendimento humano, identifique o canal automatizado e monitore respostas sem solução. Automação que aumenta frustração não cria retorno sustentável.' },
    ], related: [['/servicos/automacao-empresarial/', 'Automação empresarial'], ['/contato/', 'Falar com a equipe']], article: true, publishedAt: '2026-06-30',
  },
  '/privacidade/': {
    eyebrow: 'Legal',
    title: 'Política de privacidade',
    description: 'Saiba como a Acariquara Tech trata dados enviados pelos canais de contato e recursos de acesso do site.',
    intro: 'Esta política descreve, em linguagem direta, quais dados podem ser tratados ao usar o site e como solicitar informações, correção ou exclusão.',
    sections: [
      { title: 'Dados que você fornece', text: 'Podemos receber nome, telefone, e-mail, empresa e informações do projeto quando você inicia uma conversa por WhatsApp, e-mail ou cria uma conta. Evite enviar dados sensíveis sem necessidade.' },
      { title: 'Finalidades', text: 'Usamos os dados para responder contatos, avaliar solicitações, preparar propostas, manter a segurança do acesso e cumprir obrigações relacionadas a uma contratação.' },
      { title: 'Serviços e compartilhamento', text: 'Dados podem ser processados por provedores essenciais de hospedagem, autenticação, e-mail e comunicação. Não comercializamos dados pessoais.' },
      { title: 'Armazenamento e segurança', text: 'Mantemos informações pelo período necessário ao atendimento, à segurança e a obrigações aplicáveis. Adotamos controles proporcionais ao risco, embora nenhum sistema seja totalmente imune a incidentes.' },
      { title: 'Seus direitos e contato', text: 'Para confirmar tratamento, corrigir dados ou solicitar exclusão, escreva para contato@acariquaratech.com. A solicitação poderá exigir confirmação de identidade.' },
      { title: 'Cookies e atualizações', text: 'O site pode usar armazenamento estritamente necessário para sessão e preferências. Caso ferramentas opcionais de medição sejam ativadas, esta política e os controles de consentimento serão atualizados.' },
    ],
    related: [['/termos/', 'Termos de uso'], ['/contato/', 'Entrar em contato']],
  },
  '/termos/': {
    eyebrow: 'Legal',
    title: 'Termos de uso',
    description: 'Condições para uso do site, dos materiais e dos canais digitais da Acariquara Tech.',
    intro: 'Ao navegar neste site, você concorda em utilizá-lo de forma lícita e reconhece que propostas, prazos e responsabilidades de projetos são definidos em instrumento próprio.',
    sections: [
      { title: 'Finalidade do site', text: 'O conteúdo apresenta serviços, projetos e materiais informativos. Ele não constitui proposta comercial definitiva, garantia de resultado ou aconselhamento jurídico, financeiro ou de segurança.' },
      { title: 'Contratação de serviços', text: 'Escopo, preço, prazo, suporte, propriedade intelectual e responsabilidades serão definidos em proposta ou contrato específico entre as partes.' },
      { title: 'Propriedade intelectual', text: 'Marca, textos, interfaces e materiais próprios não podem ser copiados ou explorados comercialmente sem autorização. Marcas e imagens de terceiros pertencem aos respectivos titulares.' },
      { title: 'Uso aceitável', text: 'Não é permitido tentar interromper o site, contornar controles de acesso, explorar vulnerabilidades ou usar os canais para fraude, spam ou atividades ilegais.' },
      { title: 'Disponibilidade e links externos', text: 'O site pode passar por alterações ou indisponibilidade. Links para WhatsApp, Instagram e outros serviços seguem também as regras dessas plataformas.' },
      { title: 'Contato e revisões', text: 'Dúvidas podem ser enviadas para contato@acariquaratech.com. Estes termos podem ser atualizados para refletir mudanças do site ou dos serviços.' },
    ],
    related: [['/privacidade/', 'Política de privacidade'], ['/contato/', 'Entrar em contato']],
  },
};

Object.values(pages).forEach((page) => {
  page.updatedAt ||= SITE_UPDATED_AT;
});

export const homeSeo = {
  title: 'Acariquara Tech | Software sob medida, IA e automação em Manaus',
  description: 'Desenvolvemos sistemas sob medida, agentes de IA, automações e dashboards para empresas ganharem eficiência, controle e escala. Fale com a equipe em Manaus.',
};
