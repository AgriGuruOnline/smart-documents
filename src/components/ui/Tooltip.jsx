import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../../lib/utils';

const Tooltip = ({ content, children, className }) => {
    const [isVisible, setIsVisible] = useState(false);
    const [coords, setCoords] = useState({ top: 0, left: 0, arrowLeft: '50%', position: 'top' });
    const targetRef = useRef(null);

    const updatePosition = () => {
        if (!targetRef.current) return;

        const rect = targetRef.current.getBoundingClientRect();
        const tooltipWidth = 256; // Matching w-64
        const padding = 12;

        // Find the modal container to stay within its bounds
        const modal = targetRef.current.closest('.max-w-md, .max-w-lg, .relative.bg-white');
        const boundary = modal ? modal.getBoundingClientRect() : { top: 0, left: padding, right: window.innerWidth - padding, bottom: window.innerHeight };

        const boundaryLeft = boundary.left + padding;
        const boundaryRight = (boundary.right || window.innerWidth) - padding;
        const boundaryTop = boundary.top + padding;

        // Initial horizontal center position
        let left = rect.left + rect.width / 2;

        // Vertical check - default to top
        let position = 'top';
        let top = rect.top + window.scrollY;

        // If tooltip would go above modal top, flip to bottom
        // Rough estimate of tooltip height is 60px
        if (rect.top - 70 < boundaryTop) {
            position = 'bottom';
            top = rect.bottom + window.scrollY + 16; // Adjust for translation
        }

        // Adjust horizontal position to stay within boundary
        let finalLeft = left;
        if (left - tooltipWidth / 2 < boundaryLeft) {
            finalLeft = boundaryLeft + tooltipWidth / 2;
        } else if (left + tooltipWidth / 2 > boundaryRight) {
            finalLeft = boundaryRight - tooltipWidth / 2;
        }

        // Calculate arrow offset
        const offset = left - finalLeft;
        const arrowLeft = `calc(50% + ${offset}px)`;

        setCoords({
            top: top,
            left: finalLeft + window.scrollX,
            arrowLeft: arrowLeft,
            position: position
        });
    };

    useEffect(() => {
        if (isVisible) {
            updatePosition();
            window.addEventListener('scroll', updatePosition, true);
            window.addEventListener('resize', updatePosition);
        }
        return () => {
            window.removeEventListener('scroll', updatePosition, true);
            window.removeEventListener('resize', updatePosition);
        };
    }, [isVisible]);

    return (
        <>
            <div
                ref={targetRef}
                onMouseEnter={() => setIsVisible(true)}
                onMouseLeave={() => setIsVisible(false)}
                className={cn("inline-flex items-center justify-center", className)}
            >
                {children}
            </div>
            {isVisible && createPortal(
                <div
                    style={{
                        position: 'absolute',
                        top: `${coords.top}px`,
                        left: `${coords.left}px`,
                        transform: coords.position === 'top' ? 'translate(-50%, -100%) translateY(-8px)' : 'translate(-50%, 0) translateY(-8px)',
                        zIndex: 10000,
                    }}
                    className="pointer-events-none animate-in fade-in zoom-in-95 duration-200"
                >
                    <div className="px-4 py-2.5 bg-[#1e293b] text-white text-[12px] leading-relaxed font-medium rounded-xl w-64 text-center shadow-2xl relative border border-slate-700/50 backdrop-blur-md">
                        {content}
                        {coords.position === 'top' ? (
                            <div
                                style={{ left: coords.arrowLeft }}
                                className="absolute top-full -translate-x-1/2 -mt-[1px] border-[6px] border-transparent border-t-[#1e293b]"
                            ></div>
                        ) : (
                            <div
                                style={{ left: coords.arrowLeft }}
                                className="absolute bottom-full -translate-x-1/2 -mb-[1px] border-[6px] border-transparent border-b-[#1e293b]"
                            ></div>
                        )}
                    </div>
                </div>,
                document.body
            )}
        </>
    );
};

export { Tooltip };
