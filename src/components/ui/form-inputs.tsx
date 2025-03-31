"use client";
import * as React from "react";
import { cn } from "@/lib/utils";
import { useMotionTemplate, useMotionValue, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

//////////////////////
/// Input Component
//////////////////////
const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => {
  const radius = 100; // increase this to enlarge the hover effect
  const [visible, setVisible] = React.useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({
    currentTarget,
    clientX,
    clientY,
  }: {
    currentTarget: HTMLElement;
    clientX: number;
    clientY: number;
  }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }
  return (
    <motion.div
      style={{
        background: useMotionTemplate`
          radial-gradient(
            ${visible ? radius + "px" : "0px"} circle at ${mouseX}px ${mouseY}px,
            var(--primary),
            transparent 80%
          )
        `,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      className="group/input rounded-lg p-[2px] transition duration-300"
    >
      <input
        type={type}
        className={cn(
          `shadow-input flex h-10 w-full rounded-md border-none bg-medium/15 px-3 py-2 text-sm text-black transition duration-400 group-hover/input:shadow-none file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-dark/30 focus-visible:ring-[2px] focus-visible:ring-accent focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50`,
          className
        )}
        ref={ref}
        {...props}
      />
    </motion.div>
  );
});
Input.displayName = "Input";

//////////////////////
/// Dropdown Component
//////////////////////
export interface DropdownProps {
  options: string[];
  name: string;
  defaultValue?: string;
  onSelect?: (option: string) => void;
}

const Dropdown = React.forwardRef<HTMLDivElement, DropdownProps>(
  ({ options, name, defaultValue, onSelect }, ref) => {
    const radius = 100;
    const [visible, setVisible] = React.useState(false);
    const [open, setOpen] = React.useState(false);
    const [selected, setSelected] = React.useState(defaultValue || options[0]);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    function handleMouseMove({
      currentTarget,
      clientX,
      clientY,
    }: {
      currentTarget: HTMLElement;
      clientX: number;
      clientY: number;
    }) {
      const { left, top } = currentTarget.getBoundingClientRect();
      mouseX.set(clientX - left);
      mouseY.set(clientY - top);
    }

    function handleSelect(option: string) {
      setSelected(option);
      setOpen(false);
      if (onSelect) onSelect(option);
    }

    return (
      <div className="relative w-full" ref={ref}>
        {/* Hidden input for form submission */}
        <input type="hidden" name={name} value={selected} />

        <motion.div
          style={{
            background: useMotionTemplate`
              radial-gradient(
                ${visible ? radius + "px" : "0px"} circle at ${mouseX}px ${mouseY}px,
                var(--primary),
                transparent 80%
              )
            `,
          }}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setVisible(true)}
          onMouseLeave={() => setVisible(false)}
          className="group/dropdown w-full cursor-pointer rounded-lg p-[2px] transition duration-300"
          onClick={() => setOpen((prev) => !prev)}
        >
          <div
            className="shadow-input flex h-10 w-full cursor-pointer items-center justify-between rounded-md bg-light px-3 py-2 text-sm text-black transition duration-300 select-none focus:ring-2 focus:ring-accent focus:outline-none"
          >
            {selected}
            <ChevronDown className="h-4 w-4 text-medium transition-transform duration-200" />
          </div>
        </motion.div>

        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="absolute left-0 z-50 mt-1 w-full overflow-hidden rounded-md border border-medium bg-light shadow-lg"
          >
            {options.map((option, index) => (
              <li
                key={index}
                onClick={() => handleSelect(option)}
                className="cursor-pointer px-4 py-2 text-sm text-dark transition duration-200 hover:bg-medium/10"
              >
                {option}
              </li>
            ))}
          </motion.ul>
        )}
      </div>
    );
  }
);
Dropdown.displayName = "Dropdown";

//////////////////////
/// Popover Component
//////////////////////
export interface PopoverProps {
  options: string[];
  name: string;
  multiple?: boolean;
  defaultValue?: string | string[];
  onSelect?: (selected: string | string[]) => void;
}

const Popover = React.forwardRef<HTMLDivElement, PopoverProps>(
  ({ options, name, multiple = false, defaultValue = [], onSelect }, ref) => {
    const isMultiple = multiple;
    const [selected, setSelected] = React.useState<string[]>(
      Array.isArray(defaultValue) ? defaultValue : [defaultValue]
    );

    function handleSelect(option: string) {
      let newSelection: string[];

      if (isMultiple) {
        newSelection = selected.includes(option)
          ? selected.filter((item) => item !== option)
          : [...selected, option];
      } else {
        newSelection = [option];
      }

      setSelected(newSelection);
      if (onSelect) onSelect(isMultiple ? newSelection : newSelection[0]);
    }

    return (
      <div className="w-full" ref={ref}>
        {/* Hidden inputs for form submission */}
        {selected.map((value, index) => (
          <input key={index} type="hidden" name={name} value={value} />
        ))}

        <div className="flex flex-wrap gap-4">
          {options.map((option, index) => {
            const isSelected = selected.includes(option);
            return (
              <motion.div
                key={index}
                onClick={() => handleSelect(option)}
                whileHover={{ scale: 1.05 }}
                className={`cursor-pointer rounded-md border p-2 text-center transition-all ${isSelected
                  ? "border-accent bg-accent text-light shadow-md"
                  : "border-medium bg-light text-black"
                  }`}
              >
                {option}
              </motion.div>
            );
          })}
        </div>
      </div>
    );
  }
);
Popover.displayName = "Popover";

//////////////////////
/// Textarea Component
//////////////////////
const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => {
  return (
    <textarea
      ref={ref}
      className={cn(
        `shadow-input flex w-full rounded-md border-none bg-medium/15 px-3 py-2 text-sm text-black transition duration-400 placeholder:text-dark/30 focus-visible:ring-[2px] focus-visible:ring-accent focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50`,
        className
      )}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";

export { Input, Dropdown, Popover, Textarea };
