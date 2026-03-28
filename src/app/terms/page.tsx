import Link from "next/link";

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-6 text-foreground">
      <Link href="/map" className="inline-block text-sm text-accent hover:underline">
        ← Back
      </Link>
      <h1 className="font-display text-3xl font-semibold">Terms of service</h1>
      <p className="text-muted">
        Welcome to WildLens. By using this application you agree to these terms.
      </p>
      <h2 className="font-display text-xl font-semibold">1. Accounts</h2>
      <p className="text-sm leading-relaxed">
        You are responsible for your account credentials and for content you post.
        Provide accurate information when registering.
      </p>
      <h2>2. Location</h2>
      <p>
        Posts may include location from your photos. By uploading, you allow that
        location data to be shown on the map to other users.
      </p>
      <h2>3. Content</h2>
      <p>
        Share only appropriate wildlife-related imagery. Automated checks may run on
        uploads before they appear in the feed.
      </p>
      <h2>4. Changes</h2>
      <p>We may update these terms; continued use means you accept the new terms.</p>
    </article>
  );
}
