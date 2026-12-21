// Training courses for the /training tab: the training items from CONFERENCES
// plus the training meetings from MEETINGS (their detail pages live at /meetings/[id]).
import { CONFERENCES, type ConferenceItem } from "./mockData";
import { MEETINGS } from "./meetings";

const TRAINING_CONFERENCE_IDS = ["c2", "c3"];
const TRAINING_MEETING_IDS = ["primary-care-5", "herbal-3"];

const fromMeetings: ConferenceItem[] = MEETINGS.filter((m) => TRAINING_MEETING_IDS.includes(m.id)).map((m) => ({
  id: m.id,
  title: m.title,
  day: m.day,
  month: m.month,
  date: m.dates,
  format: "On-site",
  cpeCredits: "หน่วยกิต CPE",
  status: "เปิดรับสมัคร",
  audience: m.audiences.map((a) => a.label).join(", "),
  image: m.image,
  url: `/meetings/${m.id}`,
}));

export const TRAININGS: ConferenceItem[] = [
  ...CONFERENCES.filter((c) => TRAINING_CONFERENCE_IDS.includes(c.id)),
  ...fromMeetings,
];
