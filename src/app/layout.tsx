import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {

      metadataBase: new URL(
        "http://localhost:3005"
    ),

    title: "Zin Thwe Soe | Backend Software Engineer",

    description:
        "Backend Software Engineer specializing in .NET, PostgreSQL, Docker, Redis and scalable enterprise applications.",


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
            "Zin Thwe Soe | Backend Software Engineer",

        description:
            "Building scalable backend systems using modern technologies.",

        type: "website",

        images: [
            "/og-image.png"
        ],

    },


    twitter: {

        card:
            "summary_large_image",

        title:
            "Zin Thwe Soe | Backend Software Engineer",

        description:
            "Backend Engineer Portfolio",

    },

};


export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {

    return (

        <html lang="en">

            <body>
                {children}
            </body>

        </html>

    );
}