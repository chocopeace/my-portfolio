import { CONTACT_INFO } from "@/constants/contact";

export const SOCIAL_LINKS = CONTACT_INFO.map(({ label, href, icon }) => ({
    name: label,
    href,
    icon,
}));
