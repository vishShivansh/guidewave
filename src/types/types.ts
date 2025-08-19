export type FlowStep = {
  order: number;
  selectorCandidates: { type: "css" | "text" | "aria"; value: string; confidence?: number }[];
  action: { type: "tooltip" | "click" | "input"; text?: string };
  copy?: { title?: string; body?: string };
  metadata?: Record<string, any>;
};

export type Flow = {
  id?: string;
  name: string;
  org_id?: string | null;
  domain_pattern?: string | null;
  data: {
    steps: FlowStep[];
    locale?: string;
    targeting_rules?: Record<string, any>;
  };
};
