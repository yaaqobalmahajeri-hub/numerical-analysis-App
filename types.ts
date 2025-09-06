
export interface SubTopic {
  id: string;
  titleKey: string;
}

export interface Topic {
  id: string;
  titleKey: string;
  subTopics: SubTopic[];
}
