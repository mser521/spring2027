export interface CourseAssignment {
  id: string;
  num?: string;
  title: string;
  excerpt?: string;
  date?: string;
  due_date?: string;
  type?: string;
  assigned?: string;
  notes?: string;
  draft?: number;
  external_url?: string;
  excluded?: boolean;
  no_render?: number;
  hide_from_list?: number;
}

export function assignmentLabel(assignment: Pick<CourseAssignment, 'type' | 'num' | 'title'>): string {
  const kind = assignment.type
    ? assignment.type.toLowerCase() === 'assignment'
      ? 'Homework'
      : assignment.type.replace(/\b\w/g, (char) => char.toUpperCase())
    : '';

  if (kind && assignment.num) return `${kind} ${assignment.num}`;
  if (kind) return kind;
  return assignment.title;
}
