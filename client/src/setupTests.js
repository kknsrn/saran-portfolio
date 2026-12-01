import '@testing-library/jest-dom/vitest';

// jsdom lacks these browser APIs used by framer-motion / our hooks
class IO {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.IntersectionObserver = globalThis.IntersectionObserver || IO;
window.matchMedia = window.matchMedia || (() => ({ matches: false, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} }));
globalThis.fetch = globalThis.fetch || (() => Promise.reject(new Error('offline')));
