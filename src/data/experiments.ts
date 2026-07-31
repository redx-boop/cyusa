export type ExperimentType =
  | "jelly"
  | "torch"
  | "labels"
  | "nav"
  | "glass"
  | "drop"
  | "dropdown"
  | "menu"
  | "typing"
  | "leaf";

export interface Experiment {
  id: string;
  title: string;
  description: string;
  type: ExperimentType;
}

export const EXPERIMENTS: Experiment[] = [
  {
    id: "jelly-checkbox",
    title: "Jelly Checkbox",
    description: "A checkbox with buttery spring physics.",
    type: "jelly",
  },
  {
    id: "torch-effect",
    title: "Torch Effect",
    description: "A spotlight that follows your cursor.",
    type: "torch",
  },
  {
    id: "floating-labels",
    title: "Floating Labels",
    description: "Labels that float above the input on focus.",
    type: "labels",
  },
  {
    id: "magic-navigation",
    title: "Magic Navigation",
    description: "A sliding pill that glides between links.",
    type: "nav",
  },
  {
    id: "glass-button",
    title: "Glass Button",
    description: "Frosted glass with a light sweep on hover.",
    type: "glass",
  },
  {
    id: "water-drop-card",
    title: "Water Drop Card",
    description: "A droplet ripple that follows the pointer.",
    type: "drop",
  },
  {
    id: "dropdown-animation",
    title: "Dropdown Animation",
    description: "Springy dropdown that feels alive.",
    type: "dropdown",
  },
  {
    id: "hover-menu",
    title: "Hover Menu",
    description: "Menu items with a sliding gradient underline.",
    type: "menu",
  },
  {
    id: "typing-animation",
    title: "Typing Animation",
    description: "A self-typing headline on loop.",
    type: "typing",
  },
  {
    id: "leaf-login",
    title: "Leaf Login",
    description: "A tiny login form with a growing leaf.",
    type: "leaf",
  },
];
