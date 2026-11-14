import assert from 'node:assert/strict';
import test from 'node:test';
import { asset, isActive, normalizePath, url } from './paths.ts';

test('normaliza barra, html e index', () => {
  assert.equal(normalizePath('/'), '/');
  assert.equal(normalizePath('/quem-somos'), '/quem-somos/');
  assert.equal(normalizePath('/quem-somos/'), '/quem-somos/');
  assert.equal(normalizePath('/quem-somos/index.html'), '/quem-somos/');
  assert.equal(normalizePath('/index.html'), '/');
  assert.equal(normalizePath('/contato.html'), '/contato/');
});

test('marca a página atual e a seção filha', () => {
  assert.equal(isActive('/', '/'), true);
  assert.equal(isActive('/', '/equipe/'), false);
  assert.equal(isActive('/especialidades/', '/especialidades/'), true);
  assert.equal(isActive('/especialidades/cursos/', '/especialidades/'), true);
  assert.equal(isActive('/contraturno-escolar/', '/contato/'), false);
  assert.equal(isActive('/conteudos/artigo/', '/conteudos/'), true);
});

test('mantém arquivo público na raiz quando não há base', () => {
  assert.equal(asset('/favicon.svg'), '/favicon.svg');
  assert.equal(asset('/images/logo.svg'), '/images/logo.svg');
  assert.equal(asset('https://exemplo/a.svg'), 'https://exemplo/a.svg');
});

test('coloca a barra antes do hash', () => {
  assert.equal(url('/especialidades#saude'), '/especialidades/#saude');
  assert.equal(url('/'), '/');
  assert.equal(url('/contato/'), '/contato/');
});
