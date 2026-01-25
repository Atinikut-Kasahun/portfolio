import { Github, Linkedin, Send } from 'lucide-react';

interface HeaderProps {
    activeSection: string;
}

export default function Header({ activeSection }: HeaderProps) {
    const navItems = [
        { label: 'About', href: '#about' },
        { label: 'Experience', href: '#experience' },
        { label: 'Projects', href: '#projects' },
    ];

    const socialLinks = [
        {
            name: 'GitHub',
            href: 'https://github.com/Atinikut-Kasahun',
            icon: <Github size={24} />
        },
        {
            name: 'LinkedIn',
            href: 'https://www.linkedin.com/in/atinkut-kasahun-960b66334',
            icon: <Linkedin size={24} />
        },
        {
            name: 'Telegram',
            href: 'https://t.me/te3212',
            icon: <Send size={24} />
        },
    ];

    return (
        <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
            <div>
                <h1 className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">
                    Atinikut Kasahun
                </h1>
                <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-200 sm:text-xl">
                    Fullstack Developer
                </h2>
                <p className="mt-4 max-w-xs leading-normal text-slate-400">
                    I build accessible, pixel-perfect digital experiences for the web.
                </p>

                <nav className="nav hidden lg:block" aria-label="In-page jump links">
                    <ul className="mt-16 w-max text-xs font-bold uppercase tracking-widest text-slate-500">
                        {navItems.map((item) => {
                            const isActive = activeSection === item.label.toLowerCase();
                            return (
                                <li key={item.label} className="mb-4">
                                    <a className="group flex items-center py-3" href={item.href}>
                                        <span className={`mr-4 h-px transition-all motion-reduce:transition-none ${isActive ? 'w-16 bg-slate-200' : 'w-8 bg-slate-600 group-hover:w-16 group-hover:bg-slate-200'
                                            }`}></span>
                                        <span className={`transition-all motion-reduce:transition-none ${isActive ? 'text-slate-200' : 'group-hover:text-slate-200'
                                            }`}>
                                            {item.label}
                                        </span>
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
            </div>

            <ul className="ml-1 mt-8 flex items-center gap-5 text-slate-400">
                {socialLinks.map((link) => (
                    <li key={link.name}>
                        <a
                            href={link.href}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="hover:text-slate-200 transition-colors"
                            aria-label={link.name}
                        >
                            {link.icon}
                        </a>
                    </li>
                ))}
            </ul>
        </header>
    );
}