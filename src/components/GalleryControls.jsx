import { ArrowLeft, ArrowRight } from "lucide-react";

export default function Controls({ step, label }) {
  return (
    <div className="flex shrink-0 items-center gap-2.5">
      {[-1, 1].map((direction) => {
        const Icon =
          direction < 0 ? ArrowLeft : ArrowRight;

        return (
          <button
            key={direction}
            type="button"
            aria-label={
              (direction < 0 ? "Previous " : "Next ") +
              label
            }
            onClick={() => step(direction)}
            className="
              group/control

              relative isolate
              grid

              h-12 w-12
              shrink-0
              cursor-pointer
              place-items-center

              overflow-hidden
              rounded-full

              border
              border-solid
              border-black/15

              bg-white
              text-[#101010]

              transition-[border-color,box-shadow,transform]
              duration-300

              hover:border-[#FBAF01]
              hover:shadow-[0_5px_18px_rgba(251,175,1,0.2)]

              active:scale-90

              focus-visible:outline
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[#FBAF01]

              max-[801px]:h-10
              max-[801px]:w-10

              max-[501px]:h-9
              max-[501px]:w-9

              motion-reduce:transition-none
            "
          >
            {/* Liquid Background */}

            <span
              aria-hidden="true"
              className="
                pointer-events-none

                absolute
                bottom-0
                left-[-25%]

                h-[190%]
                w-[150%]

                rounded-t-[100%]
                bg-[#FBAF01]

                [transform:translate3d(0,101%,0)]

                transition-transform
                duration-[500ms]
                ease-[cubic-bezier(0.22,1,0.36,1)]

                group-hover/control:[transform:translate3d(0,0,0)]

                group-active/control:[transform:translate3d(0,0,0)]

                group-focus-visible/control:[transform:translate3d(0,0,0)]

                motion-reduce:transition-none
              "
            />

            {/* Arrow */}

            <Icon
              size={19}
              strokeWidth={1.8}
              aria-hidden="true"
              className={`
                relative z-10

                transition-transform
                duration-300

                ${
                  direction < 0
                    ? "group-hover/control:-translate-x-0.5"
                    : "group-hover/control:translate-x-0.5"
                }

                max-[501px]:h-4
                max-[501px]:w-4

                motion-reduce:transform-none
              `}
            />
          </button>
        );
      })}
    </div>
  );
}