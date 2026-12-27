"use client";

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { stripBasePath } from '@/lib/base-path';

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = stripBasePath(usePathname());
  
  useEffect(() => {
    const mainElement = document.querySelector('main');
    const htmlElement = document.documentElement;
    
    if (mainElement) {
      const isDetailWithToc = (pathname.startsWith('/exams/') && pathname !== '/exams') ||
                              pathname === '/repos-hidden';
      const isCoursePage = pathname === '/' ||
                           pathname === '/syllabus' ||
                           pathname === '/assignments' ||
                           pathname.startsWith('/assignments/') ||
                           pathname === '/quizzes' ||
                           pathname === '/resources' ||
                           pathname.startsWith('/resources/') ||
                           pathname === '/activities' ||
                           pathname.startsWith('/activities/');
      const isListPage = pathname === '/exams';
      
      if (isCoursePage) {
        mainElement.setAttribute('data-layout', 'course');
        htmlElement.classList.remove('content-layout-page');
      } else if (isDetailWithToc) {
        mainElement.setAttribute('data-layout', 'detail-with-toc');
        htmlElement.classList.add('content-layout-page');
      } else if (isListPage) {
        mainElement.setAttribute('data-layout', 'list');
        htmlElement.classList.add('content-layout-page');
      } else {
        mainElement.removeAttribute('data-layout');
        htmlElement.classList.remove('content-layout-page');
      }
    }
  }, [pathname]);

  return <>{children}</>;
}
