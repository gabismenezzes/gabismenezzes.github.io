const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

const translations = {
    en: {
        pageTitle: "Maria Gabriella Silva Menezes | Full Stack Developer",
        metaDescription: "Maria Gabriella Silva Menezes — Full Stack Developer with experience in React, Angular, C#/.NET, and software modernization.",
        navAbout: "About",
        navSkills: "Skills",
        navProjects: "Projects",
        navExperience: "Experience",
        navEducation: "Education",
        navContact: "Contact",
        navButton: "Let's talk!",
        switchToPortuguese: "Switch language to Portuguese",
        switchToEnglish: "Switch language to English",
        heroEyebrow: "FULL STACK DEVELOPER",
        heroGreeting: "Hi, I'm",
        heroHeadline: "I build useful, reliable software.",
        heroDescription: "Full Stack Developer experienced in web applications, responsive interfaces, system integrations, REST APIs, and modernizing business-critical systems.",
        location: "Juiz de Fora, Minas Gerais, Brazil",
        englishLevel: "English: B2",
        heroExperienceButton: "Explore my experience",
        heroContactButton: "Get in touch",
        profileImageAlt: "Maria Gabriella Silva Menezes",
        aboutEyebrow: "ABOUT ME",
        aboutTitle: "Software development with a practical impact.",
        aboutDescription1: "Software Developer with professional experience building and maintaining web applications, responsive interfaces, RESTful APIs, and integrations. I work across frontend technologies such as JavaScript, TypeScript, React, Angular, and Next.js, as well as backend development with C# and .NET.",
        aboutDescription2: "My work includes modernizing legacy applications, improving digital experiences, troubleshooting production issues, and applying engineering practices that improve code quality and system reliability.",
        aboutDescription3: "I use AI assistants for coding, debugging, refactoring, and exploring solutions, while critically reviewing generated output for correctness, security, performance, and architectural fit. I value collaboration, code reviews, and continuous delivery in agile teams.",
        skillsEyebrow: "TECHNICAL SKILLS",
        skillsTitle: "Tools and practices I work with.",
        programmingLanguages: "Programming languages",
        backend: "Backend",
        backendSkills: ".NET Framework · .NET 6/8 · ASP.NET MVC · RESTful APIs · Node.js · NestJS · Object-oriented programming",
        frontend: "Frontend",
        frontendSkills: "React · Angular · Next.js · HTML5 · CSS3 · Responsive interfaces",
        databases: "Databases",
        databaseSkills: "Microsoft SQL Server · PostgreSQL · MySQL · Relational modeling · Query optimization",
        cloudDevops: "Cloud & DevOps",
        cloudSkills: "Microsoft Azure · AWS EC2 · Azure DevOps · GitLab CI/CD · Docker · Kubernetes",
        softwareEngineering: "Software engineering",
        engineeringSkills: "Clean Code · SOLID · Design Patterns · DDD · Clean Architecture · Microservices · System integration · Layered architecture",
        qualityAssurance: "Software quality",
        qualitySkills: "Selenium · Automated and manual testing · API and end-to-end testing · TDD · Defect analysis",
        toolsMethods: "Tools & methodologies",
        toolSkills: "Git · GitHub · GitFlow · Code review · Scrum · Kanban · Technical documentation · RabbitMQ",
        aiDevelopment: "AI-assisted development",
        aiDevelopmentDescription: "AI coding assistants · Code generation and review · Assisted debugging and refactoring · Critical validation",
        highlightsEyebrow: "SELECTED EXPERIENCE",
        highlightsTitle: "Modernizing systems and improving software.",
        modernizationTitle: "Corporate system modernization",
        modernizationDescription: "Contributed to modernizing three Caixa Econômica Federal systems, migrating applications from .NET Framework 4.5 to .NET 8.",
        trainingSystem: "Training system for customer-service operators",
        monitoringSystem: "Operational monitoring for customer-service availability",
        ticketsSystem: "Maintenance request and ticket management",
        integrationsTitle: "APIs and distributed services",
        integrationsDescription: "Developed and maintained REST APIs and microservices, connecting applications and services with asynchronous processing through RabbitMQ.",
        cercredSiteTitle: "CERCRED corporate website",
        cercredSiteDescription: "Designed and developed the new CERCRED website with Laravel 12, PHP 8.2+, and Blade, reusing the existing HTML and CSS. Integrated the website forms with an API and added automated tests.",
        repoLanguages: "Repository languages",
        otherLanguage: "Other",
        visitCercredSite: "Visit cercred.com.br →",
        githubProjectsTitle: "Projects on GitHub",
        repositoriesLoading: "Loading repositories…",
        repositoriesError: "Repositories could not be loaded right now. Please try again later.",
        repositoriesEmpty: "No public repositories found.",
        allRepositories: "See all repositories on GitHub →",
        viewRepository: "View repository →",
        experienceEyebrow: "PROFESSIONAL EXPERIENCE",
        experienceTitle: "Where I've contributed.",
        cercredDates: "Jan 2023 — Present",
        cercredRole: "Systems Analyst",
        cercredContext: "Assigned to Caixa Econômica Federal through a service contract awarded by public tender.",
        cercredPoint1: "Contributed to modernizing three Caixa corporate systems, migrating from .NET Framework 4.5 to .NET 8: operator training, operational monitoring, and maintenance ticket management.",
        cercredPoint2: "Developed and maintained React and Angular interfaces with JavaScript, TypeScript, HTML, and CSS, integrating pages and components with APIs.",
        cercredPoint3: "Designed and developed the new CERCRED corporate website with Laravel 12, PHP 8.2+, and Blade, reusing the original static site's HTML and CSS.",
        cercredPoint4: "Built, maintained, and integrated REST APIs and microservices, including asynchronous processing with RabbitMQ.",
        cercredPoint5: "Investigated incidents using debugging and root-cause analysis; modeled and optimized queries across SQL Server, PostgreSQL, and MySQL.",
        cercredPoint6: "Applied Clean Code, SOLID, Design Patterns, DDD, Clean Architecture, automated testing, and TDD.",
        cercredPoint7: "Acted as Git Master, coordinating GitFlow and Azure DevOps practices, branches, code reviews, builds, and releases.",
        cercredPoint8: "Worked with Docker, Kubernetes, AWS EC2, AI development assistants, and Scrum/Kanban teams.",
        thomsonDates: "Sep 2021 — Jan 2023",
        thomsonRole: "QA Intern",
        thomsonPoint1: "Developed and executed automated Selenium tests to validate application functionality.",
        thomsonPoint2: "Tested APIs, system integrations, and end-to-end workflows; identified, reproduced, analyzed, and documented defects.",
        thomsonPoint3: "Shared actionable bug reports with developers and collaborated on failure investigation and quality assurance.",
        thomsonPoint4: "Validated data and processing results with SQL queries in MySQL and SQL Server.",
        aueDates: "Jan 2021 — Sep 2021",
        aueRole: "Software Developer",
        auePoint1: "Developed backend features with C#, Visual Basic, and .NET Framework 4.5.",
        auePoint2: "Built REST APIs with Java and modeled relational data in MySQL and PostgreSQL.",
        auePoint3: "Maintained and evolved existing applications, fixed issues, and prepared technical documentation and user manuals.",
        educationEyebrow: "EDUCATION",
        educationTitle: "Academic background.",
        mbaDates: "Expected Oct 2027",
        mbaTitle: "MBA in Software Engineering",
        mbaInstitution: "University of São Paulo",
        degreeDates: "Graduated",
        degreeTitle: "Systems Analysis and Development",
        degreeInstitution: "Faculdades Integradas Vianna Júnior",
        contactEyebrow: "CONTACT",
        contactTitle: "Let's build something great.",
        contactDescription: "Interested in working together? Feel free to get in touch.",
        whatsapp: "WhatsApp",
        copyright: "All rights reserved."
    },
    pt: {
        pageTitle: "Maria Gabriella Silva Menezes | Desenvolvedora Full Stack",
        metaDescription: "Maria Gabriella Silva Menezes — Desenvolvedora Full Stack com experiência em React, Angular, C#/.NET e modernização de sistemas.",
        navAbout: "Sobre",
        navSkills: "Competências",
        navProjects: "Projetos",
        navExperience: "Experiência",
        navEducation: "Formação",
        navContact: "Contato",
        navButton: "Vamos conversar!",
        switchToPortuguese: "Mudar idioma para português",
        switchToEnglish: "Mudar idioma para inglês",
        heroEyebrow: "DESENVOLVEDORA FULL STACK",
        heroGreeting: "Olá, sou",
        heroHeadline: "Desenvolvo softwares úteis e confiáveis.",
        heroDescription: "Desenvolvedora Full Stack com experiência em aplicações web, interfaces responsivas, integração de sistemas, APIs REST e modernização de sistemas corporativos.",
        location: "Juiz de Fora, Minas Gerais, Brasil",
        englishLevel: "Inglês: B2",
        heroExperienceButton: "Conheça minha experiência",
        heroContactButton: "Entre em contato",
        profileImageAlt: "Maria Gabriella Silva Menezes",
        aboutEyebrow: "SOBRE MIM",
        aboutTitle: "Desenvolvimento de software com impacto prático.",
        aboutDescription1: "Desenvolvedora de Software com experiência profissional na criação e manutenção de aplicações web, interfaces responsivas, APIs RESTful e integrações. Trabalho com tecnologias front-end como JavaScript, TypeScript, React, Angular e Next.js, além de desenvolvimento back-end com C# e .NET.",
        aboutDescription2: "Minha atuação inclui modernização de aplicações legadas, evolução de experiências digitais, investigação de incidentes em produção e aplicação de práticas de engenharia que melhoram a qualidade do código e a confiabilidade dos sistemas.",
        aboutDescription3: "Utilizo assistentes de IA para programação, debugging, refatoração e exploração de soluções, sempre avaliando criticamente os resultados quanto à lógica, segurança, desempenho e arquitetura. Valorizo colaboração, code review e entrega contínua em equipes ágeis.",
        skillsEyebrow: "COMPETÊNCIAS TÉCNICAS",
        skillsTitle: "Ferramentas e práticas com que trabalho.",
        programmingLanguages: "Linguagens de programação",
        backend: "Back-end",
        backendSkills: ".NET Framework · .NET 6/8 · ASP.NET MVC · APIs RESTful · Node.js · NestJS · Programação Orientada a Objetos",
        frontend: "Front-end",
        frontendSkills: "React · Angular · Next.js · HTML5 · CSS3 · Interfaces responsivas",
        databases: "Bancos de dados",
        databaseSkills: "Microsoft SQL Server · PostgreSQL · MySQL · Modelagem relacional · Otimização de consultas",
        cloudDevops: "Nuvem e DevOps",
        cloudSkills: "Microsoft Azure · AWS EC2 · Azure DevOps · GitLab CI/CD · Docker · Kubernetes",
        softwareEngineering: "Engenharia de software",
        engineeringSkills: "Clean Code · SOLID · Design Patterns · DDD · Clean Architecture · Microsserviços · Integração de sistemas · Arquitetura em camadas",
        qualityAssurance: "Qualidade de software",
        qualitySkills: "Selenium · Testes automatizados e manuais · Testes de API e end-to-end · TDD · Análise de defeitos",
        toolsMethods: "Ferramentas e metodologias",
        toolSkills: "Git · GitHub · GitFlow · Revisão de código · Scrum · Kanban · Documentação técnica · RabbitMQ",
        aiDevelopment: "IA aplicada ao desenvolvimento",
        aiDevelopmentDescription: "Assistentes de programação · Geração e revisão de código · Debugging e refatoração com IA · Validação crítica",
        highlightsEyebrow: "DESTAQUES DA EXPERIÊNCIA",
        highlightsTitle: "Modernização de sistemas e evolução de software.",
        modernizationTitle: "Modernização de sistemas corporativos",
        modernizationDescription: "Atuação na modernização de três sistemas da Caixa Econômica Federal, com migração de aplicações do .NET Framework 4.5 para .NET 8.",
        trainingSystem: "Sistema de treinamento de operadores de teleatendimento",
        monitoringSystem: "Monitoramento operacional e disponibilidade do teleatendimento",
        ticketsSystem: "Gestão de chamados e solicitações de manutenção",
        integrationsTitle: "APIs e serviços distribuídos",
        integrationsDescription: "Desenvolvimento e manutenção de APIs REST e microsserviços, conectando aplicações e serviços com processamento assíncrono via RabbitMQ.",
        cercredSiteTitle: "Site institucional da CERCRED",
        cercredSiteDescription: "Desenvolvi o novo site da CERCRED com Laravel 12, PHP 8.2+ e Blade, aproveitando o HTML e CSS existentes. Integrei os formulários a uma API e adicionei testes automatizados.",
        repoLanguages: "Linguagens utilizadas nos repositórios",
        otherLanguage: "Outros",
        visitCercredSite: "Acessar cercred.com.br →",
        githubProjectsTitle: "Projetos no GitHub",
        repositoriesLoading: "Carregando repositórios…",
        repositoriesError: "Não foi possível carregar os repositórios agora. Tente novamente mais tarde.",
        repositoriesEmpty: "Nenhum repositório público encontrado.",
        allRepositories: "Ver todos os repositórios no GitHub →",
        viewRepository: "Ver repositório →",
        experienceEyebrow: "EXPERIÊNCIA PROFISSIONAL",
        experienceTitle: "Minha trajetória profissional.",
        cercredDates: "Jan/2023 — Atual",
        cercredRole: "Analista de Sistemas",
        cercredContext: "Alocada na Caixa Econômica Federal por meio de contrato de prestação de serviços decorrente de licitação.",
        cercredPoint1: "Atuação na modernização de três sistemas corporativos da Caixa, migrando do .NET Framework 4.5 para .NET 8: treinamento de operadores, monitoramento operacional e gestão de chamados de manutenção.",
        cercredPoint2: "Desenvolvimento e manutenção de interfaces com React e Angular, JavaScript, TypeScript, HTML e CSS, integrando páginas e componentes a APIs.",
        cercredPoint3: "Desenvolvimento do novo site institucional da CERCRED com Laravel 12, PHP 8.2+ e Blade, reutilizando o HTML e CSS da versão estática original.",
        cercredPoint4: "Desenvolvimento, manutenção e integração de APIs REST e microsserviços, incluindo processamento assíncrono com RabbitMQ.",
        cercredPoint5: "Investigação de incidentes com debugging e análise de causa-raiz; modelagem e otimização de consultas em SQL Server, PostgreSQL e MySQL.",
        cercredPoint6: "Aplicação de Clean Code, SOLID, Design Patterns, DDD, Clean Architecture, testes automatizados e TDD.",
        cercredPoint7: "Atuação como Git Master, coordenando práticas de GitFlow e Azure DevOps, branches, code reviews, builds e publicações.",
        cercredPoint8: "Utilização de Docker, Kubernetes, AWS EC2 e assistentes de IA em equipes que trabalham com Scrum e Kanban.",
        thomsonDates: "Set/2021 — Jan/2023",
        thomsonRole: "Estagiária de QA",
        thomsonPoint1: "Desenvolvimento e execução de testes automatizados com Selenium para validar funcionalidades das aplicações.",
        thomsonPoint2: "Testes de APIs, integrações e fluxos end-to-end; identificação, reprodução, análise e documentação de defeitos.",
        thomsonPoint3: "Comunicação de bugs aos desenvolvedores e colaboração na investigação de falhas e garantia da qualidade.",
        thomsonPoint4: "Validação de dados e resultados de processamento por meio de consultas SQL em MySQL e SQL Server.",
        aueDates: "Jan/2021 — Set/2021",
        aueRole: "Desenvolvedora de Software",
        auePoint1: "Desenvolvimento back-end com C#, Visual Basic e .NET Framework 4.5.",
        auePoint2: "Desenvolvimento de APIs REST com Java e modelagem de bancos relacionais em MySQL e PostgreSQL.",
        auePoint3: "Manutenção e evolução de aplicações, correção de problemas e elaboração de documentação técnica e manuais.",
        educationEyebrow: "FORMAÇÃO",
        educationTitle: "Formação acadêmica.",
        mbaDates: "Conclusão prevista: out/2027",
        mbaTitle: "MBA em Engenharia de Software",
        mbaInstitution: "USP",
        degreeDates: "Concluído",
        degreeTitle: "Análise e Desenvolvimento de Sistemas",
        degreeInstitution: "Faculdades Integradas Vianna Júnior",
        contactEyebrow: "CONTATO",
        contactTitle: "Vamos criar algo incrível.",
        contactDescription: "Tem interesse em trabalharmos juntos? Entre em contato.",
        whatsapp: "WhatsApp",
        copyright: "Todos os direitos reservados."
    }
};

const languageToggle = document.querySelector(".language-toggle");
const languagePreferenceKey = "portfolio-language";

function getInitialLanguage() {
    const savedLanguage = window.localStorage.getItem(languagePreferenceKey);

    if (savedLanguage === "en" || savedLanguage === "pt") {
        return savedLanguage;
    }

    const preferredLanguage = navigator.languages && navigator.languages.length
        ? navigator.languages[0]
        : navigator.language;

    return /^pt(?:-|$)/i.test(preferredLanguage) ? "pt" : "en";
}

function setLanguage(language, savePreference) {
    const dictionary = translations[language];
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en";

    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const key = element.dataset.i18n;
        element.textContent = dictionary[key];
    });

    document.querySelectorAll("[data-i18n-content]").forEach((element) => {
        const key = element.dataset.i18nContent;
        element.setAttribute("content", dictionary[key]);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
        const key = element.dataset.i18nAlt;
        element.setAttribute("alt", dictionary[key]);
    });

    if (languageToggle) {
        const nextLanguage = language === "pt" ? "en" : "pt";
        languageToggle.textContent = nextLanguage.toUpperCase();
        languageToggle.setAttribute("aria-label", dictionary[nextLanguage === "pt" ? "switchToPortuguese" : "switchToEnglish"]);
    }

    if (savePreference) {
        window.localStorage.setItem(languagePreferenceKey, language);
    }

    renderGitHubRepositories();
}

let githubRepositories = null;

function renderGitHubRepositories() {
    const repositoryList = document.getElementById("github-projects-list");
    const repositoryStatus = document.getElementById("repository-status");

    if (!repositoryList || !repositoryStatus || !githubRepositories) {
        return;
    }

    const language = document.documentElement.lang === "pt-BR" ? "pt" : "en";
    const dictionary = translations[language];
    repositoryList.replaceChildren();

    if (githubRepositories.length === 0) {
        repositoryStatus.textContent = dictionary.repositoriesEmpty;
        return;
    }

    githubRepositories.forEach((repository) => {
        const card = document.createElement("article");
        card.className = "project-card";

        const info = document.createElement("div");
        info.className = "project-info";

        const title = document.createElement("h3");
        title.textContent = repository.name;

        const description = document.createElement("p");
        description.textContent = repository.description || (language === "pt" ? "Repositório público no GitHub." : "Public GitHub repository.");

        const metadata = document.createElement("span");
        metadata.textContent = repository.language || (language === "pt" ? "Código" : "Code");

        const link = document.createElement("a");
        link.className = "highlight-link";
        link.href = repository.html_url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = dictionary.viewRepository;

        info.append(title, description, metadata, link);
        card.append(info);
        repositoryList.append(card);
    });

    repositoryStatus.textContent = "";
}

async function loadGitHubRepositories() {
    const repositoryStatus = document.getElementById("repository-status");

    if (!repositoryStatus) {
        return;
    }

    try {
        const repositories = [];
        let page = 1;
        let hasMorePages = true;

        while (hasMorePages) {
            const response = await fetch(`https://api.github.com/users/gabismenezzes/repos?per_page=100&page=${page}&sort=updated`, {
                headers: { Accept: "application/vnd.github+json" }
            });

            if (!response.ok) {
                throw new Error(`GitHub API responded with ${response.status}`);
            }

            const pageRepositories = await response.json();
            repositories.push(...pageRepositories);
            hasMorePages = pageRepositories.length === 100;
            page += 1;
        }

        githubRepositories = repositories;
        renderGitHubRepositories();
    } catch (error) {
        const language = document.documentElement.lang === "pt-BR" ? "pt" : "en";
        repositoryStatus.textContent = translations[language].repositoriesError;
        console.error("Unable to load GitHub repositories:", error);
    }
}

setLanguage(getInitialLanguage(), false);
loadGitHubRepositories();

if (languageToggle) {
    languageToggle.addEventListener("click", () => {
        const nextLanguage = document.documentElement.lang === "pt-BR" ? "en" : "pt";
        setLanguage(nextLanguage, true);
    });
}
