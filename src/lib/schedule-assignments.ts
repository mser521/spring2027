import { getAllPostIds, getPostData } from '@/lib/markdown';
import externalAssignments from '../../content/config/external-assignments.json';

export interface ScheduleAssignment {
  id: string;
  num?: string;
  title: string;
  due_date?: string;
  type?: string;
  draft?: number;
  excluded?: boolean;
  external_url?: string;
  hide_from_list?: number;
}

export async function getScheduleAssignments(): Promise<ScheduleAssignment[]> {
  const assignmentIds = getAllPostIds('assignments');

  const markdownAssignments: ScheduleAssignment[] = await Promise.all(
    assignmentIds.map(async ({ params }) => {
      const postData = await getPostData(params.id, 'assignments');
      return {
        id: params.id,
        num: postData.num,
        title: postData.title,
        due_date: postData.due_date,
        type: postData.type,
        draft: postData.draft,
        excluded: postData.excluded,
        hide_from_list: postData.hide_from_list,
      };
    })
  );

  return [...markdownAssignments, ...(externalAssignments as ScheduleAssignment[])];
}
