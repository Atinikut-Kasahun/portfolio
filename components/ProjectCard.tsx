import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

interface ProjectProps {
    title: string;
    description: string;
    tech: string[];
    image: string;
    link: string;
}

export default function ProjectCard({ title, description, tech, image, link }: ProjectProps) {
    return (
        <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 mb-12 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
            {/* The Background Glow - Added drop-shadow for depth */}
            <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"></div>

            {/* Thumbnail Image - Added aspect ratio control */}
            <div className="relative z-10 sm:col-span-2 mt-1 border-2 border-slate-200/10 rounded transition group-hover:border-slate-200/30 overflow-hidden aspect-video">
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    unoptimized={image.startsWith('http')}
                />
            </div>

            <div className="z-10 sm:col-span-6">
                <h3 className="font-medium leading-snug text-slate-200">
                    <a href={link} className="inline-flex items-baseline font-medium leading-tight text-slate-200 hover:text-teal-300 group/link text-base">
                        {/* The "Invisible" link that fills the whole rectangle */}
                        <span className="absolute -inset-x-4 -inset-y-4 hidden rounded md:-inset-x-6 md:-inset-y-6 lg:block"></span>
                        <span className="inline-block">
                            {title}
                            <ArrowUpRight className="inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 motion-reduce:transition-none ml-1 translate-y-px" />
                        </span>
                    </a>
                </h3>

                <p className="mt-2 text-sm leading-normal text-slate-400">
                    {description}
                </p>

                <ul className="mt-2 flex flex-wrap gap-2" aria-label="Technologies used">
                    {tech.map((t) => (
                        <li key={t} className="rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">
                            {t}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}