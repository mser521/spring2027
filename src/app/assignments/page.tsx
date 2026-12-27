import CoursePageLayout from '@/components/CoursePageLayout';
import AssignmentsContent from '@/components/AssignmentsContent';
import { getCourseAssignments } from '@/lib/course-assignments';
import { getQuickLinks, getSiteMetadata } from '@/lib/site-metadata';

export default async function AssignmentsPage() {
  const assignments = await getCourseAssignments();

  return (
    <CoursePageLayout>
      <AssignmentsContent assignments={assignments} metadata={getSiteMetadata()} quickLinks={getQuickLinks()} />
    </CoursePageLayout>
  );
}
