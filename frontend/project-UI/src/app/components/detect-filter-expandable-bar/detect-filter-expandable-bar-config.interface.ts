export interface ExpandableBarConfig {
    title: string;
    inputs: ExpandableBarInput[];
    buttons: ExpandableBarButton[];
  }
  
  export interface ExpandableBarInput {
    label: string;
    type: string;
  }
  
  export interface ExpandableBarButton {
    text: string;
    action: () => void;
  }
  