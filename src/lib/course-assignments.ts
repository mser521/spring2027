import { getAllPostIds, getPostData } from '@/lib/markdown';
import externalAssignments from '../../content/config/external-assignments.json';
import { CourseAssignment } from '@/lib/assignment-label';

export type { CourseAssignment };
export { assignmentLabel } from '@/lib/assignment-label';

export async function getCourseAssignments(): Promise<CourseAssignment[]> {
  const assignmentIds = getAllPostIds('assignments');

  const markdownAssignments: CourseAssignment[] = await Promise.all(
    assignmentIds.map(async ({ params }) => {
      const postData = await getPostData(params.id, 'assignments');
      return {
        id: params.id,
        num: postData.num,
        title: postData.title,
        excerpt: postData.excerpt,
        date: postData.date,
        due_date: postData.due_date,
        type: postData.type,
        assigned: postData.assigned,
        notes: postData.notes,
        draft: postData.draft,
        excluded: postData.excluded,
        no_render: postData.no_render,
        hide_from_list: postData.hide_from_list,
      };
    })
  );

  return [...markdownAssignments, ...(externalAssignments as CourseAssignment[])]
    .filter(
      (assignment) =>
        !assignment.excluded &&
        assignment.no_render !== 1 &&
        assignment.hide_from_list !== 1
    )
    .sort((a, b) => {
      if (a.due_date && b.due_date) {
        const dateComparison = a.due_date.localeCompare(b.due_date);
        if (dateComparison !== 0) return dateComparison;
      }
      if (a.due_date && !b.due_date) return -1;
      if (!a.due_date && b.due_date) return 1;
      const aNum = parseInt(a.num as string, 10) || 100000;
      const bNum = parseInt(b.num as string, 10) || 100000;
      return aNum - bNum;
    });
}
