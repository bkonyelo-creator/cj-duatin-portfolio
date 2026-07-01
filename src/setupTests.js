// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';

jest.mock('framer-motion', () => {
  const React = require('react');
  const motionProps = new Set(['initial', 'animate', 'exit', 'whileInView', 'viewport', 'transition', 'whileHover', 'whileTap', 'drag', 'layout']);

  const createMotionComponent = (tag) => {
    const Component = ({ children, ...props }) => {
      const sanitizedProps = Object.fromEntries(
        Object.entries(props).filter(([name]) => !motionProps.has(name))
      );

      return React.createElement(tag, sanitizedProps, children);
    };

    return Component;
  };

  return {
    motion: new Proxy(
      {},
      {
        get: (_, tag) => createMotionComponent(tag),
      }
    ),
    AnimatePresence: ({ children }) => React.createElement(React.Fragment, null, children),
  };
});

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

window.ResizeObserver = ResizeObserver;

window.IntersectionObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}));
