export type ExperiencePosition = {
  title: string;
  year: string;
};

export type Experience = {
  company: string;
  about?: string;
  positions: ExperiencePosition[];
  points?: string[];
};
