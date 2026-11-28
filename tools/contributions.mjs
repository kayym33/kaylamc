// Turns GitHub's contribution calendar (the GraphQL answer, on stdin) into
// contributions.js, which the site draws as the commit graph. Run by
// .github/workflows/contributions.yml once a day.
import { readFileSync } from "node:fs";

const answer = JSON.parse(readFileSync(0, "utf8"));
const calendar = answer?.data?.user?.contributionsCollection?.contributionCalendar;
if (!calendar) {
  console.error("no contribution calendar in the answer:", JSON.stringify(answer).slice(0, 300));
  process.exit(1);
}
const days = calendar.weeks.flatMap((week) => week.contributionDays);
const data = {
  // The first day is a Sunday, like GitHub's graph; counts follow day by day.
  start: days[0].date,
  total: calendar.totalContributions,
  counts: days.map((day) => day.contributionCount),
};
console.log(`// Made by .github/workflows/contributions.yml; don't edit by hand.
export const contributions = ${JSON.stringify(data)};`);
