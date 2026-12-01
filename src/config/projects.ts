interface FeaturedProject {
    background: string;
    createdByNico?: boolean;
    description: string;
    entityId?: string;
    href: string;
    icon: string;
    title: string;
}

export const featuredProjects: FeaturedProject[] = [
    {
        background: "#000000",
        createdByNico: true,
        description: "A fast, private .env editor for macOS.",
        href: "https://dotvar.nicoandrade.com/",
        icon: "/images/projects/dotvar.svg",
        title: "Dotvar",
    },
    {
        background: "#0069A8",
        description: "Build apps with your AI coding agent. Skip the repetitive setup.",
        href: "https://dinvolt.com",
        icon: "/images/projects/dinvolt.svg",
        title: "Dinvolt",
    },
    {
        background: "#000000",
        description: "The complete database to find dupes for your favorite perfumes.",
        entityId: "https://dufume.com/#website",
        href: "https://dufume.com",
        icon: "/images/projects/dufume.svg",
        title: "Dufume",
    },
    {
        background: "#D08700",
        description: "Share files instantly using your own S3-compatible storage.",
        href: "https://s3nding.nicoandrade.com",
        icon: "/images/projects/s3nding.svg",
        title: "S3nding",
    },
    {
        background: "#F8532D",
        description: "All the news and information from Argentina in a single page.",
        href: "https://qpaso.ar",
        icon: "/images/projects/qpaso.svg",
        title: "qpasó",
    },
    {
        background: "#4A90E2",
        description: "Club management software for memberships, payments, and access control.",
        entityId: "https://sedelab.com/#software",
        href: "https://sedelab.com",
        icon: "/images/projects/sedelab.svg",
        title: "Sedelab",
    },
    {
        background: "#000000",
        description: "WordPress shop for premium and free themes.",
        href: "https://quemalabs.com",
        icon: "/images/projects/quemalabs.svg",
        title: "Quema Labs",
    },
    {
        background: "#AD4253",
        createdByNico: true,
        description: "Free, private image optimizer for macOS. Just drag and drop.",
        href: "https://resim.nicoandrade.com/",
        icon: "/images/projects/resim-optimizer.svg",
        title: "Resim",
    },
];
