"use client";

import {
  CSSProperties,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  GoogleMap,
  InfoWindowF,
  MarkerF,
  useLoadScript,
} from "@react-google-maps/api";
import { useRouter } from "next/navigation";
import { MapPin, Navigation } from "lucide-react";
import type { Post } from "@/app/types";
import { formatTimestamp } from "@/app/utils";
const containerStyle: CSSProperties = {
  width: "100%",
  height: "min(70vh, 640px)",
  borderRadius: "1rem",
};

const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

const defaultCenter = { lat: 35.305, lng: -120.6625 };

function MapsTroubleshootingCard() {
  return (
    <div className="rounded-3xl border border-amber-200/80 bg-amber-50/90 p-6 text-left text-foreground shadow-soft dark:border-amber-900/50 dark:bg-amber-950/40">
      <p className="font-display text-lg font-semibold">Google Maps could not load</p>
      <p className="mt-2 text-sm text-muted">
        The key is present, but Google rejected the request. In{" "}
        <a
          className="text-accent underline underline-offset-2"
          href="https://console.cloud.google.com/google/maps-apis"
          target="_blank"
          rel="noreferrer"
        >
          Google Cloud Console
        </a>
        , check the following:
      </p>
      <ul className="mt-3 list-inside list-disc space-y-1.5 text-sm text-muted">
        <li>
          <strong className="font-medium text-foreground">Billing</strong> — Link a billing account
          (Maps has a monthly free credit; billing is still required).
        </li>
        <li>
          <strong className="font-medium text-foreground">Maps JavaScript API</strong> — Enable it
          under APIs &amp; Services → Library.
        </li>
        <li>
          <strong className="font-medium text-foreground">Key restrictions</strong> — If you use
          HTTP referrers, add both{" "}
          <code className="rounded bg-black/10 px-1 py-0.5 text-xs">http://localhost:3000/*</code>{" "}
          and{" "}
          <code className="rounded bg-black/10 px-1 py-0.5 text-xs">http://127.0.0.1:3000/*</code>{" "}
          (whichever host you use in the browser).
        </li>
        <li>
          <strong className="font-medium text-foreground">API restrictions</strong> — Either
          &quot;Don&apos;t restrict key&quot; for local testing, or restrict to{" "}
          <em>Maps JavaScript API</em>.
        </li>
      </ul>
      <p className="mt-4 text-xs text-muted">
        After changes, wait a minute, restart <code className="rounded bg-black/10 px-1">npm run dev</code>
        , and hard-refresh the page.
      </p>
    </div>
  );
}

type Location = Post & { color: string; selected: boolean };

export function PhotoMap() {
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: apiKey || "",
  });
  const [mapAuthFailed, setMapAuthFailed] = useState(false);
  const [locations, setLocations] = useState<Location[]>([]);
  const [deviceLocation, setDeviceLocation] =
    useState<google.maps.LatLngLiteral | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(
    null
  );
  const [animals, setAnimals] = useState<{ name: string }[]>([]);
  const [animalFilter, setAnimalFilter] = useState("");
  const [timeElapsedFilter, setTimeElapsedFilter] = useState(0);
  const router = useRouter();
  const mapRef = useRef<google.maps.Map | null>(null);

  useEffect(() => {
    const prev = window.gm_authFailure;
    window.gm_authFailure = () => {
      setMapAuthFailed(true);
    };
    return () => {
      window.gm_authFailure = prev;
    };
  }, []);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) =>
        setDeviceLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        }),
      () => {}
    );
  }, []);

  useEffect(() => {
    (async () => {
      const res = await fetch("/api/animals");
      const data = await res.json();
      setAnimals(Array.isArray(data) ? data : []);
    })();
  }, []);

  useEffect(() => {
    (async () => {
      const res = await fetch("/api/post");
      let posts = (await res.json()) as Post[];
      if (animalFilter) {
        posts = posts.filter((p) => p.animalName === animalFilter);
      }
      if (timeElapsedFilter) {
        const cutoff = new Date();
        cutoff.setHours(cutoff.getHours() - 24 * timeElapsedFilter);
        posts = posts.filter((p) => new Date(p.timestamp) > cutoff);
      }
      setLocations(
        posts.map((post) => ({
          ...post,
          color: "red",
          selected: false,
        }))
      );
    })();
  }, [animalFilter, timeElapsedFilter]);

  const onMarkerClick = useCallback((location: Location) => {
    setSelectedLocation(location);
    mapRef.current?.panTo({
      lat: location.latitude,
      lng: location.longitude,
    });
  }, []);

  if (!apiKey || loadError) {
    return (
      <div className="rounded-3xl border border-dashed border-black/15 bg-card/50 p-10 text-center">
        <MapPin className="mx-auto mb-3 h-10 w-10 text-muted" />
        <p className="font-medium text-foreground">Map needs a Google Maps key</p>
        <p className="mt-2 text-sm text-muted">
          Set{" "}
          <code className="rounded bg-black/5 px-1.5 py-0.5 text-xs">
            NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
          </code>{" "}
          in <code className="rounded bg-black/5 px-1.5 py-0.5 text-xs">.env</code>{" "}
          and restart the dev server.
        </p>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="flex h-64 items-center justify-center rounded-3xl bg-card text-muted">
        Loading map…
      </div>
    );
  }

  if (mapAuthFailed) {
    return (
      <div className="flex flex-col gap-6 lg:flex-row">
        <aside className="flex w-full shrink-0 flex-col gap-4 rounded-2xl border border-black/5 bg-card p-4 shadow-soft lg:w-64">
          <div>
            <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-muted">
              Animal
            </label>
            <select
              disabled
              className="w-full cursor-not-allowed rounded-xl border border-black/10 bg-background px-3 py-2 text-sm opacity-60"
            >
              <option>All species</option>
            </select>
          </div>
          <div>
            <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-muted">
              Recent
            </label>
            <select
              disabled
              className="w-full cursor-not-allowed rounded-xl border border-black/10 bg-background px-3 py-2 text-sm opacity-60"
            >
              <option>All time</option>
            </select>
          </div>
        </aside>
        <div className="min-h-[400px] flex-1">
          <MapsTroubleshootingCard />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 lg:flex-row">
      <aside className="flex w-full shrink-0 flex-col gap-4 rounded-2xl border border-black/5 bg-card p-4 shadow-soft lg:w-64">
        <div>
          <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-muted">
            Animal
          </label>
          <select
            value={animalFilter}
            onChange={(e) => setAnimalFilter(e.target.value)}
            className="w-full rounded-xl border border-black/10 bg-background px-3 py-2 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
          >
            <option value="">All species</option>
            {animals.map((a) => (
              <option key={a.name} value={a.name}>
                {a.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-muted">
            Recent
          </label>
          <select
            value={timeElapsedFilter}
            onChange={(e) => setTimeElapsedFilter(Number(e.target.value))}
            className="w-full rounded-xl border border-black/10 bg-background px-3 py-2 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
          >
            <option value={0}>All time</option>
            <option value={1}>Last 24 hours</option>
            <option value={7}>Last 7 days</option>
            <option value={30}>Last 30 days</option>
          </select>
        </div>
      </aside>

      <div className="min-h-[400px] flex-1 overflow-hidden rounded-3xl border border-black/5 shadow-soft">
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={defaultCenter}
          zoom={12}
          onLoad={(map) => {
            mapRef.current = map;
          }}
          options={{
            disableDefaultUI: false,
            zoomControl: true,
          }}
        >
          {locations.map((loc) => (
            <MarkerF
              key={loc.id}
              position={{ lat: loc.latitude, lng: loc.longitude }}
              icon={`https://maps.google.com/mapfiles/ms/icons/${loc.color}-dot.png`}
              onClick={() => onMarkerClick(loc)}
            />
          ))}
          {deviceLocation && (
            <MarkerF
              position={deviceLocation}
              icon={{
                path: google.maps.SymbolPath.CIRCLE,
                scale: 10,
                fillColor: "#1d4ed8",
                fillOpacity: 1,
                strokeWeight: 2,
                strokeColor: "#fff",
              }}
            />
          )}
          {selectedLocation && (
            <InfoWindowF
              position={{
                lat: selectedLocation.latitude,
                lng: selectedLocation.longitude,
              }}
              onCloseClick={() => setSelectedLocation(null)}
            >
              <div className="max-w-[220px] p-1 font-sans text-foreground">
                <p className="font-display text-lg font-semibold leading-snug">
                  {selectedLocation.caption}
                </p>
                <p className="mt-1 text-xs text-muted">
                  {selectedLocation.user?.username}
                </p>
                {/* eslint-disable-next-line @next/next/no-img-element -- Google Maps InfoWindow */}
                <img
                  src={selectedLocation.picture}
                  alt=""
                  className="mt-2 h-28 w-full rounded-lg object-cover"
                />
                <p className="mt-1 text-xs text-muted">
                  {formatTimestamp(selectedLocation.timestamp)}
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      router.push(`/feed/${selectedLocation.id}`)
                    }
                    className="flex-1 rounded-lg bg-accent px-3 py-2 text-xs font-medium text-white"
                  >
                    Open post
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      window.open(
                        `https://www.google.com/maps/dir/?api=1&destination=${selectedLocation.latitude},${selectedLocation.longitude}`,
                        "_blank"
                      )
                    }
                    className="inline-flex items-center justify-center rounded-lg border border-black/10 p-2"
                    >
                    <Navigation className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </InfoWindowF>
          )}
        </GoogleMap>
      </div>
    </div>
  );
}
