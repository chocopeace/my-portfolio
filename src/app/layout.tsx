import type { Metadata } from "next";
import { SITE_URL } from "@/constants/site";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";


export const metadata: Metadata = {

    metadataBase: SITE_URL,

    title: "Zin Thwe Soe | Senior Software Developer",

    description:
        "Senior Software Developer building web APIs and enterprise applications for payments, billing, and HR.",


    keywords: [
        "Backend Developer",
        ".NET Developer",
        "C# Developer",
        "ASP.NET Core",
        "PostgreSQL",
        "Docker",
        "Redis",
    ],


    authors: [
        {
            name: "Zin Thwe Soe",
        },
    ],


    openGraph: {

        title:
            "Zin Thwe Soe | Senior Software Developer",

        description:
            "Web APIs, payments, billing, and HR systems.",

        type: "website",

        images: [
            "/og-image.png"
        ],

    },


    twitter: {

        card:
            "summary_large_image",

        title:
            "Zin Thwe Soe | Senior Software Developer",

        description:
            "Senior Software Developer Portfolio",

    },

};


export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {

    return (

        <html lang="en" suppressHydrationWarning>

            <body>
                <ThemeProvider>
                    {children}
                </ThemeProvider>
            </body>

        </html>

    );
}