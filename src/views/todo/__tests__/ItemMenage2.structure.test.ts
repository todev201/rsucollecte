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

describe('completed household actions', () => {
  it('exposes a visible and accessible Resume action', () => {
    const filename = path.resolve(__dirname, '..', 'ItemMenage2.tsx');
    const ast = parse(fs.readFileSync(filename, 'utf8'), {
      sourceType: 'module',
      plugins: ['typescript', 'jsx'],
    });
    const labels = new Set<string>();
    const texts = new Set<string>();

    walk(ast, node => {
      if (node?.type === 'JSXAttribute' && node.name?.name === 'accessibilityLabel' &&
          node.value?.type === 'StringLiteral') labels.add(node.value.value);
      if (node?.type === 'JSXText') {
        const value = node.value.trim();
        if (value) texts.add(value);
      }
    });

    expect(labels).toContain('Voir le résumé du ménage');
    expect(texts).toContain('Résumé');
  });
});
