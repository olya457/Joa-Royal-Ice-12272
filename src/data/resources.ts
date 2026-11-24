export type LearningResource = {
  id: string;
  title: string;
  kind: 'Article' | 'Video' | 'PDF Guide';
  topic: string;
  publisher: string;
  summary: string;
  url: string;
  image: string;
};
export const resources: LearningResource[] = [
  {
    id: 'first-day',
    title: 'Your First Day of Skating',
    kind: 'PDF Guide',
    topic: 'Getting Started',
    publisher: 'Learn to Skate USA',
    summary:
      'A practical first-visit guide covering clothing, skate fit, lacing, and getting the most from a group lesson.',
    url: 'https://www.learntoskateusa.com/sites/default/files/2025-05/2024_LTS_FirstDayofSkating.pdf',
    image: 'snowflake-beginner-rink.png',
  },
  {
    id: 'orientation',
    title: 'Learn to Skate USA Orientation',
    kind: 'Video',
    topic: 'Getting Started',
    publisher: 'Learn to Skate USA',
    summary: 'Watch the official orientation before your first skating class.',
    url: 'https://www.youtube.com/watch?v=HNuPKpiEm1g',
    image: 'royal-grand-rink.png',
  },
  {
    id: 'lacing',
    title: 'How to Tie Your Skates',
    kind: 'Video',
    topic: 'Equipment',
    publisher: 'Learn to Skate USA',
    summary:
      'A skate-lacing video recommended by Learn to Skate USA for new skaters.',
    url: 'https://www.youtube.com/watch?v=1TCeQjMBvQk',
    image: 'royal-vip-lounge.png',
  },
  {
    id: 'adult-skating',
    title: 'Start Skating as an Adult',
    kind: 'Article',
    topic: 'Getting Started',
    publisher: 'Learn to Skate USA',
    summary:
      'Find introductory resources and answers to common questions about starting lessons as an adult.',
    url: 'https://www.learntoskateusa.com/adults',
    image: 'aurora-crystal-rink.png',
  },
  {
    id: 'learning-pathways',
    title: 'Find Your Skating Pathway',
    kind: 'Article',
    topic: 'Skating Skills',
    publisher: 'U.S. Figure Skating',
    summary:
      'Explore the beginner curriculum, class pathways, and opportunities to progress beyond the fundamentals.',
    url: 'https://usfigureskating.org/sports/2025/10/15/learn-to-skate.aspx',
    image: 'frozen-garden-rink.png',
  },
];
export function filterResources(
  query: string,
  kind: string,
  savedOnly: boolean,
  saved: string[],
) {
  const search = query.trim().toLowerCase();
  return resources.filter(
    item =>
      (kind === 'All' || kind === item.kind) &&
      (!savedOnly || saved.includes(item.id)) &&
      `${item.title} ${item.topic} ${item.publisher}`
        .toLowerCase()
        .includes(search),
  );
}
