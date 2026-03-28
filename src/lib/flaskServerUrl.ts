/** URL the Next.js server uses to reach Flask (Docker: http://flask:5000, host: http://127.0.0.1:28793). */
export function getFlaskServerUrl(): string {
  return (
    process.env.FLASK_SERVER_URL ||
    process.env.NEXT_PUBLIC_FLASK_URL ||
    "http://127.0.0.1:28793"
  );
}
