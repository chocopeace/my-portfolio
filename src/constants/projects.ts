export type ProjectGalleryImage = {
    src: string;
    label: string;
};

export type Project = {
    folder: string;
    title: string;
    description: string;
    technologies: string[];
    highlights?: string[];
    repository: "public" | "private";
    github?: string;
    demo?: string;
    caseStudy?: string;
};

export type ProjectWithImages = Project & { images: ProjectGalleryImage[] };

export const PROJECTS: Project[] = [
    {
        folder: "mpu",
        title: "MPU Payment Gateway",
        description:
            "Contributed to Myanmar Payment Union's e-commerce gateway, including partner integrations, card-payment workflows, and transaction confirmation.",
        highlights: [
            "Online card enrollment and enrollment inquiry",
            "Admin, member, and merchant portals for transaction reporting",
            "Batch settlement and dispute-file processing",
        ],
        technologies: ["C#", "JavaScript", "jQuery", "ASP.NET MVC", ".NET Framework", "WCF", "Entity Framework", "SQL Server"],
        repository: "private",
    },
    {
        folder: "aml",
        title: "AML (Anti-Money Laundering)",
        description:
            "Analyzed business requirements and transaction rules for an anti-money laundering platform used in customer onboarding and payment monitoring.",
        highlights: [
            "Customer onboarding, KYC, and sanctions screening",
            "Payment screening and rule-based transaction alerts",
            "Risk scoring, risk history, and compliance reporting",
        ],
        technologies: ["C#", "Blazor Server", "MudBlazor", "ASP.NET Core", ".NET 10", "EF Core", "SQL Server", "Elasticsearch"],
        repository: "private",
    },
    {
        folder: "eba",
        title: "EBA Electricity Bill Payment Gateway",
        description:
            "Implemented payment APIs, partner integrations, authentication, API key handling, and Swagger documentation.",
        technologies: ["C#", "ASP.NET Core", "REST APIs", "Swagger / OpenAPI"],
        repository: "private",
    },
    {
        folder: "ta-hr",
        title: "TA & HR Attendance System",
        description:
            "Developed attendance features and integrated ZKTeco fingerprint devices to synchronize employee attendance records with the HR system.",
        technologies: ["C#", "SQL Server", "ZKTeco SDK"],
        repository: "private",
    },
    {
        folder: "electric-billing",
        title: "Electric Billing System",
        description:
            "Built APIs for consumer and meter data, bill confirmation, and transactions. Implemented Excel validation and PostgreSQL bulk import for datasets of more than 500,000 rows.",
        technologies: ["ASP.NET Core", "PostgreSQL", "Excel", "REST APIs"],
        repository: "private",
    },
    {
        folder: "mcdc-billing",
        title: "MCDC Billing Management System",
        description:
            "Worked on municipal billing service integrations, transaction processing, backend APIs, data validation, and reporting.",
        technologies: ["ASP.NET Core", "PostgreSQL", "REST APIs"],
        repository: "private",
    },
    {
        folder: "online-business-license",
        title: "YCDC / MCDC Online Business License",
        description:
            "Built Angular modules for online business licensing and integrated them with backend APIs.",
        technologies: ["Angular", "REST APIs"],
        repository: "private",
    },
    {
        folder: "catv-sales",
        title: "CATV Sales System",
        description:
            "Worked on frontend features, backend APIs, and business workflows for the sales system.",
        technologies: ["Full-stack development", "REST APIs"],
        repository: "private",
    },
    {
        folder: "portfolio",
        title: "Developer Portfolio",
        description:
            "Built this responsive portfolio with a theme switcher, project summaries, and section navigation.",
        technologies: ["Next.js", "React", "Tailwind CSS", "Motion"],
        repository: "public",
        github: "https://github.com/chocopeace/my-portfolio",
    },
];
