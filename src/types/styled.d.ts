import 'styled-components';

import type { AppTheme } from '@/styles/theme';

declare module 'styled-components' {
  // Interface merging is required to expose the shared theme to styled components.
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface DefaultTheme extends AppTheme {}
}
