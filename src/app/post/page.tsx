"use client";

import {
  FormEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import exifr from "exifr";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Loader2, RefreshCw, ImagePlus } from "lucide-react";
import type { Animal } from "@/app/types";

/** When true, skip Flask ping + wildlife prediction (local dev without ML). Restart dev after changing .env */
const mlOptional =
  process.env.NEXT_PUBLIC_ML_OPTIONAL === "true" ||
  process.env.NEXT_PUBLIC_ML_OPTIONAL === "1";

/** JPEG/PNG/HEIC — exifr reads GPS where exif-js often missed iPhone HEIC. */
async function readGpsFromImage(
  file: File
): Promise<{ lat: number; lon: number } | null> {
  try {
    const gps = await exifr.gps(file);
    if (
      gps &&
      typeof gps.latitude === "number" &&
      Number.isFinite(gps.latitude) &&
      typeof gps.longitude === "number" &&
      Number.isFinite(gps.longitude)
    ) {
      return { lat: gps.latitude, lon: gps.longitude };
    }
  } catch {
    /* corrupt or unsupported */
  }
  return null;
}

export default function NewPostPage() {
  const router = useRouter();
  const { data: session, status } = useSession();

  useEffect(() => {
    if (status === "unauthenticated") router.replace("/login");
  }, [status, router]);

  const [uploadedImg, setUploadedImage] = useState<File | null>(null);
  const [lat, setLat] = useState<number | null>(null);
  const [lon, setLon] = useState<number | null>(null);
  const [animal, setAnimal] = useState<Animal | null>(null);
  const [animals, setAnimals] = useState<Animal[]>([]);
  const captionRef = useRef<HTMLInputElement>(null);
  const [connectedToPredictor, setConnectedToPredictor] = useState(false);
  const [connectingToPredictor, setConnectingToPredictor] = useState(false);
  const [error, setError] = useState("");
  const [captionLength, setCaptionLength] = useState(0);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/animals");
        const data = await res.json();
        setAnimals(Array.isArray(data) ? data : []);
      } catch (e) {
        console.error(e);
      }
    })();
  }, []);

  useEffect(() => {
    if (mlOptional) {
      setConnectedToPredictor(true);
      setConnectingToPredictor(false);
      setError("");
      return;
    }
    let cancelled = false;
    (async () => {
      setConnectingToPredictor(true);
      setError("");
      for (let i = 0; i < 40 && !cancelled; i++) {
        try {
          const res = await fetch("/api/ml/ping", { cache: "no-store" });
          if (res.ok) {
            setConnectedToPredictor(true);
            setConnectingToPredictor(false);
            return;
          }
          let detail = "ML service not ready.";
          try {
            const j = await res.json();
            if (j?.detail) detail = String(j.detail);
          } catch {
            /* ignore */
          }
          setError(i === 0 ? "Starting ML service (first run can take minutes)…" : detail);
        } catch (e) {
          setError(e instanceof Error ? e.message : "Network error");
        }
        await new Promise((r) => setTimeout(r, 3000));
      }
      if (!cancelled) {
        setConnectedToPredictor(false);
        setError(
          "Still can’t reach the predictor. Ensure Flask is running or use Docker Compose."
        );
      }
      setConnectingToPredictor(false);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const createPost = async () => {
    if (
      !uploadedImg ||
      !captionRef.current ||
      !animal ||
      lat === null ||
      lon === null ||
      !session?.user?.id
    )
      return;
    const postFormData = new FormData();
    postFormData.append("file", uploadedImg);
    postFormData.append("caption", captionRef.current.value);
    postFormData.append("latitude", lat.toString());
    postFormData.append("longitude", lon.toString());
    postFormData.append("userId", session.user.id.toString());
    postFormData.append("animalName", animal.name);
    const res = await fetch("/api/post", { method: "POST", body: postFormData });
    if (res.ok) router.push("/feed");
  };

  const checkIfAnimalAndCreatePost = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (
      !uploadedImg ||
      !captionRef.current ||
      !animal ||
      lat === null ||
      lon === null ||
      !session?.user?.id
    )
      return;
    if (mlOptional) {
      await createPost();
      return;
    }
    const fd = new FormData();
    fd.append("file", uploadedImg);
    const res = await fetch("/api/ml/predict", { method: "POST", body: fd });
    if (!res.ok) return;
    const result = await res.json();
    if (!result.is_animal) {
      alert("This image wasn’t recognized as wildlife. Try another photo.");
      setUploadedImage(null);
      return;
    }
    await createPost();
  };

  if (!connectedToPredictor) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4 text-center">
        {connectingToPredictor && (
          <Loader2 className="h-10 w-10 animate-spin text-accent" />
        )}
        <p className="max-w-md text-sm text-muted">{error}</p>
        {error && (
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex items-center gap-2 rounded-full border border-black/10 px-4 py-2 text-sm"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg space-y-8">
      <div>
        <h1 className="font-display text-3xl font-semibold">New post</h1>
        <p className="mt-1 text-sm text-muted">
          Upload a photo with GPS in EXIF, add a caption, and pick species.
        </p>
        {mlOptional && (
          <p className="mt-3 rounded-2xl border border-amber-200/80 bg-amber-50/90 px-4 py-3 text-sm text-foreground dark:border-amber-900/50 dark:bg-amber-950/40">
            Wildlife image check is off (ML service not used). Remove{" "}
            <code className="rounded bg-black/10 px-1 text-xs">NEXT_PUBLIC_ML_OPTIONAL</code>{" "}
            from <code className="rounded bg-black/10 px-1 text-xs">.env</code> and run the
            Flask predictor to enable it.
          </p>
        )}
      </div>
      <form
        onSubmit={checkIfAnimalAndCreatePost}
        className="space-y-6 rounded-3xl border border-black/5 bg-card p-6 shadow-soft"
      >
        <div className="flex flex-col items-center gap-4">
          {uploadedImg ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={URL.createObjectURL(uploadedImg)}
                alt=""
                className="max-h-80 w-full rounded-2xl object-cover"
              />
            </>
          ) : (
            <div className="flex h-48 w-full items-center justify-center rounded-2xl border-2 border-dashed border-black/15 bg-background">
              <ImagePlus className="h-12 w-12 text-muted" />
            </div>
          )}
          <label className="cursor-pointer rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white shadow-soft transition hover:bg-accent-hover">
            <input
              type="file"
              accept="image/*,.heic,.heif"
              className="hidden"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (!f) return;
                const gps = await readGpsFromImage(f);
                if (!gps) {
                  alert(
                    "No location found in this photo. On iPhone: Settings → Privacy & Security → Location Services → Camera → While Using the App. Then take a new photo (not a screenshot) and try again. If it still fails, use Most Compatible (JPEG) under Settings → Camera → Formats."
                  );
                  return;
                }
                setUploadedImage(f);
                setLat(gps.lat);
                setLon(gps.lon);
              }}
            />
            {uploadedImg ? "Change image" : "Choose image"}
          </label>
        </div>
        <div>
          <label className="mb-1 block text-sm text-muted">Caption</label>
          <input
            ref={captionRef}
            required
            maxLength={50}
            onChange={(e) => setCaptionLength(e.target.value.length)}
            className="w-full rounded-xl border border-black/10 bg-background px-4 py-3 outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
            placeholder="Short caption…"
          />
          <p className="mt-1 text-xs text-muted">{50 - captionLength} left</p>
        </div>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-muted">Latitude</p>
            <p className="font-mono">{lat ?? "—"}</p>
          </div>
          <div>
            <p className="text-muted">Longitude</p>
            <p className="font-mono">{lon ?? "—"}</p>
          </div>
        </div>
        <div>
          <label className="mb-1 block text-sm text-muted">Species</label>
          <select
            required
            value={animal?.name ?? ""}
            onChange={(e) => {
              const a = animals.find((x) => x.name === e.target.value);
              setAnimal(a ?? null);
            }}
            className="w-full rounded-xl border border-black/10 bg-background px-3 py-3 outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
          >
            <option value="">Select…</option>
            {animals.map((a) => (
              <option key={a.name} value={a.name}>
                {a.name}
              </option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          className="w-full rounded-xl bg-accent py-3 text-sm font-semibold text-white shadow-soft hover:bg-accent-hover"
        >
          Publish
        </button>
        <p className="text-center text-[10px] text-muted">
          {mlOptional
            ? "ML verification disabled in this environment."
            : "Uploads are checked for wildlife content before posting."}
        </p>
      </form>
    </div>
  );
}
