import { PhotoMap } from "./photo-map";

export default function MapPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-display text-3xl font-semibold tracking-tight">
          Sightings map
        </h1>
        <p className="mt-1 text-sm text-muted">
          Explore posts by location. Filters refine what you see.
        </p>
      </div>
      <PhotoMap />
    </div>
  );
}
