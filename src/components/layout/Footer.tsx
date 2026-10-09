import Container from "@/components/ui/Container";
import SocialLinks from "@/components/ui/SocialLinks";
import { FaArrowUp } from "react-icons/fa6";

const FOOTER_LINKS = [
{ label: "Home", href: "#home" },
{ label: "About", href: "#about" },
{ label: "Skills", href: "#skills" },
{ label: "Projects", href: "#projects" },
{ label: "Experience", href: "#experience" },
{ label: "Contact", href: "#contact" },
];

export default function Footer() {
return ( <footer className="border-t border-slate-800/80 bg-slate-950/60"> <Container> <div className="py-10 sm:py-12"> <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
{/* Branding */} <a
                         href="#home"
                         aria-label="ZSOE - Back to home"
                         className="group text-center md:text-left"
                     > <span className="text-2xl font-bold tracking-wider text-white transition-colors group-hover:text-blue-400">
ZSOE <span className="text-blue-400">.</span> </span>

                        <p className="mt-2 text-sm text-slate-400">
                            Backend Software Engineer
                        </p>
                    </a>

                    {/* Quick Navigation */}
                    <nav
                        aria-label="Footer navigation"
                        className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3"
                    >
                        {FOOTER_LINKS.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                className="text-sm text-slate-400 transition-colors hover:text-blue-400 focus-visible:outline-none focus-visible:text-blue-400"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>

                    {/* Social Links */}
                    <div className="flex justify-center">
                        <SocialLinks />
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-800/70 pt-6 sm:flex-row">
                    <p className="text-center text-xs leading-6 text-slate-500 sm:text-left">
                        © {new Date().getFullYear()} Zin Thwe Soe.
                        All rights reserved.
                    </p>

                    <a
                        href="#home"
                        className="inline-flex items-center gap-2 rounded-full border border-slate-800 px-4 py-2 text-xs font-medium text-slate-400 transition-all hover:border-blue-500/50 hover:text-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    >
                        Back to top
                        <FaArrowUp aria-hidden="true" />
                    </a>
                </div>
            </div>
        </Container>
    </footer>
);

}
