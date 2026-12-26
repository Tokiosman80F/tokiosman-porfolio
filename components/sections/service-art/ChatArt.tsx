import { ArrowUp, FileText, Search, Sparkles } from "lucide-react";
import { serviceArt as art } from "@/content/services";
import { cn } from "@/lib/utils";
import { lift } from "./lift";

/* 3 · AI chatbot + SEO: a Google result for the store's shipping page (back, the SEO half) and, in front, the
   store's chat widget answering the same question from its own policy document. Fixed hex colours, not theme
   tokens (real app chrome): identical in light and dark. */
export function ChatArt() {
  return (
    <>
      {/* search result */}
      <div className="absolute top-5 left-5 w-[72%] rounded-xl sm:top-8 bg-[#fff] p-2.5 shadow-[0_10px_24px_-10px_rgb(0_0_0/0.3),0_0_0_0.5px_rgb(0_0_0/0.12)] transition-transform duration-300 ease-out group-hover:-translate-x-1 motion-reduce:transition-none sm:left-8">
        <div className="flex items-center gap-1.5 rounded-full px-2.5 py-1 shadow-[0_1px_4px_rgb(32_33_36/0.28)]">
          <Search className="size-2.5 shrink-0 text-[#5f6368]" />
          <span className="truncate font-sans text-[9px] text-[#202124]">{art.serp.query}</span>
        </div>
        <div className="mt-2.5 flex items-center gap-1.5">
          <span className="flex size-[16px] shrink-0 items-center justify-center rounded-full bg-[#f1f3f4] font-sans text-[7px] font-bold text-[#202124]">
            {art.serp.site[0]}
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-sans text-[8px] text-[#202124]">{art.serp.site}</span>
            <span className="block truncate font-sans text-[7px] text-[#4d5156]">{art.serp.url}</span>
          </span>
        </div>
        <p className="mt-1 truncate font-sans text-[11px] text-[#1a0dab]">{art.serp.title}</p>
        <div className="mt-1 h-0.75 w-11/12 rounded-full bg-[#e8eaed]" />
        <div className="mt-1 h-0.75 w-3/5 rounded-full bg-[#e8eaed]" />
      </div>

      {/* chat widget */}
      <div className={cn("absolute top-11 right-5 w-[58%] max-w-60 overflow-hidden rounded-xl bg-[#fff] shadow-[0_24px_40px_-14px_rgb(0_0_0/0.45),0_0_0_0.5px_rgb(0_0_0/0.15)] sm:right-8", lift)}>
        <div className="flex items-center gap-1.5 bg-[#121212] px-2.5 py-1.5">
          <span className="flex size-4.5 shrink-0 items-center justify-center rounded-full bg-canary-yellow text-[#121212] [&_svg]:size-2.5">
            <Sparkles />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-sans text-[9px] font-semibold text-[#fff]">{art.chat.bot}</span>
            <span className="flex items-center gap-1 font-sans text-[7px] text-[#a1a1aa]">
              <span className="size-1.25 rounded-full bg-[#22c55e]" />
              {art.chat.status}
            </span>
          </span>
        </div>
        <div className="space-y-1.5 bg-[#f7f7f8] px-2 py-2">
          <div className="flex justify-end">
            <span className="rounded-[10px] rounded-br-[3px] bg-[#121212] px-2 py-1 font-sans text-[9px] text-[#fff]">{art.chat.question}</span>
          </div>
          <div className="max-w-[88%] rounded-[10px] rounded-bl-[3px] bg-[#fff] px-2 py-1.5 shadow-[0_0_0_0.5px_rgb(0_0_0/0.1)]">
            <p className="font-sans text-[9px] text-[#121212]">{art.chat.answer}</p>
            <span className="mt-1 inline-flex max-w-full items-center gap-1 rounded-sm bg-[#f1f3f4] px-1 py-0.5 font-mono text-[7px] text-[#3f3f46]">
              <FileText className="size-2 shrink-0" />
              <span className="truncate">{art.chat.source}</span>
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2 border-t border-[#ececec] px-2 py-1.5">
          <span className="flex-1 truncate font-sans text-[9px] text-[#71717a]">{art.chat.placeholder}</span>
          <span className="flex size-4.5 shrink-0 items-center justify-center rounded-full bg-[#121212] text-[#fff]">
            <ArrowUp className="size-2.5" />
          </span>
        </div>
      </div>
    </>
  );
}
