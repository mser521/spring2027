import { getCourseConfig } from '@/lib/config';

type HeroIcon = 'book' | 'check' | 'layers' | 'calendar';

const artwork: Record<HeroIcon, string> = {
  book: 'M12 7c-2-2-5-3-9-2v13c4-1 7 0 9 2 2-2 5-3 9-2V5c-4-1-7 0-9 2Zm0 0v13',
  check: 'M5 4h14v17H5V4Zm4 0V3h6v1m-6 9 2 2 4-4',
  layers: 'm12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5',
  calendar: 'M7 3v4m10-4v4M3 10h18M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z',
};

interface CourseHeroProps {
  title: string;
  description: string;
  detail?: string;
  icon?: HeroIcon;
}

export default function CourseHero({ title, description, detail, icon = 'book' }: CourseHeroProps) {
  const course = getCourseConfig();

  return (
    <section className="relative isolate overflow-hidden rounded-2xl bg-ink px-5 py-5 text-white sm:px-8 sm:py-6 lg:px-9">
      <svg aria-hidden="true" viewBox="0 0 420 220" fill="none" className="pointer-events-none absolute right-0 bottom-0 hidden h-full w-auto md:block">
        <circle cx="303" cy="107" r="122" className="fill-bulldog" />
        <circle cx="303" cy="107" r="148" className="stroke-morning" opacity=".5" />
        <circle cx="303" cy="107" r="174" className="stroke-morning" opacity=".3" />
        <rect x="246" y="45" width="127" height="126" rx="20" transform="rotate(12 309 108)" className="fill-evening stroke-morning" />
        <rect x="231" y="44" width="127" height="126" rx="20" transform="rotate(-8 294 107)" className="fill-blue-tint stroke-daybreak" />
        <path d={artwork[icon]} transform="translate(262 72) scale(2.666)" className="stroke-bulldog" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M197 70v18m-9-9h18m194 66v20m-10-10h20" className="stroke-morning" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <div className="relative md:max-w-[62%]">
        <p className="mb-2 flex items-center gap-2 text-sm font-bold tracking-[.1em] text-daybreak uppercase">
          <span className="size-2 rounded-full bg-morning" />
          {course.courseNumber} <span aria-hidden="true">·</span> {course.semester}
        </p>
        <h1 className="font-display text-3xl leading-[1.1] font-bold tracking-tight text-white sm:text-[42px] lg:text-[48px]">{title}</h1>
        <p className="mt-2 text-base text-blue-tint">{description}</p>
        {detail && <p className="mt-1 text-sm text-daybreak">{detail}</p>}
      </div>
    </section>
  );
}
