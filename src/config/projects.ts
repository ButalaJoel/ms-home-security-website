// Completed installations shown on /projects, newest first.
// To add one: put the videos/photos in public/projects/ and add an entry here.
// (Later this can come from the POS "Website content" section instead of this file.)

export type ProjectVideo = { src: string; poster: string; caption: string };

export type Project = {
  id: string;
  title: string;
  service: string;
  place: string;
  client: string;
  date: string;
  summary: string;
  videos: ProjectVideo[];
};

export const PROJECTS: Project[] = [
  {
    id: "gate-motor-watindo-kawanda",
    title: "Sliding gate motor installation",
    service: "Gate automation",
    place: "Watindo, Kawanda",
    client: "Private residence",
    date: "December 2026",
    summary: "We installed an automatic motor on the sliding gate of a home in Watindo, Kawanda, so the family can open and close the gate without pushing it by hand.",
    videos: [
      { src: "/projects/gate-motor-watindo-1.mp4", poster: "/projects/gate-motor-watindo-1.jpg", caption: "Fitting the gate motor" },
      { src: "/projects/gate-motor-watindo-2.mp4", poster: "/projects/gate-motor-watindo-2.jpg", caption: "Setting up the motor" },
      { src: "/projects/gate-motor-watindo-3.mp4", poster: "/projects/gate-motor-watindo-3.jpg", caption: "The gate after installation" },
    ],
  },
];
