/**
 * Single Source of Truth — Renato Braga de Andrade
 *
 * All media paths point to `./assets/img/...` (case-sensitive for GitHub Pages).
 *
 * HOW TO ADD YOUR TWO UPCOMING PROJECTS:
 * Scroll to the `NEW PROJECT TEMPLATES` comment inside `projects` below,
 * copy one object, uncomment it, fill in `en`/`pt` text and asset paths, and save.
 * You never need to edit `index.html`.
 */
window.SITE_DATA = {
    config: {
        email: 'rbdeandrade@gmail.com',
        // Optional: paste a Formspree endpoint (e.g. "https://formspree.io/f/xxxxxx")
        // to send contact form submissions directly. Leave empty "" for safe mailto fallback.
        contactEndpoint: '',
        // Hero background slideshow (respects prefers-reduced-motion)
        heroImages: [
            './assets/img/hero0.jpg',
            './assets/img/hero1.jpg',
            './assets/img/hero2.jpg',
            './assets/img/hero3.jpg',
            './assets/img/hero4.jpg',
            './assets/img/hero5.jpg'
        ],
        heroIntervalMs: 6500
    },

    researchTopics: [
        {
            title: {
                en: 'AI & Recruitment Equity',
                pt: 'IA e Equidade no Recrutamento'
            },
            body: {
                en: 'Doctoral focus examining automated screening, algorithmic ranking, and how AI-assisted hiring tools affect immigrant applicants navigating the Portuguese labor market.',
                pt: 'Foco doutoral centrado na triagem automatizada, ordenação algorítmica e nos efeitos das ferramentas de contratação assistidas por IA sobre candidatos imigrantes em Portugal.'
            }
        },
        {
            title: {
                en: 'Trust & Safety · Responsible AI',
                pt: 'Trust & Safety · IA Responsável'
            },
            body: {
                en: 'Connecting operational platform-safety awareness with human-in-the-loop oversight, explainability, and risk mitigation across digital decision-making workflows.',
                pt: 'Ligação entre a prática operacional em segurança de plataformas, supervisão humana, explicabilidade e mitigação de risco em fluxos digitais.'
            }
        },
        {
            title: {
                en: 'Service Design & Accessibility',
                pt: 'Design de Serviços e Acessibilidade'
            },
            body: {
                en: 'Applying participatory research, qualitative interviews, Design for All, and Lean Thinking to improve public services, civic interfaces, and urban navigation.',
                pt: 'Aplicação de investigação participativa, entrevistas qualitativas, Design for All e Lean Thinking para melhorar serviços públicos, interfaces cívicas e mobilidade urbana.'
            }
        }
    ],

    fieldwork: [
        {
            title: { en: 'Inclusion of People with Disabilities in Ireland', pt: 'Inclusão de Pessoas com Deficiência na Irlanda' },
            detail: { en: 'Field and policy-based research conducted during the CAPES exchange at Maynooth University, Ireland.', pt: 'Investigação de campo e análise de políticas realizada durante o intercâmbio CAPES na Maynooth University, Irlanda.' }
        },
        {
            title: { en: 'Peace Lines & Conflict Resolution', pt: 'Peace Lines e Resolução de Conflitos' },
            detail: { en: 'Field study examining spatial divisions and community reconciliation in divided neighborhoods of Northern Ireland.', pt: 'Estudo de campo sobre divisões espaciais e reconciliação comunitária na Irlanda do Norte.' }
        },
        {
            title: { en: 'Service Design in Public Health (SUS)', pt: 'Design de Serviços na Saúde Pública (SUS)' },
            detail: { en: 'Master’s thesis (ESDI/UERJ) applying Lean Thinking to primary public healthcare services in Brazil.', pt: 'Dissertação de mestrado (ESDI/UERJ) aplicando Lean Thinking aos cuidados primários de saúde pública no Brasil.' }
        },
        {
            title: { en: 'Design for Urban Accessibility (AccessCity)', pt: 'Design para a Acessibilidade Urbana (AccessCity)' },
            detail: { en: 'Undergraduate field research and symposium presentations at NDesign and Interdesigners events in Brazil.', pt: 'Investigação de campo e apresentações nos encontros NDesign e Interdesigners no Brasil.' }
        }
    ],

    projects: [
        // ===================================================================
        // NEW PROJECT TEMPLATES — uncomment & customize when ready to publish
        // ===================================================================
        /*
        {
            id: 'upcoming-project-1',
            category: 'research', // 'research' | 'ar' | 'mobile' | 'web'
            coverClass: 'cover-civic',
            mark: 'P1',
            thumb: '',   // Lightweight card image, e.g. './assets/img/project-1-thumb.jpg'
            image: '',   // Full cover in modal, e.g. './assets/img/portfolio/project-1.png'
            logo: '',    // Optional project logo shown inside modal
            gallery: [], // Optional array of { src: './assets/img/...', alt: { en: '...', pt: '...' } }
            year: '2026',
            badge: { en: 'New', pt: 'Novo' },
            title: { en: 'Upcoming Project Title 1', pt: 'Título do Projeto 1' },
            roles: { en: 'Researcher · Designer', pt: 'Investigador · Designer' },
            shortDesc: { en: 'Short 1–2 sentence overview.', pt: 'Breve resumo de 1–2 frases.' },
            details: {
                context: { en: 'Problem and motivation.', pt: 'Problema e motivação.' },
                methodology: { en: 'Research or design process.', pt: 'Processo de investigação ou design.' },
                technology: { en: 'Tools and stack.', pt: 'Ferramentas e tecnologias.' },
                outcome: { en: 'Key result or deliverable.', pt: 'Principal resultado ou entrega.' }
            },
            tags: ['Tag 1', 'Tag 2'],
            links: { website: '', github: '' }
        },
        */

        // 1. Project C.A.I.S. (no image yet — uses .cover-civic typographic fallback)
        {
            id: 'project-cais',
            category: 'research',
            coverClass: 'cover-civic',
            mark: 'C.A.I.S.',
            thumb: './assets/img/projectcais/projectcais1.png',
            image: './assets/img/projectcais/projectcais1.png',
            logo: '',
            gallery: [{ src: './assets/img/projectcais/projectcais1.png', alt: { en: 'Project C.A.I.S. image 1', pt: 'Imagem do Projeto C.A.I.S. 1' } },
                { src: './assets/img/projectcais/projectcais2.png', alt: { en: 'Project C.A.I.S. image 2', pt: 'Imagem do Projeto C.A.I.S. 2' } }],
            year: '2025–2026',
            badge: { en: 'Doctoral Research', pt: 'Investigação Doutoral' },
            title: { en: 'Project C.A.I.S.', pt: 'Projeto C.A.I.S.' },
            roles: { en: 'Lead Researcher · Service & UX Designer', pt: 'Investigador Principal · Designer de Serviços e UX' },
            shortDesc: {
                en: 'Doctoral research initiative (NOVA FCSH) combating algorithmic inequality in selection — helping jobseekers identify scam job posts, evaluate company fairness, and optimize resumes for ATS.',
                pt: 'Iniciativa de investigação doutoral (NOVA FCSH) para combater a desigualdade algorítmica na seleção — apoiando candidatos a identificar ofertas fraudulentas, avaliar equidade empresarial e otimizar currículos para ATS.'
            },
            details: {
                context: {
                    en: 'Automated screening and ranking workflows increasingly mediate job access, creating opaque barriers for immigrant and underrepresented candidates.',
                    pt: 'Fluxos automatizados de triagem e classificação mediam cada vez mais o acesso ao emprego, gerando barreiras opacas para candidatos imigrantes e grupos sub-representados.'
                },
                methodology: {
                    en: 'Qualitative interviews, participatory design workshops, GDPR-by-design safeguards, and human-in-the-loop oversight patterns aligned with doctoral fieldwork in Lisbon.',
                    pt: 'Entrevistas qualitativas, oficinas de codesign, salvaguardas de privacidade desde a conceção e modelos de supervisão humana alinhados com o trabalho de campo em Lisboa.'
                },
                technology: {
                    en: 'AI ethics frameworks, qualitative coding, web prototyping, and plain-language interface patterns.',
                    pt: 'Quadro de ética em IA, análise qualitativa, prototipagem web e padrões de linguagem clara.'
                },
                outcome: {
                    en: 'Active research platform anchoring doctoral outputs and open discussions on fairer hiring workflows.',
                    pt: 'Plataforma ativa de investigação que enquadra resultados de doutoramento e debate sobre processos de recrutamento mais justos.'
                }
            },
            tags: ['Ethical AI', 'Recruitment', 'Migration', 'PhD'],
            links: { website: 'https://projectcais.org/', github: '' }
        },

        // 2. EDP Vision (originally project5.html — EDP University Challenge 2019 Finalist)
        {
            id: 'edp-vision',
            category: 'ar',
            coverClass: 'cover-ar',
            mark: 'EDP Vision',
            thumb: './assets/img/edp2019thumb.jpg',
            image: './assets/img/portfolio/edp.png',
            logo: './assets/img/edpvision/edpvisionlogo.png',
            gallery: [
                { src: './assets/img/edpvision/edpbanner.jpg', alt: { en: 'EDP Vision project banner', pt: 'Banner do projeto EDP Vision' } },
                { src: './assets/img/edpvision/edpfinalist.jpg', alt: { en: 'EDP University Challenge finalist presentation', pt: 'Apresentação finalista no EDP University Challenge' } },
                { src: './assets/img/edpvision/edpprocess.png', alt: { en: 'EDP Vision design process overview', pt: 'Processo de design do EDP Vision' } },
                { src: './assets/img/edpvision/edpproto1.jpg', alt: { en: 'EDP Vision prototype screen 1', pt: 'Protótipo EDP Vision 1' } },
                { src: './assets/img/edpvision/edpproto2.jpg', alt: { en: 'EDP Vision prototype screen 2', pt: 'Protótipo EDP Vision 2' } },
                { src: './assets/img/edpvision/edpvr.jpg', alt: { en: 'EDP Vision VR store experience', pt: 'Experiência de loja em RV do EDP Vision' } },
                { src: './assets/img/edpvision/technologies.jpg', alt: { en: 'Technologies used in EDP Vision', pt: 'Tecnologias utilizadas no EDP Vision' } },
                { src: './assets/img/edpvision/testqrcode.jpg', alt: { en: 'WebAR test QR code for EDP Vision', pt: 'Código QR de teste WebAR do EDP Vision' } }
                // 18.3 MB GIF — convert to compressed MP4/WebM before enabling:
                // , { src: './assets/img/edpvision/edpportal.gif', alt: { en: 'EDP Vision portal demo', pt: 'Demonstração do portal EDP Vision' } }
            ],
            year: '2019',
            badge: { en: 'Finalist · EDP UC', pt: 'Finalista · EDP UC' },
            title: { en: 'EDP Vision — AR/VR Store of the Future', pt: 'EDP Vision — Loja do Futuro em RA/RV' },
            roles: { en: 'UX Designer · UI Designer · Front-End Developer', pt: 'UX Designer · UI Designer · Programador Front-End' },
            shortDesc: {
                en: 'Finalist entry for the EDP University Challenge 2019 combining AR/VR prototyping and in-store service design for "The EDP Commercial Store of the Future."',
                pt: 'Projeto finalista do EDP University Challenge 2019 que combina prototipagem RA/RV e design de serviços para a "Loja Comercial EDP do Futuro".'
            },
            details: {
                context: {
                    en: 'Developed for the international EDP University Challenge 2019 (Portugal, Brazil, and EDP Renewables editions across Spain, France, Italy, and Belgium). Focused on integrating physical and digital energy retail through AR product demos, visitor flow, and in-store interaction.',
                    pt: 'Desenvolvido no âmbito do concurso internacional EDP University Challenge 2019 (edições de Portugal, Brasil e EDP Renewables na Europa), integrando loja física e digital através de demonstrações em RA, fluxo de visitantes e interação no espaço comercial.'
                },
                methodology: {
                    en: 'Applied Stanford d.school’s 5-step iterative Design Thinking process alongside the Canvas tool recommended in EDP’s briefing and Bernhard E. Bürdek’s design methodology.',
                    pt: 'Aplicou o processo iterativo de Design Thinking da Stanford d.school (5 etapas), em articulação com o Canvas sugerido no briefing da EDP e a metodologia de Bernhard E. Bürdek.'
                },
                technology: {
                    en: 'Two prototyping tracks: native iOS/Android using React Native + ViroMedia, and browser-based WebAR via AR.js + A-Frame (QR-code triggered for low-friction access and distribution).',
                    pt: 'Duas abordagens de prototipagem: nativa iOS/Android com React Native + ViroMedia e WebAR no navegador com AR.js + A-Frame (ativada por QR code para facilitar o acesso e distribuição).'
                },
                outcome: {
                    en: 'Selected as Finalist at EDP University Challenge 2019 in Portugal, demonstrating cost-conscious accessible AR/VR prototyping within service design.',
                    pt: 'Selecionado como Finalista no EDP University Challenge 2019 em Portugal, demonstrando prototipagem RA/RV acessível no contexto de design de serviços.'
                }
            },
            tags: ['AR / VR', 'Service Design', 'WebAR', 'React Native'],
            links: { website: '', github: 'https://github.com/rbdeandrade/EDPVision' }
        },

        // 3. Melhor Grão (originally project4.html)
        {
            id: 'melhor-grao',
            category: 'web',
            coverClass: 'cover-coffee',
            mark: 'Melhor Grão',
            thumb: './assets/img/melhorgraothumb.jpg',
            image: './assets/img/portfolio/melhorgrao.png',
            logo: '',
            gallery: [
                { src: './assets/img/melhorgrao/melhorgrao.png', alt: { en: 'Melhor Grão website overview', pt: 'Visão geral do website Melhor Grão' } },
                { src: './assets/img/melhorgrao/mg1.png', alt: { en: 'Melhor Grão visual layout 1', pt: 'Layout visual Melhor Grão 1' } },
                { src: './assets/img/melhorgrao/mg2.png', alt: { en: 'Melhor Grão visual layout 2', pt: 'Layout visual Melhor Grão 2' } },
                { src: './assets/img/melhorgrao/mg3.png', alt: { en: 'Melhor Grão visual layout 3', pt: 'Layout visual Melhor Grão 3' } }
            ],
            year: '2017–2018',
            badge: { en: 'Web & Brand', pt: 'Web e Marca' },
            title: { en: 'Melhor Grão — Specialty Coffee', pt: 'Melhor Grão — Café Especial' },
            roles: { en: 'UX Designer · UI Designer · Front-End Developer', pt: 'UX Designer · UI Designer · Programador Front-End' },
            shortDesc: {
                en: 'WordPress website, digital menu, visual guidelines, and social media identity for a specialty Arabica coffee producer and Rio de Janeiro kiosk brand.',
                pt: 'Website em WordPress, menu digital, diretrizes visuais e identidade de redes sociais para marca de café arábica especial com quiosques no Rio de Janeiro.'
            },
            details: {
                context: {
                    en: 'Melhor Grão cultivates high-altitude Arabica coffee (1,300 m, Bourbon Amarelo and Catuaí Amarelo varieties) in Bueno Brandão, South of Minas Gerais, alongside specialty coffee kiosks in Rio de Janeiro.',
                    pt: 'A Melhor Grão cultiva café arábica de altitude (1.300 m, variedades Bourbon Amarelo e Catuaí Amarelo) em Bueno Brandão, Sul de Minas Gerais, operando também quiosques de café no Rio de Janeiro.'
                },
                methodology: {
                    en: 'Translated the brand’s heritage and premium positioning into a cohesive visual system spanning web storytelling, tone-of-voice standards, and repeatable social-campaign templates.',
                    pt: 'Traduziu a origem e posicionamento premium da marca num sistema visual coerente, abrangendo storytelling web, tom de voz e modelos padronizados para campanhas sociais.'
                },
                technology: {
                    en: 'WordPress CMS, parallax visual layouts, full digital menu presentation, social-feed integration, and graphic style guides.',
                    pt: 'WordPress CMS, layouts com efeito parallax, apresentação de menu completo, integração de redes sociais e guia gráfico.'
                },
                outcome: {
                    en: 'Unified the brand’s digital presence across its website and Facebook/social channels with consistent editorial design and digital promotion standards.',
                    pt: 'Unificou a presença digital da marca entre website e redes sociais, garantindo consistência visual e padrões para promoções digitais.'
                }
            },
            tags: ['WordPress', 'UI / UX', 'Branding', 'Social Media'],
            links: { website: '', github: '' }
        },

        // 4. Encontra Cultura (no image yet — uses .cover-culture typographic fallback)
        {
            id: 'encontra-cultura',
            category: 'research',
            coverClass: 'cover-culture',
            mark: 'Encontra Cultura',
            thumb: './assets/img/encontracultura/encontracultura1.png',
            image: './assets/img/encontracultura/encontracultura1.png',
            logo: '',
            gallery: [{ src: './assets/img/encontracultura/encontracultura1.png', alt: { en: 'Encontra Cultura image 1', pt: 'Imagem do Encontra Cultura 1' } },
                { src: './assets/img/encontracultura/encontracultura2.png', alt: { en: 'Encontra Cultura image 2', pt: 'Imagem do Encontra Cultura 2' } }],
            year: '2023–2026',
            badge: { en: 'Cultural Platform', pt: 'Plataforma Cultural' },
            title: { en: 'Encontra Cultura', pt: 'Encontra Cultura' },
            roles: { en: 'Creator · UX & Editorial Architect', pt: 'Criador · Arquitetura UX e Editorial' },
            shortDesc: {
                en: 'Community-driven cultural curation platform mapping independent cultural spaces, local narratives, and public programming.',
                pt: 'Plataforma comunitária de curadoria cultural dedicada a mapear espaços independentes, narrativas locais e programação pública.'
            },
            details: {
                context: {
                    en: 'Grassroots venues and local cultural associations often remain fragmented across closed social feeds, lowering discoverability for diverse audiences.',
                    pt: 'Espaços culturais independentes e associações locais ficam frequentemente dispersos em redes fechadas, limitando o acesso de públicos diversos.'
                },
                methodology: {
                    en: 'Participatory curation principles, accessible information architecture, and replicable editorial workflows suited to museums and cultural networks.',
                    pt: 'Princípios de curadoria participativa, arquitetura de informação acessível e fluxos editoriais replicáveis para museus e redes culturais.'
                },
                technology: {
                    en: 'Responsive web platform designed for open cultural discovery and multilingual scalability.',
                    pt: 'Plataforma web responsiva desenhada para descoberta cultural aberta e escalabilidade multilingue.'
                },
                outcome: {
                    en: 'Active cultural showcase oriented toward institutional partnerships and European cultural heritage collaborations.',
                    pt: 'Mostruário cultural ativo orientado para parcerias institucionais e colaborações europeias de património.'
                }
            },
            tags: ['Culture', 'Curation', 'Web', 'Accessibility'],
            links: { website: 'https://encontracultura.com/', github: '' }
        },

        // 5. Paybyrd Office App
        {
            id: 'paybyrd-office',
            category: 'mobile',
            coverClass: 'cover-mobile',
            mark: 'Paybyrd App',
            thumb: './assets/img/portfolio/paybyrdoffice.png',
            image: './assets/img/portfolio/paybyrdoffice.png',
            logo: '',
            gallery: [],
            year: '2024–2025',
            badge: { en: 'Internal Tool', pt: 'Ferramenta Interna' },
            title: { en: 'Paybyrd Office App', pt: 'Paybyrd Office App' },
            roles: { en: 'Developer · Logistics & IT Specialist', pt: 'Programador · Especialista de Logística e TI' },
            shortDesc: {
                en: 'Mobile terminal-management application built in React Native to track hardware inventory, generate reports, and coordinate deliveries.',
                pt: 'Aplicação móvel de gestão de terminais desenvolvida em React Native para visualizar stock, gerar relatórios e solicitar entregas.'
            },
            details: {
                context: {
                    en: 'Internal operations required faster visibility over payment-terminal maintenance, vendor-client logistics, and delivery requests across Lisbon.',
                    pt: 'As operações internas exigiam maior visibilidade sobre manutenção de terminais de pagamento, logística com fornecedores e pedidos de entrega.'
                },
                methodology: {
                    en: 'Mapped real daily maintenance and dispatch bottlenecks directly from hands-on logistics work, iterating quickly with internal stakeholders.',
                    pt: 'Mapeou diretamente os estrangulamentos operacionais do dia a dia de logística e manutenção, iterando com equipas internas.'
                },
                technology: {
                    en: 'React Native mobile app with reporting workflows, delivery request forms, and centralized operational links.',
                    pt: 'Aplicação móvel React Native com fluxos de relatórios, formulários de pedido de entrega e atalhos operacionais.'
                },
                outcome: {
                    en: 'Streamlined terminal tracking and communication between internal IT/logistics operations and external partners.',
                    pt: 'Simplificou o acompanhamento de terminais e a comunicação entre operações internas e parceiros externos.'
                }
            },
            tags: ['React Native', 'Operations', 'Mobile', 'UX'],
            links: { website: '', github: '' }
        },

        // 6. Miradouros (no image yet — uses .cover-civic typographic fallback)
        {
            id: 'miradouros',
            category: 'research',
            coverClass: 'cover-civic',
            mark: 'Miradouros',
            thumb: '',
            image: '',
            logo: '',
            gallery: [],
            year: '2022–2025',
            badge: { en: 'Accessibility', pt: 'Acessibilidade' },
            title: { en: 'Miradouros — Urban Accessibility Guide', pt: 'Miradouros — Guia de Acessibilidade Urbana' },
            roles: { en: 'UX Researcher · Service Designer', pt: 'Investigador UX · Designer de Serviços' },
            shortDesc: {
                en: 'Urban accessibility mapping study analyzing barriers and inclusive navigation for people with reduced mobility in public city spaces.',
                pt: 'Estudo de mapeamento de acessibilidade urbana sobre barreiras físicas e navegação inclusiva para pessoas com mobilidade reduzida.'
            },
            details: {
                context: {
                    en: 'Historic hillside cities present steep gradients, uneven paving, and missing accessibility data that exclude people with reduced mobility.',
                    pt: 'Cidades históricas com relevo acentuado apresentam pavimentos irregulares e falta de informação clara sobre acessibilidade.'
                },
                methodology: {
                    en: 'Builds on prior AccessCity undergraduate research via field observation, barrier auditing, and inclusive wayfinding categorization.',
                    pt: 'Continua a investigação AccessCity através de observação no terreno, auditoria de barreiras e categorização de percursos inclusivos.'
                },
                technology: {
                    en: 'Spatial information architecture, accessible mobile-first mapping concepts, and plain-language metadata.',
                    pt: 'Arquitetura de informação espacial, conceitos de mapeamento mobile-first e metadados em linguagem simples.'
                },
                outcome: {
                    en: 'Case study proof demonstrating Design for All and civic spatial-UX expertise.',
                    pt: 'Estudo de caso que demonstra competência em Design for All e UX espacial cívica.'
                }
            },
            tags: ['Design for All', 'Urban UX', 'Research'],
            links: { website: '', github: '' }
        },

        // 7. O Brasil no Mundo
        {
            id: 'o-brasil-no-mundo',
            category: 'research',
            coverClass: 'cover-culture',
            mark: 'Brasil no Mundo',
            thumb: './assets/img/portfolio/obrasilnomundo.png',
            image: './assets/img/portfolio/obrasilnomundo.png',
            logo: '',
            gallery: [],
            year: '2021–2025',
            badge: { en: 'Diaspora & Web', pt: 'Diáspora e Web' },
            title: { en: 'O Brasil no Mundo', pt: 'O Brasil no Mundo' },
            roles: { en: 'Founder · Designer · Front-End Developer', pt: 'Fundador · Designer · Programador Front-End' },
            shortDesc: {
                en: 'Responsive diaspora platform mapping migration pathways, cultural presence, and practical support resources for Brazilians abroad.',
                pt: 'Plataforma responsiva sobre a diáspora brasileira, percursos migratórios, presença cultural e recursos de apoio no estrangeiro.'
            },
            details: {
                context: {
                    en: 'Created to make relocation information, cultural context, and global Brazilian presence easier to discover in one structured web hub.',
                    pt: 'Criado para tornar informação sobre emigração, contexto cultural e presença global brasileira mais fácil de aceder num único portal.'
                },
                methodology: {
                    en: 'User-centered content curation, clear distinction between community guidance and legal advice, and multilingual-ready editorial structure.',
                    pt: 'Curadoria editorial centrada no utilizador, distinção clara entre orientação comunitária e aconselhamento jurídico e leitura acessível.'
                },
                technology: {
                    en: 'Responsive HTML/CSS/JS web architecture with engaging visual storytelling.',
                    pt: 'Arquitetura web responsiva em HTML/CSS/JS com narrativa visual.'
                },
                outcome: {
                    en: 'Maintained as passive archive and foundational track record leading into doctoral migration research.',
                    pt: 'Mantido como arquivo passivo e antecedente direto da investigação doutoral sobre migração.'
                }
            },
            tags: ['Migration', 'Content Design', 'Responsive Web'],
            links: { website: 'https://obrasilnomundo.com/', github: '' }
        },

        // 8. Essilor Varilux
        {
            id: 'essilor-varilux',
            category: 'ar',
            coverClass: 'cover-ar',
            mark: 'Varilux AR',
            thumb: './assets/img/essilorthumb.jpg',
            image: './assets/img/portfolio/essilorvarilux.png',
            logo: '',
            gallery: [
                { src: './assets/img/essilor/essilor.jpg', alt: { en: 'Essilor Varilux AR showcase', pt: 'Demonstração RA Essilor Varilux' } }
            ],
            year: '2018',
            badge: { en: 'AR + Print', pt: 'RA + Impresso' },
            title: { en: 'Essilor Varilux — AR Showcase', pt: 'Essilor Varilux — Apresentação em RA' },
            roles: { en: 'UX/UI Designer · AR Prototyper', pt: 'Designer UX/UI · Prototipagem RA' },
            shortDesc: {
                en: 'Augmented Reality application paired with printed materials to demonstrate a VR prescription-lens case for Essilor Varilux glasses.',
                pt: 'Aplicação de Realidade Aumentada aliada a material impresso para demonstrar um caso de prescrição em RV para lentes Essilor Varilux.'
            },
            details: {
                context: {
                    en: 'Built to make complex optical-prescription VR concepts immediately tangible and easy to present to stakeholders and eyewear customers.',
                    pt: 'Desenvolvido para tornar conceitos de prescrição ótica em RV tangíveis e simples de apresentar a clientes e parceiros.'
                },
                methodology: {
                    en: 'Combined physical print triggers with rapid interactive AR prototyping to reduce explanation friction during live demos.',
                    pt: 'Combinou marcadores impressos com prototipagem rápida em RA para reduzir fricção durante demonstrações presenciais.'
                },
                technology: {
                    en: 'Unity and Vuforia SDK for marker-based Augmented Reality tracking.',
                    pt: 'Unity e Vuforia SDK para deteção de Realidade Aumentada baseada em marcadores.'
                },
                outcome: {
                    en: 'Delivered a functional AR demonstration bridging print collateral and immersive product storytelling.',
                    pt: 'Entregou uma demonstração funcional que ligou comunicação impressa e narrativa imersiva de produto.'
                }
            },
            tags: ['Unity', 'Vuforia', 'AR', 'Print'],
            links: { website: '', github: '' }
        },

        // 9. ensin.AR
        {
            id: 'ensin-ar',
            category: 'ar',
            coverClass: 'cover-ar',
            mark: 'ensin.AR',
            thumb: './assets/img/ensinarthumb.jpg',
            image: './assets/img/portfolio/ensinar.png',
            logo: './assets/img/ensinar/ensinar-logo.png',
            gallery: [
                { src: './assets/img/ensinar/happylearn.jpg', alt: { en: 'ensin.AR learning concept', pt: 'Conceito de aprendizagem ensin.AR' } },
                { src: './assets/img/ensinar/landsmall.png', alt: { en: 'ensin.AR landing page', pt: 'Landing page ensin.AR' } },
                { src: './assets/img/ensinar/learning.jpg', alt: { en: 'ensin.AR learning session', pt: 'Sessão de aprendizagem ensin.AR' } }
                // 34.3 MB GIF — convert to compressed MP4/WebM before enabling:
                // , { src: './assets/img/ensinar/test.gif', alt: { en: 'ensin.AR demo animation', pt: 'Animação de demonstração ensin.AR' } }
            ],
            year: '2018',
            badge: { en: 'Hackathon', pt: 'Hackathon' },
            title: { en: 'ensin.AR — Education Hackathon', pt: 'ensin.AR — Hackathon de Educação' },
            roles: { en: 'Service Designer · Front-End Developer', pt: 'Designer de Serviços · Programador Front-End' },
            shortDesc: {
                en: 'MJV Technology & Innovation hackathon concept exploring Augmented Reality and emerging tech for educational services, plus a validation landing page.',
                pt: 'Projeto de hackathon na MJV Technology & Innovation explorando Realidade Aumentada e novas tecnologias em serviços educativos, com landing page de validação.'
            },
            details: {
                context: {
                    en: 'Designed during an internal innovation hackathon targeting engagement and access challenges in educational services.',
                    pt: 'Criado num hackathon de inovação focado em desafios de envolvimento e acesso no setor educativo.'
                },
                methodology: {
                    en: 'Rapid service ideation, value-proposition definition, and lean lead-capture validation to gauge user interest.',
                    pt: 'Ideação rápida de serviço, definição de proposta de valor e validação lean para medir interesse dos utilizadores.'
                },
                technology: {
                    en: 'Unbounce, HTML/CSS landing page, and AR concept prototyping.',
                    pt: 'Unbounce, landing page em HTML/CSS e prototipagem conceptual em RA.'
                },
                outcome: {
                    en: 'Early conceptual foundation informing later open-education AR research (EducAR).',
                    pt: 'Base conceptual inicial que posteriormente informou projetos de educação aberta em RA (EducAR).'
                }
            },
            tags: ['EdTech', 'Hackathon', 'AR', 'HTML/CSS'],
            links: { website: '', github: '' }
        },

        // 10. GroundBreaker
        {
            id: 'groundbreaker',
            category: 'ar',
            coverClass: 'cover-innovation',
            mark: 'GroundBreaker',
            thumb: './assets/img/groundbreakerthumb.jpg',
            image: './assets/img/portfolio/groundbreaker.png',
            logo: '',
            gallery: [
                { src: './assets/img/groundbreaker/gbk1.png', alt: { en: 'GroundBreaker screen 1', pt: 'Ecrã GroundBreaker 1' } },
                { src: './assets/img/groundbreaker/gbk2.png', alt: { en: 'GroundBreaker screen 2', pt: 'Ecrã GroundBreaker 2' } },
                { src: './assets/img/groundbreaker/gbk3.png', alt: { en: 'GroundBreaker screen 3', pt: 'Ecrã GroundBreaker 3' } },
                { src: './assets/img/groundbreaker/gbk4.png', alt: { en: 'GroundBreaker screen 4', pt: 'Ecrã GroundBreaker 4' } },
                { src: './assets/img/groundbreaker/gbk5.png', alt: { en: 'GroundBreaker screen 5', pt: 'Ecrã GroundBreaker 5' } }
            ],
            year: '2018',
            badge: { en: 'Open Innovation', pt: 'Inovação Aberta' },
            title: { en: 'GroundBreaker — Gamified Innovation', pt: 'GroundBreaker — Inovação Gamificada' },
            roles: { en: 'UX/UI Designer · Requirements Analyst', pt: 'Designer UX/UI · Analista de Requisitos' },
            shortDesc: {
                en: 'Gamified open-innovation platform built to collect, prioritize, and advance ideas collaboratively across teams.',
                pt: 'Plataforma gamificada de inovação aberta concebida para recolher, priorizar e desenvolver ideias em equipa.'
            },
            details: {
                context: {
                    en: 'Organizations often struggle to turn scattered brainstorming ideas into prioritized, testable innovation pipelines.',
                    pt: 'Organizações enfrentam dificuldade em transformar ideias dispersas num funil de inovação priorizado e testável.'
                },
                methodology: {
                    en: 'Produced complete system flowcharts, requirements specifications, interactive wireframes, and alpha usability testing.',
                    pt: 'Elaborou fluxogramas de sistema, especificações de requisitos, wireframes interativos e testes alfa de usabilidade.'
                },
                technology: {
                    en: 'Gamification mechanics, wireframing tools, and companion web application.',
                    pt: 'Mecânicas de gamificação, prototipagem de wireframes e aplicação web de apoio.'
                },
                outcome: {
                    en: 'End-to-end blueprint and alpha test ready for agile engineering handoff.',
                    pt: 'Especificação completa e teste alfa prontos para desenvolvimento ágil.'
                }
            },
            tags: ['Gamification', 'Service Design', 'Wireframes', 'SRS'],
            links: { website: '', github: '' }
        },

        // 11. Seguro Auto
        {
            id: 'seguro-auto',
            category: 'mobile',
            coverClass: 'cover-mobile',
            mark: 'Seguro Auto',
            thumb: './assets/img/seguroautothumb.jpg',
            image: './assets/img/portfolio/seguroauto.png',
            logo: '',
            gallery: [
                { src: './assets/img/seguroauto/app.jpg', alt: { en: 'Seguro Auto app interface', pt: 'Interface da app Seguro Auto' } },
                { src: './assets/img/seguroauto/seguro.png', alt: { en: 'Seguro Auto overview', pt: 'Visão geral Seguro Auto' } },
                { src: './assets/img/seguroauto/perfil.png', alt: { en: 'Seguro Auto user profile screen', pt: 'Ecrã de perfil Seguro Auto' } },
                { src: './assets/img/seguroauto/playstore.jpg', alt: { en: 'Seguro Auto Play Store listing', pt: 'Página Play Store Seguro Auto' } },
                { src: './assets/img/seguroauto/interviews.jpeg', alt: { en: 'User interviews documentation', pt: 'Registo de entrevistas com utilizadores' } },
                { src: './assets/img/seguroauto/insightcards.png', alt: { en: 'Research insight cards', pt: 'Cartões de insights de investigação' } },
                { src: './assets/img/seguroauto/buildingpersonas.jpeg', alt: { en: 'Building personas workshop', pt: 'Oficina de construção de personas' } },
                { src: './assets/img/seguroauto/personas.png', alt: { en: 'Synthesized personas', pt: 'Personas sintetizadas' } },
                { src: './assets/img/seguroauto/nhw.jpeg', alt: { en: 'Research workshop session', pt: 'Sessão de investigação e workshop' } },
                { src: './assets/img/seguroauto/planningpoker.jpeg', alt: { en: 'Planning poker estimation session', pt: 'Sessão de planning poker' } },
                { src: './assets/img/seguroauto/planningpokergame.jpeg', alt: { en: 'Planning poker game artifacts', pt: 'Artefactos de planning poker' } },
                { src: './assets/img/seguroauto/sprints.png', alt: { en: 'Sprint planning overview', pt: 'Planeamento de sprints' } },
                { src: './assets/img/seguroauto/test.jpeg', alt: { en: 'Usability testing session', pt: 'Sessão de testes de usabilidade' } }
            ],
            year: '2018–2019',
            badge: { en: 'Mobile Safety', pt: 'Segurança Móvel' },
            title: { en: 'Seguro Auto — Driver Safety App', pt: 'Seguro Auto — App de Segurança' },
            roles: { en: 'UX Designer · Mobile Developer', pt: 'UX Designer · Programador Mobile' },
            shortDesc: {
                en: 'React Native safety app leveraging insurance-risk data to alert drivers approaching high-incident accident or theft areas.',
                pt: 'Aplicação móvel em React Native que utiliza dados de risco segurador para alertar condutores em zonas de maior sinistralidade ou furto.'
            },
            details: {
                context: {
                    en: 'Drivers traveling through unfamiliar urban corridors lack timely risk context beyond standard traffic alerts.',
                    pt: 'Condutores em percursos urbanos desconhecidos carecem de alertas contextuais de segurança além do trânsito em tempo real.'
                },
                methodology: {
                    en: 'Scenario mapping and minimal-distraction mobile alert design focused on legibility and quick driver comprehension.',
                    pt: 'Mapeamento de cenários e design de alertas móveis de baixa distração, focado em legibilidade e rápida compreensão.'
                },
                technology: {
                    en: 'React Native, geolocation mapping, and public/insurance risk-dataset concepts.',
                    pt: 'React Native, geolocalização e integração conceptual de dados de risco segurador.'
                },
                outcome: {
                    en: 'Published open-source prototype exploring civic and insurance data visualization for safer mobility.',
                    pt: 'Protótipo open-source explorando visualização de dados de segurança para mobilidade urbana.'
                }
            },
            tags: ['React Native', 'Safety UX', 'Geolocation'],
            links: { website: '', github: 'https://github.com/rbdeandrade/seguro-auto' }
        },

        // 12. DanceSphere
        {
            id: 'dancesphere',
            category: 'web',
            coverClass: 'cover-culture',
            mark: 'DanceSphere',
            thumb: './assets/img/portfolio/dancesphere.png',
            image: './assets/img/portfolio/dancesphere.png',
            logo: '',
            gallery: [],
            year: '2023–2026',
            badge: { en: 'Community App', pt: 'Comunidade' },
            title: { en: 'DanceSphere', pt: 'DanceSphere' },
            roles: { en: 'Product Designer · Full-Stack Builder', pt: 'Designer de Produto · Desenvolvimento' },
            shortDesc: {
                en: 'Community dance platform connecting dancers, teachers, classes, and local social dance events.',
                pt: 'Plataforma comunitária de dança que liga praticantes, professores, aulas e eventos sociais locais.'
            },
            details: {
                context: {
                    en: 'Social dance communities rely on fragmented event posts across messaging groups and social platforms.',
                    pt: 'Comunidades de dança social dependem de divulgações fragmentadas em grupos de mensagens e redes sociais.'
                },
                methodology: {
                    en: 'Built iteratively around real dancer workflows: finding classes, tracking local socials, and showcasing teachers.',
                    pt: 'Construído de forma iterativa com base nas rotinas reais de quem dança: descobrir aulas, acompanhar eventos e destacar professores.'
                },
                technology: {
                    en: 'Responsive web companion platform with event discovery and directory features.',
                    pt: 'Plataforma web responsiva com diretório e descoberta de eventos.'
                },
                outcome: {
                    en: 'Independent cultural side-project exploring community marketplace UX and local event curation.',
                    pt: 'Projeto cultural independente explorando UX de marketplace comunitário e curadoria de eventos locais.'
                }
            },
            tags: ['Community', 'Events', 'Web App'],
            links: { website: 'https://dancesphere.drawdesign.studio/', github: '' }
        }
    ],

    publications: [
        {
            type: { en: 'Conference Paper · Peer-Reviewed', pt: 'Artigo em Conferência · Revisão por Pares' },
            year: '2019',
            title: 'Personas: Experimento e Análise Científica do Método',
            citation: 'Monat, A. S., Bitelo, C. T., Barbosa, M., & Andrade, R. (2019). Blucher Design Proceedings, 6(4), 1821–1834. 9º CIDI / 9º CONGIC. ISSN 2318-6968.',
            doi: 'https://doi.org/10.5151/9cidi-congic-4.0246',
            identifier: 'DOI: 10.5151/9cidi-congic-4.0246',
            bibtex: `@inproceedings{monat2019personas,\n  author = {Monat, Andr{\\'e} S. and Bitelo, Chaiane T. and Barbosa, Maycon and Andrade, Renato},\n  title = {Personas: Experimento e An{\\'a}lise Cient{\\'i}fica do M{\\'e}todo},\n  booktitle = {Blucher Design Proceedings (9º CIDI / 9º CONGIC)},\n  volume = {6},\n  number = {4},\n  pages = {1821--1834},\n  year = {2019},\n  issn = {2318-6968},\n  doi = {10.5151/9cidi-congic-4.0246}\n}`
        },
        {
            type: { en: 'Symposium Paper', pt: 'Artigo em Simpósio' },
            year: '2018',
            title: 'Trabalhos acadêmicos de relevância sobre a aplicação do Lean na gestão de serviços em Saúde',
            citation: 'Andrade, R. B. (2018). Anais do 4º Simpósio de Pós-Graduação em Design da ESDI (Vol. 1). Even3.',
            doi: 'https://doi.org/10.29327/16851.1-3',
            identifier: 'DOI: 10.29327/16851.1-3',
            bibtex: `@inproceedings{andrade2018lean,\n  author = {Andrade, Renato Braga de},\n  title = {Trabalhos acad{\\^e}micos de relev{\\^a}ncia sobre a aplica{\\c{c}}{\\~a}o do Lean na gest{\\~a}o de servi{\\c{c}}os em Sa{\\'u}de},\n  booktitle = {Anais do 4º Simp{\\'o}sio de P{\\'o}s-Gradua{\\c{c}}{\\~a}o em Design da ESDI},\n  volume = {1},\n  year = {2018},\n  doi = {10.29327/16851.1-3}\n}`
        },
        {
            type: { en: 'Symposium Paper', pt: 'Artigo em Simpósio' },
            year: '2016',
            title: 'Urban Accessibility for People with Reduced Mobility (AccessCity)',
            citation: 'Andrade, R. B. (2016). 3rd Interdesigners Symposium. ISBN: 9788599679753.',
            doi: '',
            identifier: 'ISBN: 9788599679753',
            bibtex: `@inproceedings{andrade2016accesscity,\n  author = {Andrade, Renato Braga de},\n  title = {Urban Accessibility for People with Reduced Mobility},\n  booktitle = {3rd Interdesigners Symposium},\n  year = {2016},\n  isbn = {9788599679753}\n}`
        },
        {
            type: { en: 'Workshop & Talk', pt: 'Oficina e Palestra' },
            year: '2018',
            title: 'Qualitative Interviews and Persona Development',
            citation: 'Invited workshop and methodological session on qualitative interviewing and evidence-based persona synthesis.',
            doi: '',
            identifier: '',
            bibtex: ''
        },
        {
            type: { en: 'Workshop & Talk', pt: 'Oficina e Palestra' },
            year: '2016',
            title: 'Design for All / AccessCity — NDesign Parahyba',
            citation: 'Workshop and presentation on urban accessibility and inclusive public spaces (NDesign Parahyba, Brazil).',
            doi: '',
            identifier: '',
            bibtex: ''
        }
    ],

    education: [
        {
            period: 'Sep 2025 – Jun 2029',
            degree: { en: 'PhD in Digital Media', pt: 'Doutoramento em Media Digitais' },
            institution: 'NOVA FCSH — Universidade Nova de Lisboa, Portugal',
            note: {
                en: 'Researching AI in recruitment processes and effects on immigrant communities in Portugal.',
                pt: 'Investigação sobre IA em processos de recrutamento e efeitos sobre comunidades imigrantes em Portugal.'
            }
        },
        {
            period: 'Sep 2021 – Jun 2022',
            degree: { en: 'Postgraduate Degree in New Media and Web Practices', pt: 'Pós-Graduação em Novos Media e Práticas Web' },
            institution: 'Universidade Nova de Lisboa (FCSH), Portugal',
            note: { en: '', pt: '' }
        },
        {
            period: '2018 – 2020',
            degree: { en: "Master's Degree in Design", pt: 'Mestrado em Design' },
            institution: 'ESDI — Universidade do Estado do Rio de Janeiro (UERJ), Brazil',
            note: {
                en: 'Thesis: Lean Thinking in Public Health Service Design (SUS).',
                pt: 'Dissertação: Lean Thinking no Design de Serviços Públicos de Saúde (SUS).'
            }
        },
        {
            period: '2015 – 2016',
            degree: { en: "Bachelor's Degree in Design (Industrial & Product)", pt: 'Licenciatura / Bacharelado em Design (Produto)' },
            institution: 'Centro Universitário Carioca (UniCarioca), Brazil',
            note: {
                en: 'Thesis: Urban Accessibility for People with Reduced Mobility.',
                pt: 'Projeto Final: Acessibilidade Urbana para Pessoas com Mobilidade Reduzida.'
            }
        },
        {
            period: '2013 – 2014',
            degree: { en: 'Exchange Program — Design, Marketing & Innovation', pt: 'Intercâmbio — Design, Marketing e Inovação' },
            institution: 'Maynooth University, Ireland',
            note: {
                en: 'Awarded CAPES International Scholarship (Brazil).',
                pt: 'Bolsa Internacional CAPES (Brasil).'
            }
        }
    ],

    experience: [
        {
            period: 'Oct 2025 – Present',
            role: { en: 'Trust & Safety Analyst', pt: 'Analista de Trust & Safety' },
            org: 'Accenture · Lisbon, Portugal',
            note: {
                en: 'Platform safety analysis and policy-informed digital risk evaluation. (Views and research on this site are strictly personal.)',
                pt: 'Análise de segurança de plataformas e avaliação de risco digital segundo políticas. (Opiniões e investigação neste site são estritamente pessoais.)'
            }
        },
        {
            period: 'Jun 2024 – May 2025',
            role: { en: 'Logistics Specialist & IT Administrator', pt: 'Especialista de Logística e Administrador de TI' },
            org: 'Paybyrd · Lisbon, Portugal',
            note: {
                en: 'Developed an internal React Native app for terminal delivery and inventory tracking; coordinated maintenance and vendor-client communications.',
                pt: 'Desenvolveu aplicação interna em React Native para controlo de entregas e inventário de terminais; coordenou manutenção e fornecedores.'
            }
        },
        {
            period: 'Aug 2020 – May 2024',
            role: { en: 'Customer Support Representative', pt: 'Especialista de Suporte Técnico' },
            org: 'Teleperformance Portugal · Lisbon, Portugal',
            note: {
                en: 'Multilingual technical support across global digital products spanning AR/VR hardware, fintech payments, and interactive entertainment; surfaced UX friction trends.',
                pt: 'Suporte técnico multilingue para produtos digitais globais de hardware RA/RV, pagamentos digitais e entretenimento interativo; levantamento de fricções de UX.'
            }
        },
        {
            period: 'Jan 2018 – Nov 2018',
            role: { en: 'Service Designer & Jr. Innovation Consultant', pt: 'Designer de Serviços e Consultor Júnior de Inovação' },
            org: 'MJV Technology & Innovation · Rio de Janeiro, Brazil',
            note: {
                en: 'Contributed to UX/UI and service-innovation projects using Design Thinking, participatory workshops, and Agile (Scrum).',
                pt: 'Participou em projetos de UX/UI e inovação de serviços com Design Thinking, workshops participativos e Agile (Scrum).'
            }
        },
        {
            period: 'Apr 2017 – Oct 2017',
            role: { en: 'Multimedia Designer', pt: 'Designer Multimédia' },
            org: 'E4 Online Branding · Rio de Janeiro, Brazil',
            note: {
                en: 'Branding systems, UI design, and e-commerce web assets.',
                pt: 'Sistemas de marca, design de interfaces (UI) e materiais para e-commerce.'
            }
        },
        {
            period: 'Jun 2014 – Aug 2014',
            role: { en: 'Graphic Designer', pt: 'Designer Gráfico' },
            org: 'Masterphoto Digital · Dublin, Ireland',
            note: {
                en: 'Digital printing, large- and small-format layouts, and cross-team visual support.',
                pt: 'Impressão digital, paginação de grande e pequeno formato e apoio visual entre equipas.'
            }
        }
    ],

    awards: [
        { 
            en: 'Finalist — EDP University Challenge (2019), Portugal',
            pt: 'Finalista — EDP University Challenge (2019), Portugal',
            image: './assets/img/edpvision/edpfinalist.jpg',
            imageAlt: {
                en: 'Finalist — EDP University Challenge (2019), Portugal',
                pt: 'Finalista — EDP University Challenge (2019), Portugal'
            }
        },
        {
            en: '1st Place — Race Party MEPRO (2019), University of Minho',
            pt: '1.º Lugar — Race Party MEPRO (2019), Universidade do Minho',
            image: './assets/img/cars.jpg',
            imageAlt: {
                en: '1st Place — Race Party MEPRO (2019), University of Minho',
                pt: '1.º Lugar — Race Party MEPRO (2019), Universidade do Minho'
            }
        },
        {
            en: 'Gold & Silver Honor Certifications (Menção Honrosa) — UniCarioca, Brazil',
            pt: 'Certificações Ouro e Prata de Menção Honrosa — UniCarioca, Brasil',
            image: './assets/img/pqiouro.jpg',
            imageAlt: {
                en: 'Gold & Silver Honor Certifications (Menção Honrosa) — UniCarioca, Brazil',
                pt: 'Certificações Ouro e Prata de Menção Honrosa — UniCarioca, Brasil'
            }
        },
        { en: 'CAPES International Exchange Scholarship (2013–2014), Ireland', pt: 'Bolsa de Intercâmbio Internacional CAPES (2013–2014), Irlanda' }
    ],

    certifications: [
        'Discovering Generative AI',
        'Agentic AI for Business Leaders',
        'Agile Fluency',
        'Digital Marketing Fluency',
        'Intro to Web Development Fluency'
    ],

    skills: [
        {
            label: { en: 'Research & Design', pt: 'Investigação e Design' },
            items: ['Trust & Safety', 'Service Design', 'Co-Design', 'Qualitative Research', 'Design Thinking', 'Speculative Design', 'Accessibility Research', 'Personas']
        },
        {
            label: { en: 'Tools & Code', pt: 'Ferramentas e Código' },
            items: ['Figma', 'HTML / CSS / JS', 'React Native', 'WordPress', 'Bootstrap', 'Photoshop', 'Illustrator', 'SolidWorks', 'Rhino 3D']
        },
        {
            label: { en: 'Languages', pt: 'Idiomas' },
            items: ['Portuguese (Native)', 'English (C1)', 'Spanish (Basic)']
        }
    ]
};
