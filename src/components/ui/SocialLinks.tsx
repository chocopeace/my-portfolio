import Link from "next/link";
import SocialIcon from "./SocialIcon";
import { SOCIAL_LINKS } from "@/constants/social";

export default function SocialLinks() {
    return (
        <div className="flex items-center gap-7 py-3.5">

            {SOCIAL_LINKS.map((item) => (

                <Link
                    key={item.name}
                    href={item.href}
                    aria-label={item.name}
                    target={item.icon === "email" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="text-slate-400 transition-all duration-300 hover:scale-125 hover:text-blue-400"
                >
                    <SocialIcon icon={item.icon} />
                </Link>

            ))}

        </div>
    );
}