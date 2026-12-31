"use client";
import * as Dialog from "@radix-ui/react-dialog";
import { Play, X, Expand } from "lucide-react";
export default function MediaPreview({ item: g }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger className="print group min-w-0 text-left font-bold">
        <span className="relative mb-3 block aspect-[4/5] overflow-hidden rounded-2xl bg-neutral-900">
          <img
            className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
            src={"/work-assets/" + g.file}
            alt=""
            loading="lazy"
          />
          <i>{g.video ? <Play /> : <Expand />}</i>
        </span>
        {g.caption}
        <small className="mt-[5px] block text-[#665f52]">{g.brand}</small>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="shade fixed inset-0 z-[1000] bg-[#100e09b8] backdrop-blur-[7px] animate-[veil_.25s_both]" />
        <Dialog.Content className="viewer fixed inset-0 z-[1002] m-auto h-fit w-fit max-w-[94vw] text-center text-white animate-[rise_.35s]">
          <Dialog.Close aria-label="Close preview">
            <X />
          </Dialog.Close>
          {g.video ? (
            <video
              autoPlay
              playsInline
              controls
              muted
              src={"/work-assets/" + g.video}
            />
          ) : (
            <img src={"/work-assets/" + g.file} alt={g.caption} />
          )}
          <Dialog.Title>{g.caption}</Dialog.Title>
          <Dialog.Description>{g.brand}</Dialog.Description>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
