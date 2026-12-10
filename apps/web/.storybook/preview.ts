import '@attendly/ui/fonts.css';
import '@attendly/design-tokens/tokens.css';
import '../src/assets/styles/tailwind.css';
import { createElement } from 'react';
import type { Preview } from '@storybook/react';

const preview: Preview = {
  decorators: [
    (Story) =>
      createElement(
        'div',
        { className: 'font-sans text-ink' },
        createElement(Story),
      ),
  ],
};
export default preview;
