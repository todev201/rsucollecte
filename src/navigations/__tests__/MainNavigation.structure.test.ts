import fs from 'fs';
import path from 'path';
import {parse} from '@babel/parser';

const walk = (node: any, visit: (value: any) => void) => {
  if (!node || typeof node !== 'object') return;
  visit(node);
  Object.values(node).forEach(child => {
    if (Array.isArray(child)) child.forEach(value => walk(value, visit));
    else walk(child, visit);
  });
};

describe('MainNavigation structure', () => {
  it('uses only supported Stack JSX components', () => {
    const filename = path.resolve(__dirname, '..', 'MainNavigation.tsx');
    const ast = parse(fs.readFileSync(filename, 'utf8'), {
      sourceType: 'module',
      plugins: ['typescript', 'jsx'],
    });
    const stackComponents = new Set<string>();

    walk(ast, node => {
      const name = node?.type === 'JSXOpeningElement' ? node.name : null;
      if (name?.type === 'JSXMemberExpression' &&
          name.object?.type === 'JSXIdentifier' && name.object.name === 'Stack' &&
          name.property?.type === 'JSXIdentifier') {
        stackComponents.add(name.property.name);
      }
    });

    expect(Array.from(stackComponents).sort()).toEqual(['Navigator', 'Screen']);
  });
});
