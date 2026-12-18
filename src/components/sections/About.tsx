import Container from "@/components/ui/Container";

const education = [
    {
        credential: "Bachelor of Science in Mathematics",
        institution: "University of East Yangon",
        period: "2013–2016",
    },
    {
        credential: "Diploma of Software Engineering",
        institution: "University of Yangon",
        period: "2016–2017",
    },
    {
        credential: "Software Solution Certificate",
        institution: "Gusto",
        period: "2016",
    },
];

export default function About() {
    return (
        <section id="about" className="scroll-mt-24 py-24">
            <Container>
                <div className="grid gap-12 lg:grid-cols-2">
                    <div>
                        <h2 className="text-4xl font-bold">About me</h2>
                        <p className="mt-6 text-lg leading-8 text-slate-400">
                            I develop web APIs and enterprise applications for payments,
                            billing, HR, and public services. My work covers partner
                            integrations, transaction workflows, and large-volume data imports.
                        </p>
                        <p className="mt-4 text-lg leading-8 text-slate-400">
                            My background includes full-stack development with Angular,
                            biometric device integration, and backend development with
                            C# and ASP.NET Core.
                        </p>
                    </div>

                    <div className="rounded-3xl border border-slate-700 bg-slate-900/60 p-6 sm:p-8">
                        <h3 className="text-2xl font-bold">Education</h3>
                        <ul className="mt-4 divide-y divide-slate-500/20">
                            {education.map(({ credential, institution, period }) => (
                                <li key={credential} className="py-4 last:pb-0">
                                    <p className="font-semibold">{credential}</p>
                                    <p className="mt-1 text-sm text-slate-400">
                                        {institution} · {period}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </Container>
        </section>
    );
}
