/* Conteúdo e comportamento compartilhados pelas versões do portfólio de Klaus Britto. */
(function(){
const L=(pt,en)=>`<span data-l="pt">${pt}</span><span data-l="en">${en===undefined?pt:en}</span>`;
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));

const CASES=[
 {id:'gta',file:'GTA-Case-Study-Klaus-Britto.html',img:'img/cover-gta.webp',color:'#7000bd',
  name:'GTA — Global Technician App',client:['TKE','TKE'],year:'2024–2025',
  tags:['Mobile · Discovery · Testes com usuários','Mobile · Discovery · User testing'],
  outcome:['Adoção de 0,2% para 10–20% entre 65 mil técnicos em 6 meses','Adoption up from 0.2% to 10–20% of 65,000 technicians in 6 months'],
  sum:['App de campo para provisionamento, manutenção e conexão de elevadores, usado por técnicos em 6 territórios. Conduzi o primeiro mapeamento completo da jornada do técnico, com entrevistas na Espanha, Alemanha, EUA e Brasil.','Field app for provisioning, maintenance and elevator connectivity, used by technicians across 6 territories. I led the first end-to-end mapping of the technician journey, with interviews in Spain, Germany, the US and Brazil.'],
  kpi:['De 0,2% para 10–20%','From 0.2% to 10–20%'],kpiL:['de adoção entre 65 mil técnicos em 6 meses','adoption among 65,000 technicians in 6 months']},
 {id:'turn2c',file:'Turn2C-Design-System-Case-Study-Klaus-Britto.html',img:'img/cover-turn2c.webp',color:'#ff6600',
  name:'Turn2C Design System',client:['Turn2C','Turn2C'],year:'2026',
  tags:['Design System · ERP · IA','Design System · ERP · AI'],
  outcome:['678 componentes documentados em um DS em evolução','678 documented components in an evolving DS'],
  sum:['Como componentes isolados do ERP Turn2C se tornaram uma biblioteca documentada: os padrões foram definidos manualmente e a IA (Claude via MCP) apoiou sua aplicação em escala.',"How the Turn2C ERP's isolated components became a documented library: the standards were defined by hand, and AI (Claude via MCP) supported applying them at scale."],
  kpi:['678 componentes e 184 variáveis','678 components and 184 variables'],kpiL:['implementados em 1 mês','implemented in 1 month']},
 {id:'risk',file:'AI-Adaptation-Case-Study-Klaus-Britto.html',img:'img/cover-risk.webp',color:'#1a6b45',
  name:['Análise de risco com AI','AI risk analysis'],client:['Varejo · consultoria','Retail · consulting'],year:'',
  tags:['Produto com IA · Fluxo de decisão','AI product · Decision flow'],
  outcome:['Uma IA que investiga, recomenda e deixa a decisão com a equipe','An AI that investigates, recommends and leaves the call to the team'],
  sum:['Estudo de adequação para um produto de gestão de riscos em estoque: de um agente que só tirava dúvidas a um agente integrado ao fluxo de decisão, sempre com revisão humana.','Realignment study for an inventory risk product: from an agent that only answered questions to one built into the decision flow, always with human review.'],
  kpi:['Estudo com entrega de valor real','A study that delivered real value'],kpiL:['','']},
 {id:'crm',file:'CRM-Facil-Case-Study-Klaus-Britto.html',img:'img/cover-crm.webp',color:'#0271bc',
  name:'CRM-Fácil',client:['Paschoalotto','Paschoalotto'],year:'2021–2022',
  tags:['Web · Fintech · Call center','Web · Fintech · Call center'],
  outcome:['Encerramento de chamada de 5–6 min para até 2 min, para mais de 10 mil atendentes','Call wrap-up cut from 5–6 min to up to 2 min, for 10,000+ agents'],
  sum:['Novo CRM web para uma das maiores recuperadoras de crédito da América Latina, com negociação customizável e dentro da LGPD.','A new web CRM for one of Latin America\'s largest credit recovery companies, with customizable negotiation, compliant with the LGPD.'],
  kpi:['−50%','−50%'],kpiL:['no tempo de encerramento do atendimento','in call wrap-up time']}
];

const QUOTES=[
 {name:'Levent Gözüyasli',ini:'LG',role:['Team Lead Digital Service Applications · TKE','Team Lead Digital Service Applications · TKE'],url:'https://www.linkedin.com/in/levent-gzy/',
  text:["Tive o prazer de trabalhar com o Klaus, que demonstrou de forma consistente uma expertise notável como Designer UI/UX. Suas contribuições ajudaram a elevar a experiência do usuário e o apelo visual do nosso produto. O Klaus reúne uma ótima combinação de criatividade e conhecimento técnico, que aplicou para entregar um trabalho excelente. Seus designs uniam limpeza visual e funcionalidade, garantindo aos nossos usuários uma experiência intuitiva e fluida. Ele tem um olhar atento aos detalhes e um profundo entendimento dos princípios de design centrado no usuário, que usou para criar interfaces envolventes e fáceis de navegar.","I had the pleasure of working with Klaus, where he consistently demonstrated remarkable expertise as a UI/UX Designer. His contributions helped to elevate our product's user experience and visual appeal. Klaus holds a great combination of creativity and technical expertise, which he applied to deliver excellent work. His designs combined visual cleanliness with functionality, ensuring that our users had an intuitive and seamless experience. He has a keen eye for detail and a deep understanding of user-centered design principles, which he leveraged to create interfaces that were both engaging and easy to navigate."],
  note:['Traduzido do depoimento original em inglês.','Original testimonial in English.']},
 {name:'Simone Laborda Cardia',ini:'SC',role:['Ex-gerente de Tecnologia e Inovação · Paschoalotto','Former Technology & Innovation Manager · Paschoalotto'],url:'https://www.linkedin.com/in/simone-laborda-cardia/',
  text:['Recomendo muito o Klaus como um profissional excepcional de UX design. Durante o tempo em que trabalhamos juntos, ele sempre trouxe ideias novas e soluções inovadoras, perfeitamente alinhadas às necessidades do cliente. Ele tem uma capacidade notável de identificar pontos de dor e propor as melhores soluções para resolvê-los. O Klaus é, de fato, um profissional de nível sênior, capaz de liderar e fortalecer o time de UX. Seu comprometimento e trabalho em equipe são excelentes, e ele mantém ótimos relacionamentos interpessoais. Além disso, demonstra um entendimento apurado das necessidades do negócio, oferecendo soluções muito relevantes e inovadoras.',
   'I highly recommend Klaus as an exceptional UX design professional. During our time working together, he consistently brought fresh ideas and innovative solutions perfectly aligned with client needs. He has a remarkable ability to identify pain points and propose the best solutions to address them. Klaus is truly a senior-level professional, capable of leading and empowering the UX team. His commitment and teamwork skills are outstanding, and he maintains excellent interpersonal relationships. Additionally, Klaus demonstrates a sharp understanding of business needs, offering highly relevant and innovative solutions.'],
  note:['Depoimento original em português.','Translated from the original testimonial in Portuguese.']}
];

const ABOUT=[
 ['Sou Klaus Britto, Especialista UX/UI e Designer de Produto. Desenho experiências digitais intuitivas e de impacto, com processos centrados em pessoas — do discovery à implementação.',"I'm Klaus Britto, a UX/UI Specialist and Product Designer. I design intuitive, impactful digital experiences through people-centered processes — from discovery to implementation."],
 ['Contribuo com o desenvolvimento de produtos, atuo em Discovery e concepção de software desde a base: implementação de processos, treinamento e liderança de equipes, lógica de programação e estratégia de marketing. Já prestei consultoria e desenvolvi negócios digitais em fintech, fitness, telecom, saúde, varejo, redes sociais e startups.',"I contribute to product development and work on Discovery and software conception from the ground up: process implementation, team training and leadership, programming logic and marketing strategy. I've consulted for and built digital businesses in fintech, fitness, telecom, healthcare, retail, social networks and startups."],
 ['Minha trajetória anterior como diretor de arte e criação, em design gráfico, desenvolvimento de marca e consultoria de branding, me ajuda a ligar design e estratégia para criar produtos apaixonantes. O conhecimento em HTML5, CSS3 e JavaScript facilita a colaboração com as equipes de desenvolvimento. Penso sempre como empreendedor: busco estratégias de negócio viáveis para os produtos que desenvolvo.','My previous career as an Art and Creative Director, in graphic design, brand development and branding consultancy, helps me bridge design and strategy to create products people love. Knowledge of HTML5, CSS3 and JavaScript makes collaboration with development teams easier. I always think like an entrepreneur, looking for viable business strategies for the products I build.']
];
const PILLARS=[
 {t:['Especialista UX/UI','UX/UI expert'],d:['Design Centrado no Humano, Design Thinking e discovery aplicados com precisão. Ampla experiência em UI e gestão de Design Systems, com consistência, escala e eficiência.','Human-Centered Design, Design Thinking and discovery applied with precision. Extensive experience in UI design and managing Design Systems for consistency, scalability and efficiency.']},
 {t:['Direção de arte e criação','Art & creative direction'],d:['Já atuei como diretor de arte e criação, liderando projetos de impacto para marcas como Volkswagen, Michelin e Petrobras.',"I've worked as an Art and Creative Director, leading impactful projects for brands like Volkswagen, Michelin and Petrobras."]},
 {t:['Liderança de design','Design team leadership'],d:['Estruturo e desenvolvo times e talentos de design, integro equipes multidisciplinares e mantenho o processo alinhado ao negócio e aos usuários.','I structure and grow design teams and talent, integrate multidisciplinary teams and keep the process aligned with business and user needs.']}
];
const SKILLS=[['UX/UI e Produto','UX/UI & Product'],['Liderança de times','Team leadership'],['Discovery e concepção','Discovery & conception'],['Design System','Design System'],['Branding e design gráfico','Branding & graphic design'],['HTML5 · CSS3 · JavaScript','HTML5 · CSS3 · JavaScript'],['Estratégia de negócio','Business strategy']];
const TOOLS=['Figma','FigJam','Miro','Hotjar','Jira','Confluence','Photoshop','Illustrator','Adobe XD','Sketch','InVision','Figma AI','Claude AI · MCP','ChatGPT','HTML · CSS · JS'];
const BRANDS=['TKE','Paschoalotto','Turn2C','Volkswagen','Michelin','Petrobras'];
const INDUSTRIES=[['Fintech'],['Fitness'],['Telecom'],['Saúde','Medical'],['Redes sociais','Social networks'],['Startups']];
const CONTACT={email:'klausbritto@gmail.com',linkedin:'https://www.linkedin.com/in/klausbritto',behance:'https://www.behance.net/klausbritto'};

const root=document.documentElement;
const t=(pt,en)=>root.dataset.lang==='en'?en:pt;
let tb;
function toast(m){if(!tb){tb=document.createElement('div');tb.className='kb-toast';tb.setAttribute('role','status');document.body.appendChild(tb)}tb.textContent=m;tb.classList.add('on');clearTimeout(tb._t);tb._t=setTimeout(()=>tb.classList.remove('on'),3200)}
function setLang(l){root.dataset.lang=l;root.lang=l==='en'?'en':'pt-BR';document.querySelectorAll('[data-setlang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.setlang===l));try{localStorage.setItem('kb-lang',l)}catch(e){}document.dispatchEvent(new CustomEvent('kb:lang',{detail:l}))}
function initLang(){let s=null;try{s=localStorage.getItem('kb-lang')}catch(e){}setLang(s||((navigator.language||'pt').toLowerCase().startsWith('pt')?'pt':'en'));document.addEventListener('click',e=>{const b=e.target.closest('[data-setlang]');if(b)setLang(b.dataset.setlang)})}

let dls=null;const inFrame=window.self!==window.top;
if(window.claude&&typeof window.claude.use==='function'){window.claude.use('downloads').then(d=>{dls=d}).catch(()=>{})}
function initDownloads(){
 document.addEventListener('click',async e=>{
  const a=e.target.closest('a[data-dl]');if(!a)return;
  if(!dls&&!inFrame)return;
  e.preventDefault();
  if(!dls){toast(t('Download indisponível nesta visualização. Abra o case e salve a página (Ctrl/Cmd + S).','Download unavailable in this view. Open the case and save the page (Ctrl/Cmd + S).'));return}
  try{const r=await fetch(a.getAttribute('href'));if(!r.ok)throw 0;await dls.save({filename:a.dataset.dl,data:await r.blob()});toast(t('Arquivo salvo.','File saved.'))}
  catch(err){if(err&&err.code==='declined')return;toast(t('Não foi possível baixar agora. Tente de novo.','Could not download right now. Please try again.'))}
 });
 document.addEventListener('click',async e=>{const b=e.target.closest('[data-copy]');if(!b)return;try{await navigator.clipboard.writeText(b.dataset.copy);toast(t('E-mail copiado.','Email copied.'))}catch(err){toast(b.dataset.copy)}});
}
const caseLinks=(c,cls)=>`<a class="${cls[0]}" href="cases/ver/${c.file}" target="_blank" rel="noopener" data-umami-event="Abrir case" data-umami-event-case="${c.id}">${L('Abrir case','Open case')} ↗</a><a class="${cls[1]}" href="cases/${c.file}" download="${c.file}" data-dl="${c.file}" data-umami-event="Baixar case" data-umami-event-case="${c.id}">${L('Baixar HTML','Download HTML')} ↓</a>`;

window.KB={L,esc,CASES,QUOTES,ABOUT,PILLARS,SKILLS,TOOLS,BRANDS,INDUSTRIES,CONTACT,t,toast,setLang,initLang,initDownloads,caseLinks};
})();
