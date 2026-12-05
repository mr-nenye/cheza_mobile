/** Figma variable names are the keys. Values are copied from the file, not approximated. */
export const colors = {
  'Neutral/gray-0': '#ffffff',
  'Neutral/gray-100': '#f5f5f5',
  'Neutral/gray-200': '#ebebeb',
  'Neutral/gray-400': '#a3a3a3',
  'Neutral/gray-500': '#7b7b7b',
  'Neutral/gray-600': '#5c5c5c',
  'Neutral/gray-700': '#333333',
  'Neutral/gray-900': '#1c1c1c',
  'Neutral/slate-50': '#f5f7fa',
  'Neutral/slate-200': '#e1e4ea',
  'Neutral/slate-300': '#cacfd8',
  'Neutral/slate-400': '#99a0ae',
  'Neutral/slate-500': '#717784',
  'Neutral/slate-600': '#525866',
  'Neutral/slate-700': '#2b303b',
  'Neutral/slate-800': '#222530',
  'Neutral/slate-900': '#181b25',
  'Neutral Colors/neutral 950': '#0e121b',
  'Blue/blue-50': '#ebf1ff',
  'Blue/blue-500': '#335cff',
  'Semantic/bg-brand': '#335cff',
  'text/strong-950': '#171717',
  'bg/white-0': '#ffffff',
  'stroke/soft-200': '#ebebeb',
  'static/static-white': '#ffffff',
  'Product/link-on-dark': '#6b8aff',
  'Product/sheet-600': '#2b303b',
  'Product/avatar-1': '#cacfd8',
  'Product/avatar-4': '#99a0ae',
  'Product/avatar-5': '#717784',
  'Product/avatar-6': '#525866',
  'Red/red-500': '#fb3748',
  'Sky/sky-500': '#47c2ff',
  'Purple/purple-500': '#7d52f4',
  'Green/green-500': '#1fc16b',
  'Orange/orange-500': '#fa7319',
  'Yellow/yellow-500': '#f6b51e',
  'Pink/pink-50': '#ffebf4',
  'Pink/pink-500': '#fb4ba3',
  'Grays/Gray 4': '#d1d1d6',
} as const;

export const space = {
  'spacing-2': 2,
  'Space/space-2': 8,
  'Space/space-3': 12,
  'Space/space-4': 16,
  'Space/space-5': 20,
  'Space/space-6': 24,
} as const;

export const radius = {
  'radius-8': 8,
  'Radius/radius-14': 14,
  'Radius/radius-20': 20,
  'Radius/radius-full': 9999,
} as const;

/** regular-shadow/x-small — spread is 0, so iOS shadow props match the variable. */
export const shadows = {
  'regular-shadow/x-small': {
    shadowColor: '#0A0D14',
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    shadowOpacity: 8 / 255,
    elevation: 1,
  },
} as const;

/**
 * Inter's typographic line height is 1.2102272727. Figma "leading: normal" /
 * Auto uses that ratio. Explicit line heights from a node should be passed
 * instead of this helper.
 */
export const INTER_AUTO_LINE_HEIGHT = 1.2102272727;

export function interAutoLineHeight(fontSize: number) {
  return fontSize * INTER_AUTO_LINE_HEIGHT;
}

/** Text styles bound as Figma variables. letterSpacing -0.08 is the file's -0.07999999821186066. */
export const typography = {
  'Paragraph/X-Small': { size: 12, weight: 'regular', leading: 16, tracking: 0 },
  'Label/X-Small': { size: 12, weight: 'medium', leading: 16, tracking: 0 },
  'Paragraph/Small': { size: 14, weight: 'regular', leading: 20, tracking: -0.08 },
} as const;

export const frame = {
  width: 402,
  height: 874,
  radius: 48,
} as const;
