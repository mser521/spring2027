import { withBasePath } from '@/lib/base-path';

type HeroIcon = 'book' | 'check' | 'layers' | 'calendar';

interface CourseHeroProps {
  title: string;
  description: string;
  detail?: string;
  icon?: HeroIcon;
}

export default function CourseHero({ title, description, detail }: CourseHeroProps) {
  return (
    <section className="relative isolate left-1/2 -mt-5 w-screen -translate-x-1/2 overflow-hidden border-b border-line bg-[#e1ecf9] pt-8 pb-12 text-ink dark:bg-[#132944] dark:text-white sm:-mt-7 sm:pt-11 sm:pb-16">
      <div
        className="pointer-events-none absolute -bottom-6 right-0 hidden h-20 w-[66%] select-none [mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.15)_16%,rgba(0,0,0,0.5)_36%,black_60%)] sm:-bottom-8 sm:h-28 md:block"
        aria-hidden="true"
      >
        <img
          src={withBasePath('/images/footer/mtn-back.svg')}
          alt=""
          className="absolute inset-x-0 top-0 h-full w-full object-cover object-top opacity-75"
        />
        <img
          src={withBasePath('/images/footer/mtn-middle.svg')}
          alt=""
          className="absolute inset-x-0 top-0 h-full w-full object-cover object-top"
        />
        <img
          src={withBasePath('/images/footer/mtn-front-hero.svg')}
          alt=""
          className="absolute inset-x-0 top-0 h-full w-full object-cover object-top"
        />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="font-display text-3xl leading-[1.1] font-bold tracking-tight text-[#002855] dark:text-white sm:text-[42px] lg:text-[48px]">{title}</h1>
          <p className="mt-2 text-base text-ink/80 dark:text-blue-tint">{description}</p>
          {detail && <p className="mt-1 text-sm text-muted dark:text-daybreak">{detail}</p>}
        </div>
      </div>
    </section>
  );
}
