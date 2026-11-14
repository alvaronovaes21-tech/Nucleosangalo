import assert from 'node:assert/strict';
import test from 'node:test';
import { isEmail, isHttpsUrl, isLocalImage, publishedImage } from './safe-url.ts';

test('aceita apenas imagens locais simples', () => {
  assert.equal(isLocalImage('/images/logo.svg'), true);
  assert.equal(isLocalImage('/_astro/foto.abc123.webp'), true);
  assert.equal(isLocalImage('//cdn.exemplo/a.png'), false);
  assert.equal(isLocalImage('https://exemplo/a.png'), false);
  assert.equal(isLocalImage('/images/../segredo.png'), false);
  assert.equal(isLocalImage('javascript:alert(1)'), false);
  assert.equal(isLocalImage('/images/a.png?x=1'), false);
});

test('exige descrição para publicar imagem', () => {
  assert.deepEqual(publishedImage('/images/equipe/tamara.webp', 'Retrato de Tâmara'), {
    src: '/images/equipe/tamara.webp',
    alt: 'Retrato de Tâmara',
  });
  assert.equal(publishedImage('/images/equipe/tamara.webp', '  '), null);
  assert.equal(publishedImage('https://exemplo/a.jpg', 'Retrato'), null);
});

test('e-mail institucional só entra se o formato for simples', () => {
  assert.equal(isEmail('contato@nucleo.org'), true);
  assert.equal(isEmail('não é email'), false);
  assert.equal(isEmail('a@b'), false);
});

test('links externos de inscrição precisam de https', () => {
  assert.equal(isHttpsUrl('https://exemplo.org/inscricao'), true);
  assert.equal(isHttpsUrl('http://exemplo.org/inscricao'), false);
  assert.equal(isHttpsUrl('javascript:alert(1)'), false);
});
