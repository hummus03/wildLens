export {};

declare global {
  interface Window {
    /** Called by Google Maps JS when the API key is invalid or rejected. */
    gm_authFailure?: () => void;
  }
}
