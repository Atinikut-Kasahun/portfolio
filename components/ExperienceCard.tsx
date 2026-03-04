import React from 'react';

interface Props {
    date: string;
    title: string;
    company: string;
    description: string;
    tech: string[];
    link?: string;
}

export default function ExperienceCard({ date, title, company, description, tech, link }: Props) {
    return (
        <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 mb-12 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">

            {/* 1. The Rectangle Hover Background */}
            <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"></div>

            {/* Date Column */}
            <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-2">
                {date}
            </header>

            {/* Content Column */}
            <div className="z-10 sm:col-span-6">
                <h3 className="font-medium leading-snug text-slate-200">
                    <div>
                        <a
                            className={`inline-flex items-baseline font-medium leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300 group/link text-base ${!link ? 'pointer-events-none' : ''}`}
                            href={link || undefined}
                            target="_blank"
                            rel="noreferrer"
                        >
                            {/* 2. This span expands the clickable area to the whole rectangle */}
                            {link && <span className="absolute -inset-x-4 -inset-y-4 hidden rounded md:-inset-x-6 md:-inset-y-6 lg:block"></span>}

                            <span>
                                {title} ·{" "}
                                <span className="inline-block">
                                    {company}
                                    {/* 3. The Animated Arrow Icon */}
                                    {link && (
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 20 20"
                                            fill="currentColor"
                                            className="inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 motion-reduce:transition-none ml-1 translate-y-px"
                                            aria-hidden="true"
                                        >
                                            <path fillRule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clipRule="evenodd"></path>
                                        </svg>
                                    )}
                                </span>
                            </span>
                        </a>
                    </div>
                </h3>

                <p className="mt-2 text-sm leading-normal text-slate-400">
                    {description}
                </p>

                {/* Technology Pills */}
                <ul className="mt-2 flex flex-wrap gap-2" aria-label="Technologies used">
                    {tech.map((item) => (
                        <li
                            key={item}
                            className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300"
                        >
                            {item}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}