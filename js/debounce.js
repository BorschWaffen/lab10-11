export function debounce(callback, delayMs = 250) {
  let timerId = null;

  return function debouncedFn(...args) {
    if (timerId !== null) {
      clearTimeout(timerId);
    }
    timerId = setTimeout(() => {
      timerId = null;
      callback(...args);
    }, delayMs);
  };
}