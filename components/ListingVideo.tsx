import Image from "next/image";
import type { ListingVideo as ListingVideoData } from "@/data/listings";

// Plays a listing tour at its real shape. Portrait phone videos sit on a
// blurred copy of the poster instead of being squeezed into a 16:9 box.
export default function ListingVideo({ video, label }: { video: ListingVideoData; label: string }) {
  return (
    <div className="relative isolate flex justify-center overflow-hidden rounded-2xl bg-navy px-4 py-5 sm:py-6">
      <Image src={video.poster} alt="" fill aria-hidden="true" className="-z-10 scale-110 object-cover opacity-50 blur-2xl" sizes="40vw" />
      <video
        controls
        playsInline
        preload="none"
        poster={video.poster}
        width={video.width}
        height={video.height}
        style={{ aspectRatio: `${video.width} / ${video.height}` }}
        className="h-[min(72vh,40rem)] w-auto max-w-full rounded-xl bg-black object-cover shadow-2xl shadow-black/40"
        aria-label={label}
      >
        <source src={video.src} type="video/mp4" />
        Your browser does not support this video.
      </video>
    </div>
  );
}
