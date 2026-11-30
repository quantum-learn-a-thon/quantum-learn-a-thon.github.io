"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

interface AccordionContextValue {
  openValue: string | null;
  toggleValue: (value: string) => void;
}

const AccordionContext = React.createContext<AccordionContextValue | null>(null);
const AccordionItemContext = React.createContext<{
  value: string;
  isOpen: boolean;
} | null>(null);

interface AccordionProps extends React.HTMLAttributes<HTMLDivElement> {
  type?: "single";
  collapsible?: boolean;
  defaultValue?: string;
}

function Accordion({
  collapsible = true,
  defaultValue,
  className,
  children,
  ...props
}: AccordionProps) {
  const [openValue, setOpenValue] = React.useState<string | null>(
    defaultValue ?? null
  );

  const toggleValue = React.useCallback(
    (value: string) => {
      setOpenValue((prev) => {
        if (prev === value) {
          return collapsible ? null : prev;
        }
        return value;
      });
    },
    [collapsible]
  );

  return (
    <AccordionContext.Provider value={{ openValue, toggleValue }}>
      <div data-slot="accordion" className={className} {...props}>
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

interface AccordionItemProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

function AccordionItem({
  value,
  className,
  children,
  ...props
}: AccordionItemProps) {
  const ctx = React.useContext(AccordionContext);
  const isOpen = ctx?.openValue === value;

  return (
    <AccordionItemContext.Provider value={{ value, isOpen }}>
      <div
        data-slot="accordion-item"
        data-state={isOpen ? "open" : "closed"}
        className={cn("border-b border-slate-200 last:border-b-0", className)}
        {...props}
      >
        {children}
      </div>
    </AccordionItemContext.Provider>
  );
}

function AccordionTrigger({
  className,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const accordionCtx = React.useContext(AccordionContext);
  const itemCtx = React.useContext(AccordionItemContext);
  const isOpen = itemCtx?.isOpen ?? false;

  return (
    <div className="flex">
      <button
        type="button"
        data-slot="accordion-trigger"
        data-state={isOpen ? "open" : "closed"}
        aria-expanded={isOpen}
        onClick={() => {
          if (itemCtx) {
            accordionCtx?.toggleValue(itemCtx.value);
          }
        }}
        className={cn(
          "flex flex-1 items-center justify-between gap-4 py-4 text-left text-sm font-medium text-slate-900 transition-colors hover:text-[#1d4ed8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8] [&[data-state=open]>svg]:rotate-180",
          className
        )}
        {...props}
      >
        {children}
        <ChevronDown className="h-4 w-4 shrink-0 text-slate-500 transition-transform duration-150" />
      </button>
    </div>
  );
}

function AccordionContent({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const itemCtx = React.useContext(AccordionItemContext);
  const isOpen = itemCtx?.isOpen ?? false;

  if (!isOpen) {
    return null;
  }

  return (
    <div
      data-slot="accordion-content"
      data-state="open"
      role="region"
      className="overflow-hidden text-sm text-slate-600"
      {...props}
    >
      <div className={cn("pb-4 pt-0 leading-relaxed", className)}>
        {children}
      </div>
    </div>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
