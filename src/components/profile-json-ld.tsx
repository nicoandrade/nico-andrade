import { featuredProjects } from "@/config/projects";
import { siteConfig } from "@/config/site";

const home = new URL(siteConfig.url).href;
const person = { "@id": `${home}#person` };
const website = { "@id": `${home}#website` };
const portrait = new URL(siteConfig.portrait, home).href;
const { dribbble, email, github, instagram, x } = siteConfig.links;

const profileGraph = {
    "@context": "https://schema.org",
    "@graph": [
        {
            ...website,
            "@type": "WebSite",
            inLanguage: "en",
            name: siteConfig.name,
            publisher: person,
            url: home,
        },
        {
            "@id": `${home}#profile`,
            "@type": "ProfilePage",
            inLanguage: "en",
            isPartOf: website,
            mainEntity: person,
            mentions: featuredProjects.map((project) => ({
                "@id": project.entityId,
                "@type": "CreativeWork",
                creator: project.createdByNico ? person : undefined,
                description: project.description,
                name: project.title,
                url: project.href,
            })),
            name: siteConfig.name,
            url: home,
        },
        {
            ...person,
            "@type": "Person",
            description: siteConfig.description,
            email: email.replace("mailto:", ""),
            image: portrait,
            name: siteConfig.name,
            sameAs: [github, dribbble, x, instagram],
            url: home,
        },
    ],
};

export function ProfileJsonLd() {
    return (
        <script
            // biome-ignore lint/security/noDangerouslySetInnerHtml: Escape HTML delimiters in the serialized JSON-LD.
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(profileGraph).replace(/</g, "\\u003c"),
            }}
            type="application/ld+json"
        />
    );
}
