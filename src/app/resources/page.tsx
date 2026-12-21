import CoursePageLayout from '@/components/CoursePageLayout';
import ResourcesContent from '@/components/ResourcesContent';
import { getCourseResourceGroups } from '@/lib/course-resources';

export default function ResourcesPage() {
  return (
    <CoursePageLayout>
      <ResourcesContent groups={getCourseResourceGroups()} />
    </CoursePageLayout>
  );
}
