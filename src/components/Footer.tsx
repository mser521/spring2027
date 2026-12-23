import { withBasePath } from '@/lib/base-path';

export default function Footer() {
  return (
    <footer className="relative mt-auto w-full overflow-hidden pt-16 sm:pt-24">
      <div className="pointer-events-none relative h-28 w-full select-none sm:h-40 md:h-48" aria-hidden="true">
        <img
          src={withBasePath('/images/footer/mtn-back.svg')}
          alt=""
          className="absolute inset-x-0 top-0 h-full w-full object-cover object-top"
        />
        <img
          src={withBasePath('/images/footer/mtn-middle.svg')}
          alt=""
          className="absolute inset-x-0 top-0 h-full w-full object-cover object-top"
        />
        <img
          src={withBasePath('/images/footer/mtn-front.svg')}
          alt=""
          className="absolute inset-x-0 top-0 h-full w-full object-cover object-top"
        />
      </div>
      <div className="bg-[#003da5] px-4 py-4 text-center text-xs font-medium text-white/90">
        UNC Asheville · MSER 521: Visualizing &amp; Communicating Data
      </div>
    </footer>
  );
}

