import {
  ButtonChip,
  ChipLabel,
  ChipPrefixAvatar,
  ChipPrefixIcon,
  ChipSuffixIcon,
  RadioChipItem,
  RadioChipRoot,
  ToggleChip,
} from './chip'

/**
 * @see https://seed-design.io/react/components/chip
 */
export const Chip = Object.assign(
  () => {
    console.warn(
      'Chip is a base component and should not be rendered. Use Chip.Toggle or Chip.Button instead.',
    )
  },
  {
    Toggle: ToggleChip,
    Button: ButtonChip,
    RadioRoot: RadioChipRoot,
    RadioItem: RadioChipItem,
    Label: ChipLabel,
    PrefixIcon: ChipPrefixIcon,
    PrefixAvatar: ChipPrefixAvatar,
    SuffixIcon: ChipSuffixIcon,
  },
)
