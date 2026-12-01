import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { MainProjects } from "@/components/main-projects";
import { OldProjects } from "@/components/old-projects";
import { ProfileJsonLd } from "@/components/profile-json-ld";
import { Things } from "@/components/things";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
    alternates: { canonical: "/" },
    openGraph: {
        description: siteConfig.description,
        siteName: siteConfig.name,
        title: siteConfig.name,
        type: "profile",
        url: "/",
    },
};

export default function Home() {
    return (
        <div className="mx-auto flex max-w-5xl flex-col gap-12 px-4 sm:gap-20 sm:px-6 lg:gap-24 lg:px-8 xl:gap-30">
            <ProfileJsonLd />
            <Header />
            <Hero />
            <MainProjects />
            <OldProjects />
            <Things />
            <Footer />
        </div>
    );
}
