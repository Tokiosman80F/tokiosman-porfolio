import Image from "next/image";
import { Captions, Hand, Info, MessageSquare, Mic, MicOff, MonitorUp, PhoneOff, Users, Video } from "lucide-react";
import { serviceArt as art } from "@/content/services";
import { cn } from "@/lib/utils";
import { lift } from "./lift";

/* 4 · Video call in a Meet-style window: Toki's camera as the active speaker (blue ring, voice bars), the
   guest's self-view in the corner, and the call bar with the meeting name, controls and the red hang-up.
   Fixed hex colours, not theme tokens (real app chrome): identical in light and dark. */
const callBtn = "flex size-5.5 shrink-0 items-center justify-center rounded-full bg-[#3c4043] text-[#e8eaed] [&_svg]:size-2.75";

export function CallArt() {
  return (
    <div className={cn("absolute inset-x-5 top-5 rounded-xl bg-[#202124] p-1.5 shadow-[0_24px_40px_-14px_rgb(0_0_0/0.5),0_3px_8px_rgb(0_0_0/0.2)] sm:inset-x-8", lift)}>
      {/* active speaker */}
      <div className="relative h-36 overflow-hidden rounded-lg bg-[#3c4043] sm:h-40">
        {/* the whole square photo, over a blurred fill of itself (like a camera feed's background), so the face sits smaller */}
        <Image src="/images/toki-osman.jpg" alt="" fill sizes="400px" className="scale-125 object-cover blur-xl" />
        <span className="absolute inset-y-0 left-1/2 aspect-square -translate-x-1/2 mask-[linear-gradient(to_right,transparent,black_20%,black_80%,transparent)]">
          <Image src="/images/toki-osman.jpg" alt="" fill sizes="200px" className="object-cover" />
        </span>
        <span className="absolute inset-0 rounded-lg shadow-[inset_0_0_0_2px_#8ab4f8]" />
        <span className="absolute inset-x-0 bottom-0 h-10 bg-linear-to-t from-[#000]/55 to-transparent" />
        <span className="absolute bottom-1.5 left-2 font-sans text-[8.5px] font-medium text-[#fff]">{art.call.host}</span>
        {/* voice bars */}
        <span className="absolute top-2 right-2 flex size-4.5 items-center justify-center gap-[1.5px] rounded-full bg-[#1a73e8]">
          {[4, 8, 5].map((h, i) => (
            <span key={i} className="w-0.5 rounded-full bg-[#fff]" style={{ height: h }} />
          ))}
        </span>
        {/* guest self-view */}
        <span className="absolute right-2 bottom-2 h-14 w-20 overflow-hidden rounded-md bg-canary-yellow shadow-[0_2px_8px_rgb(0_0_0/0.35)]">
          <Image src="/avatars/person-2.svg" alt="" fill unoptimized className="object-cover object-[50%_30%]" />
          <span className="absolute bottom-1 left-1 rounded-[3px] bg-[#000]/45 px-1 py-px font-sans text-[7px] leading-none text-[#fff]">{art.call.guest}</span>
          <span className="absolute top-1 right-1 flex size-3 items-center justify-center rounded-full bg-[#000]/45 text-[#fff] [&_svg]:size-1.75">
            <MicOff />
          </span>
        </span>
      </div>

      {/* call bar */}
      <div className="flex items-center justify-between gap-2 px-1 pt-1.5 pb-0.5">
        <span className="hidden min-w-0 truncate font-sans text-[8.5px] text-[#e8eaed] sm:block">
          {art.call.time} <span className="text-[#5f6368]">|</span> {art.call.title}
        </span>
        <span className="mx-auto flex items-center gap-1 sm:mx-0">
          <span className={callBtn}>
            <Mic />
          </span>
          <span className={callBtn}>
            <Video />
          </span>
          <span className={callBtn}>
            <Captions />
          </span>
          <span className={callBtn}>
            <Hand />
          </span>
          <span className={callBtn}>
            <MonitorUp />
          </span>
          <span className="flex h-5.5 w-9 shrink-0 items-center justify-center rounded-full bg-[#ea4335] text-[#fff] [&_svg]:size-2.75">
            <PhoneOff />
          </span>
        </span>
        <span className="hidden items-center gap-2 text-[#e8eaed] sm:flex [&_svg]:size-2.75">
          <Info />
          <Users />
          <MessageSquare />
        </span>
      </div>
    </div>
  );
}
