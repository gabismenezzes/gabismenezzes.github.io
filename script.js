
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

const translations = {
    en: {
        pageTitle: "Gabriella Silva | Software Engineer",
        metaDescription: "Gabriella Silva - Software Engineer and Full Stack Developer.",
        navAbout: "About",
        navSkills: "Skills",
        navProjects: "Projects",
        navExperience: "Experience",
        navContact: "Contact",
        navButton: "Let's talk!",
        switchToPortuguese: "Switch language to Portuguese",
        switchToEnglish: "Switch language to English",
        heroEyebrow: "SOFTWARE ENGINEER",
        heroGreeting: "Hi, I'm",
        heroHeadline: "I build software solutions.",
        heroDescription: "Full Stack Developer specializing in .NET, backend engineering and modern web technologies. Passionate about software architecture and AI.",
        heroProjectsButton: "Explore my work",
        heroContactButton: "Get in touch",
        aboutEyebrow: "ABOUT ME",
        aboutTitle: "Engineering with purpose.",
        aboutDescription: "I'm a Software Developer with professional experience building and maintaining software applications, REST APIs and integrations. My main expertise is backend development using C# and .NET, combined with frontend technologies such as Angular, React and TypeScript. I also have experience with distributed systems, cloud technologies, CI/CD and AI-assisted software development.",
        skillsEyebrow: "TECHNICAL EXPERTISE",
        skillsTitle: "Technologies I work with.",
        backend: "Backend",
        frontend: "Frontend",
        databases: "Databases",
        architecture: "Architecture",
        cloudDevops: "Cloud & DevOps",
        artificialIntelligence: "Artificial Intelligence",
        projectsEyebrow: "SELECTED WORK",
        projectsTitle: "Featured projects.",
        apiTitle: "Enterprise REST API",
        apiImageAlt: ".NET API project",
        apiDescription: "A backend application demonstrating Clean Architecture, authentication, validation and automated testing.",
        viewProject: "View project →",
        platformTitle: "Full Stack Platform",
        platformImageAlt: "Full Stack platform",
        platformDescription: "A web application integrating frontend and backend services with business-oriented features.",
        microservicesTitle: "Distributed Systems",
        microservicesImageAlt: "Microservices architecture",
        microservicesDescription: "A microservices demonstration featuring asynchronous communication and message processing.",
        experienceEyebrow: "PROFESSIONAL JOURNEY",
        experienceTitle: "Experience & Education.",
        currentSince: "2023 — Present",
        jobTitle: "Software Developer",
        experienceDescription: "Software development, .NET applications, integrations, APIs and automation.",
        degreeSystems: "Systems Analysis and Development",
        expected2027: "Expected 2027",
        degreeMba: "MBA in Software Engineering",
        contactEyebrow: "CONTACT",
        contactTitle: "Let's build something great.",
        contactDescription: "Interested in working together? Feel free to connect with me.",
        emailButton: "Send me an email",
        copyright: "All rights reserved."
    },
    pt: {
        pageTitle: "Gabriella Silva | Engenheira de Software",
        metaDescription: "Gabriella Silva - Engenheira de Software e Desenvolvedora Full Stack.",
        navAbout: "Sobre",
        navSkills: "Habilidades",
        navProjects: "Projetos",
        navExperience: "Experiência",
        navContact: "Contato",
        navButton: "Vamos conversar!",
        switchToPortuguese: "Mudar idioma para português",
        switchToPortuguese: "Mudar idioma para português",
        switchToEnglish: "Mudar idioma para inglês",
        heroEyebrow: "ENGENHEIRA DE SOFTWARE",
        heroGreeting: "Olá, sou",
        heroHeadline: "Crio soluções de software.",
        heroDescription: "Desenvolvedora Full Stack com foco em .NET, engenharia de back-end e tecnologias web modernas. Apaixonada por arquitetura de software e inteligência artificial.",
        heroProjectsButton: "Conheça meus projetos",
        heroContactButton: "Entre em contato",
        aboutEyebrow: "SOBRE MIM",
        aboutTitle: "Engenharia com propósito.",
        aboutDescription: "Sou desenvolvedora de software com experiência profissional na criação e manutenção de aplicações, APIs REST e integrações. Minha principal especialidade é o desenvolvimento back-end com C# e .NET, aliado a tecnologias front-end como Angular, React e TypeScript. Também tenho experiência com sistemas distribuídos, tecnologias em nuvem, CI/CD e desenvolvimento de software com auxílio de IA.",
        skillsEyebrow: "CONHECIMENTOS TÉCNICOS",
        skillsTitle: "Tecnologias com que trabalho.",
        backend: "Back-end",
        frontend: "Front-end",
        databases: "Bancos de dados",
        architecture: "Arquitetura",
        cloudDevops: "Nuvem e DevOps",
        artificialIntelligence: "Inteligência artificial",
        projectsEyebrow: "PROJETOS EM DESTAQUE",
        projectsTitle: "Projetos selecionados.",
        apiTitle: "API REST corporativa",
        apiImageAlt: "Projeto de API .NET",
        apiDescription: "Aplicação back-end que demonstra Arquitetura Limpa, autenticação, validação e testes automatizados.",
        viewProject: "Ver projeto →",
        platformTitle: "Plataforma Full Stack",
        platformImageAlt: "Plataforma Full Stack",
        platformDescription: "Aplicação web que integra serviços front-end e back-end com funcionalidades voltadas para negócios.",
        microservicesTitle: "Sistemas distribuídos",
        microservicesImageAlt: "Arquitetura de microsserviços",
        microservicesDescription: "Demonstração de microsserviços com comunicação assíncrona e processamento de mensagens.",
        experienceEyebrow: "TRAJETÓRIA PROFISSIONAL",
        experienceTitle: "Experiência e formação.",
        currentSince: "2023 — Atualmente",
        jobTitle: "Desenvolvedora de Software",
        experienceDescription: "Desenvolvimento de software, aplicações .NET, integrações, APIs e automação.",
        degreeSystems: "Análise e Desenvolvimento de Sistemas",
        expected2027: "Conclusão prevista para 2027",
        degreeMba: "MBA em Engenharia de Software",
        contactEyebrow: "CONTATO",
        contactTitle: "Vamos criar algo incrível.",
        contactDescription: "Tem interesse em trabalharmos juntos? Entre em contato.",
        emailButton: "Envie um e-mail",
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
}

setLanguage(getInitialLanguage(), false);

if (languageToggle) {
    languageToggle.addEventListener("click", () => {
        const nextLanguage = document.documentElement.lang === "pt-BR" ? "en" : "pt";
        setLanguage(nextLanguage, true);
    });
}
