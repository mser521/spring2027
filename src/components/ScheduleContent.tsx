'use client'

import { useState, useEffect, useLayoutEffect, useMemo } from 'react';
import PageHeader from '@/components/PageHeaderExpandable';
import Week from '@/components/schedule-entry/Week';
import DiscussionQuestions from '@/components/schedule-entry/DiscussionQuestions';
import { useExpandedSet } from '@/hooks/useExpandedSet';

import { Topic, TopicWeek } from '@/lib/topics';

interface ScheduleContentProps {
  topics: Topic[];
}

function weekKeyFor(week: TopicWeek) {
  return `week-${week.id}`;
}

function weeksFor(topic: Topic): TopicWeek[] {
  if (topic.weeks && topic.weeks.length > 0) return topic.weeks;
  return [{
    id: `topic-${topic.id}`,
    number: topic.id,
    title: topic.title,
    dateRange: '',
    startDate: '',
    endDate: '',
    meetings: topic.meetings,
  }];
}

export default function ScheduleContent({ topics }: ScheduleContentProps) {
  const [weekStates, setWeekStates] = useState<Record<string, boolean>>({});
  const [studyQuestionStates, setStudyQuestionStates] = useState<Record<string, boolean>>({});

  const topicKeys = useMemo(
    () => topics.map((topic) => String(topic.id)),
    [topics]
  );

  const {
    expanded: expandedTopics,
    toggle: toggleTopic,
    expandAll: expandAllTopics,
    collapseAll: collapseAllTopics,
  } = useExpandedSet();

  const [isExpandedAll, setIsExpandedAll] = useState(false);

  useLayoutEffect(() => {
    if (typeof window === 'undefined') return;

    const savedStates: Record<string, boolean> = {};
    const topicsWithExpandedWeeks: string[] = [];

    topics.forEach((topic) => {
      let topicHasExpandedWeek = false;
      weeksFor(topic).forEach((week) => {
        const weekKey = weekKeyFor(week);
        const savedState = localStorage.getItem(weekKey);
        if (savedState !== null) {
          const expanded = JSON.parse(savedState);
          savedStates[weekKey] = expanded;
          if (expanded) topicHasExpandedWeek = true;
        }
      });
      if (topicHasExpandedWeek) {
        topicsWithExpandedWeeks.push(String(topic.id));
      }
    });
    setWeekStates(savedStates);
    expandAllTopics(topicsWithExpandedWeeks);
    setStudyQuestionStates(
      Object.fromEntries(topicsWithExpandedWeeks.map((id) => [id, true]))
    );
    setIsExpandedAll(
      topics.length > 0 && topicsWithExpandedWeeks.length === topics.length
    );

    requestAnimationFrame(() => {
      window.dispatchEvent(new CustomEvent('meeting-states-restored'));
    });
  }, [topics, expandAllTopics]);

  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));

    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });

    return () => observer.disconnect();
  }, []);

  const setWeekState = (weekKey: string, show: boolean) => {
    setWeekStates((prev) => ({
      ...prev,
      [weekKey]: show,
    }));
    if (typeof window !== 'undefined') {
      localStorage.setItem(weekKey, JSON.stringify(show));
    }
  };

  const setAllWeekStates = (expanded: boolean) => {
    const newStates: Record<string, boolean> = {};
    topics.forEach((topic) => {
      weeksFor(topic).forEach((week) => {
        const weekKey = weekKeyFor(week);
        newStates[weekKey] = expanded;
        localStorage.setItem(weekKey, JSON.stringify(expanded));
      });
    });
    setWeekStates(newStates);
  };

  const setAllStudyQuestionStates = (expanded: boolean) => {
    setStudyQuestionStates(
      Object.fromEntries(topicKeys.map((key) => [key, expanded]))
    );
  };

  const handleToggleAll = () => {
    const nextExpanded = !isExpandedAll;
    setIsExpandedAll(nextExpanded);
    if (nextExpanded) {
      expandAllTopics(topicKeys);
    } else {
      collapseAllTopics();
    }
    setAllWeekStates(nextExpanded);
    setAllStudyQuestionStates(nextExpanded);
  };

  const handleToggleStudyQuestions = (topicKey: string) => {
    setStudyQuestionStates((prev) => ({
      ...prev,
      [topicKey]: !prev[topicKey],
    }));
  };

  const handleToggleWeek = (topic: Topic, week: TopicWeek) => {
    const weekKey = weekKeyFor(week);
    const nextExpanded = !weekStates[weekKey];
    setWeekState(weekKey, nextExpanded);

    const topicKey = String(topic.id);
    if (nextExpanded && !expandedTopics.has(topicKey)) {
      toggleTopic(topicKey);
    }
  };

  return (
    <div className="space-y-6 schedule-content" suppressHydrationWarning>
      <PageHeader
        title="Course Schedule"
        excerpt="This schedule will definitely change over the course of the semester. Please continue to check back for updates."
        isExpandedAll={isExpandedAll}
        onToggleAll={handleToggleAll}
        isDark={isDark}
      />
      {topics.map((topic) => {
        const topicKey = String(topic.id);
        const moduleLabel = `MODULE ${String(topic.id).padStart(2, '0')}`;

        return (
          <div key={topic.id} id={`topic-${topic.id}`} className="pt-12 mb-16 first:pt-8">
            <div className="mb-5">
              <span className="inline-flex items-center rounded-full bg-violet-100 px-2.5 py-1 text-[11px] font-semibold tracking-[0.14em] text-violet-700 dark:bg-violet-900/50 dark:text-violet-200">
                {moduleLabel}
              </span>
              <h2 className="!mt-3 !mb-2 text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100">
                {topic.title}
              </h2>
              {topic.description && (
                <div className="text-gray-500 dark:text-gray-400">
                  {typeof topic.description === 'string'
                    ? <p className="!mb-0">{topic.description}</p>
                    : topic.description}
                </div>
              )}
              <DiscussionQuestions
                discussionQuestions={topic.discussionQuestions}
                isDark={isDark}
                isExpanded={!!studyQuestionStates[topicKey]}
                onToggle={() => handleToggleStudyQuestions(topicKey)}
              />
            </div>

            <div className="space-y-3">
              {weeksFor(topic).map((week) => {
                const weekKey = weekKeyFor(week);
                const isWeekExpanded = !!weekStates[weekKey];

                return (
                  <Week
                    key={week.id}
                    week={week}
                    showDetails={isWeekExpanded}
                    setShowDetails={() => handleToggleWeek(topic, week)}
                  />
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
