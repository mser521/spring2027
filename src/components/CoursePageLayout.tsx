import { ReactNode } from 'react';
import Footer from './Footer';

export default function CoursePageLayout({ children }: { children: ReactNode }) {
  return (
    <div className="course-page schedule-page flex min-h-[calc(100vh-4rem)] flex-col">
      <div className="mx-auto w-full max-w-7xl flex-1 px-4 pt-5 pb-12 sm:px-6 sm:pt-7 lg:px-8">
        {children}
      </div>
      <Footer />
    </div>
  );
}
