export interface CommandItem {
  action?: () => void;
  keywords?: string[];
  label: string;
  url?: string;
}

export interface CommandGroup {
  heading: string;
  items: CommandItem[];
}
