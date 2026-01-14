// Compatibility shim:
// The project uses px->vw conversion in Vite (mobile mode).
// This export exists only to avoid runtime errors if some code still imports it.

export function setupRem(): () => void {
  return () => {
    // no-op
  };
}
