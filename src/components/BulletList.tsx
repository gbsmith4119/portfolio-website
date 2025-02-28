import { use, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

interface BulletListProps {
    className?: string;
    titleClassName?: string;
    bulletClassName?: string;
    dropDown?: boolean;
    allowMultiple?: boolean;
    defaultOpen?: boolean;
    items: { title: React.ReactNode; content: React.ReactNode }[];
}

export default function BulletList({
    className = "",
    bulletClassName = "",
    titleClassName = "",
    dropDown = true,
    allowMultiple = false,
    defaultOpen = false,
    items
}: BulletListProps) {
    const [openIndexes, setOpenIndexes] = useState<number[]>(() => {
        if (dropDown) {
            return items.map((_, index) => defaultOpen ? index : -1).filter(index => index !== -1);
        } else {
            return defaultOpen ? items.map((_, i) => i) : [];
        }
    });

    const toggleItem = (index: number) => {
        if (!dropDown) return; // Keep all open if dropdown is false

        setOpenIndexes((prev) => {
            if (allowMultiple) {
                return prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index];
            } else {
                return prev.includes(index) ? [] : [index];
            }
        });
    };

    return (
        <ul className={className}>
            {items.map(({ title, content }, index) => (
                <BulletPoint
                    className={bulletClassName}
                    titleClassName={titleClassName}
                    key={index}
                    title={title}
                    isOpen={openIndexes.includes(index)}
                    onClick={() => toggleItem(index)}
                >
                    {content}
                </BulletPoint>
            ))}
        </ul>
    );
}

interface BulletPointProps {
    className?: string;
    titleClassName?: string;
    title: React.ReactNode;
    children: React.ReactNode;
    isOpen: boolean;
    onClick: () => void;
}

export function BulletPoint({ title, children, isOpen, onClick, className = "", titleClassName = "" }: BulletPointProps) {
    const bulletRef = useRef(null);
    const plusRef = useRef(null);

    useGSAP(() => {
        const tl = gsap.timeline();
        if (isOpen) {
            tl.to(bulletRef.current, { height: "auto", opacity: 1, duration: 0.3, ease: "power2.inOut" });
            tl.to(plusRef.current, { rotate: 45, duration: 0.3, ease: "power2.inOut" }, 0);
        } else {
            tl.to(bulletRef.current, { height: 0, opacity: 0, duration: 0.3, ease: "power2.inOut" });
            tl.to(plusRef.current, { rotate: 0, duration: 0.3, ease: "power2.inOut" }, 0);
        }
        tl.play();
    }, [isOpen]); // Re-runs animation when isOpen changes

    return (
        <li className={`my-3 cursor-pointer ${className}`}
            onClick={onClick}>
            <div className="flex flex-row items-center">
                <div
                    ref={plusRef}
                    className="text-3xl w-10 h-10 flex items-center justify-center leading-0 pb-1"
                >
                    +
                </div>
                <h3 className={`${titleClassName}`}>{title}</h3>
            </div>
            <div ref={bulletRef} className="overflow-hidden">
                <p className="mt-2">{children}</p>
            </div>
        </li>
    );
}