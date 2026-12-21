import { ReactNode } from 'react';
import CoursePageLayout from './CoursePageLayout';

export default function ScheduleLayout({ children }: { children: ReactNode }) {
  return <CoursePageLayout>{children}</CoursePageLayout>;
}
