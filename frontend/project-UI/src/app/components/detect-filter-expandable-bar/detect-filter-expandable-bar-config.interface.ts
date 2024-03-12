export interface ExpandableBarConfig {
  title: string;
  inputs: ExpandableBarInput[];
  buttons: ExpandableBarButton[];
}

export interface ExpandableBarInput {
  label: string;
  type: string;
  placeholder?: string;
  options?: { label: string; value: string; }[]; // Add options property
}

export interface ExpandableBarButton {
  text: string;
  action: () => void;
}
