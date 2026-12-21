import ScheduleLayout from '@/components/ScheduleLayout';
import ScheduleContent from '@/components/ScheduleContent';
import { getScheduleAssignments } from '@/lib/schedule-assignments';
import { getTopics } from '@/lib/topics';

export default async function SchedulePage() {
  const [topics, assignments] = await Promise.all([
    getTopics(),
    getScheduleAssignments(),
  ]);

  return (
    <ScheduleLayout>
      <ScheduleContent topics={topics} assignments={assignments} />
    </ScheduleLayout>
  );
}
