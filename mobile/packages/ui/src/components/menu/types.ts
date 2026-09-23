export type PopoverMenuAction = {
  label: string;
  onPress: () => void;
  destructive?: boolean;
  disabled?: boolean;
};

export type PopoverMenuAnchor = {
  x: number;
  y: number;
  width: number;
  height: number;
};
