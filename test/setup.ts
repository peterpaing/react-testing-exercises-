import '@testing-library/jest-dom';
import ResizeObserver from 'resize-observer-polyfill';
import { server } from './mocks/server';

global.ResizeObserver = ResizeObserver;

beforeAll(() => {
  // Establish API mocking before all tests.
  server.listen();
});

afterEach(() => {
  // Reset any request handlers that are declared as a part of our tests
  // (i.e. for testing one-time error scenarios)
  server.resetHandlers();
});

afterAll(() => {
  // Clean up after the tests are finished.
  server.close();
});

window.HTMLElement.prototype.scrollIntoView = vi.fn();
window.HTMLElement.prototype.hasPointerCapture = vi.fn();
window.HTMLElement.prototype.releasePointerCapture = vi.fn();


Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(), // Deprecated
    removeListener: vi.fn(), // Deprecated
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
})