import { ReactNode } from 'react';
import Footer from './Footer';

export default function CoursePageLayout({ children }: { children: ReactNode }) {
  return (
    <div className="course-page schedule-page min-h-[calc(100vh-4rem)]">
      <div className="mx-auto w-full max-w-7xl px-4 pt-5 pb-12 sm:px-6 sm:pt-7 lg:px-8">
        {children}
        <Footer />
      </div>
    </div>
  );
}
