type NavItemProps = {
  label: string;
  href: string;
};

export default function NavItem({
  label,
  href,
}: NavItemProps) {
  return (
    <a
      href={href}
      className="rounded-md px-3 py-2 text-sm font-medium text-slate-300 transition-all duration-300 hover:text-blue-400 hover:bg-slate-800 " >
      {label}
    </a>
  );
}