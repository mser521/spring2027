import { ReactNode } from 'react';
import Footer from './Footer';

export default function CoursePageLayout({ children }: { children: ReactNode }) {
  return (
    <div className="course-page schedule-page min-h-[calc(100vh-4rem)]">
      <div className="mx-auto w-full max-w-[1184px] px-4 pt-5 pb-12 sm:px-8 sm:pt-7">
        {children}
        <Footer />
      </div>
    </div>
  );
}
