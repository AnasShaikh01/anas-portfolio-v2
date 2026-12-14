export interface LoaderSnapshot {
  isActive: boolean;
  isReady: boolean;
  isComplete: boolean;
}

const DEFAULT_SNAPSHOT: LoaderSnapshot = {
  isActive: false,
  isReady: true,
  isComplete: true,
};

let currentSnapshot: LoaderSnapshot = DEFAULT_SNAPSHOT;
const listeners = new Set<() => void>();
let observer: MutationObserver | null = null;

function readDomSnapshot(): LoaderSnapshot {
  if (typeof document === "undefined") {
    return DEFAULT_SNAPSHOT;
  }

  const root = document.documentElement;
  const isActive = root.getAttribute("data-loader") === "active";
  const isReady = root.getAttribute("data-ready") === "true" || !isActive;
  const isComplete =
    root.getAttribute("data-loader-complete") === "true" || !isActive;

  return { isActive, isReady, isComplete };
}

function snapshotsEqual(a: LoaderSnapshot, b: LoaderSnapshot): boolean {
  return (
    a.isActive === b.isActive &&
    a.isReady === b.isReady &&
    a.isComplete === b.isComplete
  );
}

function notifyIfChanged() {
  const next = readDomSnapshot();
  if (!snapshotsEqual(currentSnapshot, next)) {
    currentSnapshot = next;
    listeners.forEach((listener) => listener());
  }
}

function startObserving() {
  if (typeof window === "undefined" || observer) return;

  currentSnapshot = readDomSnapshot();

  observer = new MutationObserver(notifyIfChanged);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-loader", "data-ready", "data-loader-complete"],
  });

  window.addEventListener("app:ready", notifyIfChanged);
  window.addEventListener("app:loader-complete", notifyIfChanged);
}

function stopObserving() {
  if (!observer) return;
  observer.disconnect();
  observer = null;
  window.removeEventListener("app:ready", notifyIfChanged);
  window.removeEventListener("app:loader-complete", notifyIfChanged);
}

export function subscribeLoaderState(callback: () => void): () => void {
  if (listeners.size === 0) {
    startObserving();
  }
  listeners.add(callback);

  return () => {
    listeners.delete(callback);
    if (listeners.size === 0) {
      stopObserving();
    }
  };
}

export function getLoaderSnapshot(): LoaderSnapshot {
  if (typeof document === "undefined") {
    return DEFAULT_SNAPSHOT;
  }
  const latest = readDomSnapshot();
  if (!snapshotsEqual(currentSnapshot, latest)) {
    currentSnapshot = latest;
  }
  return currentSnapshot;
}

export function getLoaderServerSnapshot(): LoaderSnapshot {
  return DEFAULT_SNAPSHOT;
}