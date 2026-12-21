import CoursePageLayout from '@/components/CoursePageLayout';
import AssignmentsContent from '@/components/AssignmentsContent';
import { getCourseAssignments } from '@/lib/course-assignments';

export default async function AssignmentsPage() {
  const assignments = await getCourseAssignments();

  return (
    <CoursePageLayout>
      <AssignmentsContent assignments={assignments} />
    </CoursePageLayout>
  );
}
