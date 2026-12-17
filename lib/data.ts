export type Lecture = { title: string; url: string };
export type Subject = { name: string; lectures: Lecture[] };

export const stages: Record<string, Subject[]> = {
  "1": [
    {
      name: "الرياضيات 1",
      lectures: [{ title: "المحاضرة 1", url: "/lectures/math1-l1.pdf" }],
    },
  ],
  "2": [],
  "3": [],
  "4": [],
}gooo