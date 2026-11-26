import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Slot } from "@radix-ui/react-slot"

const buttonVariants = cva(
  "group/rollover cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "inline-flex items-center justify-center rounded-control bg-accent text-ink",
        ghost: "inline-flex items-center justify-center bg-transparent text-inherit",
        outline: "inline-flex items-center justify-between rounded-control border border-rule text-inherit transition-colors hover:border-current focus-visible:border-current",
        link: "inline-flex items-center border-b border-current text-inherit",
        project: "group block min-w-0 cursor-zoom-in text-left",
      },
      size: {
        default: "min-h-11 gap-3 px-2 text-caption font-medium tracking-label uppercase",
        nav: "rounded-none gap-2 text-inherit uppercase sm:gap-4",
        content: "",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
