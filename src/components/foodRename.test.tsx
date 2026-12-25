import { isValidElement, type ComponentType, type ReactElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, test } from 'vitest';
import { LANGS } from '../i18n/strings';
import { useAppStore } from '../store/appStore';
import { MobileFoodLibrary } from './mobile/MobileFoodLibrary';
import { FoodPanel } from './panels/FoodPanel';

type Props = { children?: ReactNode; type?: string; onChange?: (e: unknown) => void };

/** Every element a component returns, nested ones included (child components stay unrendered). */
function elementsOf(Component: ComponentType): ReactElement<Props>[] {
  const found: ReactElement<Props>[] = [];
  const walk = (node: ReactNode): void => {
    if (Array.isArray(node)) node.forEach(walk);
    else if (isValidElement<Props>(node)) {
      found.push(node);
      walk(node.props.children);
    }
  };
  function Probe() {
    walk((Component as () => ReactNode)());
    return null;
  }
  renderToStaticMarkup(<Probe />);
  return found;
}

afterEach(() => useAppStore.setState(useAppStore.getInitialState(), true));

describe('renaming a library product', () => {
  test.each([
    ['desktop', FoodPanel],
    ['phone', MobileFoodLibrary],
  ])('%s: the new name shows in every language', (_, Component) => {
    const nameInput = elementsOf(Component).find((el) => el.props.type === 'text');
    nameInput!.props.onChange!({ target: { value: 'Maurten 160' } });
    const entry = useAppStore.getState().foodLib[0];
    for (const lang of LANGS) expect(entry[lang], lang).toBe('Maurten 160');
  });
});
