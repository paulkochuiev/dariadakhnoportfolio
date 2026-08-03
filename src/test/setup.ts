import '@testing-library/jest-dom'

// jsdom has no layout engine, so scrollTo is unimplemented.
window.scrollTo = () => {}
