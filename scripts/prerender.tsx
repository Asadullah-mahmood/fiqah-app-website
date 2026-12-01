import React from 'react';
import { renderToString } from 'react-dom/server';
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from 'node:fs';
import { dirname, resolve } from 'node:path';
import { JSDOM } from 'jsdom';
import App from '../src/App.tsx';

const dom = new JSDOM('<!doctype html><html><body></body></html>', {
  url: 'https://fiqah.rustinnovations.com/',
});

Object.defineProperties(globalThis, {
  window: { value: dom.window, configurable: true },
  document: { value: dom.window.document, configurable: true },
  navigator: { value: dom.window.navigator, configurable: true },
  HTMLElement: { value: dom.window.HTMLElement, configurable: true },
  Element: { value: dom.window.Element, configurable: true },
  MutationObserver: { value: dom.window.MutationObserver, configurable: true },
  ResizeObserver: {
    value: class ResizeObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
    configurable: true,
  },
});
dom.window.matchMedia =
  dom.window.matchMedia ??
  (() => ({
    matches: false,
    addListener() {},
    removeListener() {},
    addEventListener() {},
    removeEventListener() {},
    dispatchEvent() { return false; },
  }));

const routes = [
  { file: 'dist/index.html', pathname: '/' },
  { file: 'dist/about/index.html', pathname: '/about/' },
  { file: 'dist/contact/index.html', pathname: '/contact/' },
  { file: 'dist/mission/index.html', pathname: '/mission/' },
  { file: 'dist/updates/index.html', pathname: '/updates/' },
  { file: 'dist/privacy/index.html', pathname: '/privacy/' },
  { file: 'dist/terms/index.html', pathname: '/terms/' },
  { file: 'dist/delete-account/index.html', pathname: '/delete-account/' },
];

const templatePath = resolve(process.cwd(), 'dist/index.html');

for (const route of routes) {
  dom.window.history.replaceState({}, '', route.pathname);

  const indexPath = resolve(process.cwd(), route.file);
  mkdirSync(dirname(indexPath), { recursive: true });
  if (!existsSync(indexPath)) {
    copyFileSync(templatePath, indexPath);
  }
  const html = readFileSync(indexPath, 'utf8');
  const renderedApp = renderToString(<App />);
  const prerenderedHtml = html.replace(
    '<div id="root"></div>',
    `<div id="root">${renderedApp}</div>`
  );

  writeFileSync(indexPath, prerenderedHtml, 'utf8');
  console.log(`Prerendered ${route.file}`);
}
