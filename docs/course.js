// Public release ends at Week 12: Stakeholder acceptance and reflection.
// Weeks 5–6 share a deck; Week 7 retains its existing week-6.pdf asset URL.
// Keep later decks out of the student export until approved for release.
// Only files inside docs/ are deployed by the GitHub Pages workflow.
const courseWeeks = [
  { week: 1, topic: 'Course orientation, assessment, and logistics', slideUrl: 'slides/week-1.pdf', published: true },
  { week: 2, topic: 'Business understanding and requirements', slideUrl: 'slides/week-2.pdf', published: true },
  { week: 3, topic: 'Business understanding and requirements (continued)', slideUrl: 'slides/week-3.pdf', published: true },
  { week: 4, topic: 'Data acquisition and understanding', slideUrl: 'slides/week-4.pdf', published: true },
  { week: 5, topic: 'Data preparation and quality', slideUrl: 'slides/week-5.pdf', published: true },
  { week: 6, topic: 'Data preparation and quality (continued)', slideUrl: 'slides/week-5.pdf', published: true },
  { week: 7, topic: 'Retention performance', slideUrl: 'slides/week-6.pdf', published: true },
  { week: 8, topic: 'Early warning signals and stakeholder review', slideUrl: 'slides/week-7.pdf', published: true },
  { week: 9, topic: 'Baseline and simple modeling', slideUrl: 'slides/week-8.pdf', published: true },
  { week: 10, topic: 'Technical and business evaluation', slideUrl: 'slides/week-9.pdf', published: true },
  { week: 11, topic: 'Communication, delivery, and monitoring', slideUrl: 'slides/week-10.pdf', published: true },
  { week: 12, topic: 'Stakeholder acceptance and reflection', slideUrl: 'slides/week-11.pdf', published: true },
  { week: 13, topic: 'Project finalization', slideUrl: null, published: false },
  { week: 13.5, topic: 'Final submission', slideUrl: null, published: false },
];

const rows = courseWeeks.map(({ week, topic, slideUrl, published }) => {
  const row = document.createElement('tr');
  const number = document.createElement('th');
  number.scope = 'row';
  number.textContent = String(week).padStart(2, '0');
  const title = document.createElement('td');
  title.textContent = topic;
  const slides = document.createElement('td');
  let url;
  try { if (slideUrl) url = new URL(slideUrl, document.baseURI); } catch { /* Invalid links stay hidden. */ }
  if (published && url && ['http:', 'https:'].includes(url.protocol)) {
    const link = document.createElement('a');
    link.href = url.href;
    link.textContent = 'View slides';
    link.setAttribute('aria-label', `View slides for week ${week}: ${topic}`);
    slides.append(link);
  } else {
    const status = document.createElement('span');
    status.className = 'hidden-status';
    status.textContent = 'Hidden';
    slides.append(status);
  }
  row.append(number, title, slides);
  return row;
});
document.getElementById('schedule').replaceChildren(...rows);
const released = rows.filter(row => row.querySelector('a')).length;
document.querySelector('.release-note').textContent = released
  ? `Slides available for ${released} of ${courseWeeks.length} weeks`
  : 'Slides are currently hidden';
