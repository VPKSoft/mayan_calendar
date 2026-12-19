import classNames from "classnames";
import type { ReactNode } from "react";
import { styled } from "styled-components";
import type { BaseProps } from "../Types/BaseTypes.ts";

/** The props for the {@link MayaNumeral} component. */
type MayaNumeralProps = {
    /** The number to draw, 0-19. */
    value: number;
    /** The height of the numeral in pixels. */
    size?: number;
    /** The accessible label; the number itself by default. */
    label?: string;
} & BaseProps;

const width = 100;
const barHeight = 16;
const dotRadius = 8;
const gap = 7;

/**
 * Draws a Maya numeral 0-19 in the head-variant-free bar-and-dot notation: a dot is one, a bar is five, and the
 * shell is zero. The dots sit above the bars, the way the numerals are written next to a glyph in inscriptions.
 */
let MayaNumeral = ({ className, value, size = 48, label }: MayaNumeralProps) => {
    const n = Math.max(0, Math.min(19, Math.trunc(value)));
    const bars = Math.floor(n / 5);
    const dots = n % 5;
    const rows = bars + (dots > 0 ? 1 : 0);
    const height = n === 0 ? 60 : rows * barHeight + (rows - 1) * gap;
    const shapes: ReactNode[] = [];

    if (n === 0) {
        // The shell: an oval with two inner arcs.
        shapes.push(
            <g key="shell" fill="none" stroke="currentColor" strokeWidth={6} strokeLinecap="round">
                <ellipse cx={50} cy={30} rx={42} ry={24} fill="currentColor" fillOpacity={0.12} />
                <path d="M 20 24 Q 50 6 80 24" />
                <path d="M 22 38 Q 50 54 78 38" />
                <path d="M 50 12 L 50 48" />
            </g>
        );
    } else {
        let y = 0;
        if (dots > 0) {
            const step = width / dots;
            for (let i = 0; i < dots; i++) {
                shapes.push(<circle key={`d${i}`} cx={step * (i + 0.5)} cy={y + barHeight / 2} r={dotRadius} />);
            }
            y += barHeight + gap;
        }
        for (let i = 0; i < bars; i++) {
            shapes.push(<rect key={`b${i}`} x={4} y={y} width={width - 8} height={barHeight} rx={5} />);
            y += barHeight + gap;
        }
    }

    // Keep the aspect so every numeral is drawn at the same scale: the tallest (three bars and dots) is 4 rows.
    const maxHeight = 4 * barHeight + 3 * gap;
    return (
        <svg
            className={classNames(MayaNumeral.name, className)}
            viewBox={`0 ${-(maxHeight - height)} ${width} ${maxHeight}`}
            height={size}
            width={(size * width) / maxHeight}
            role="img"
            aria-label={label ?? String(n)}
            fill="currentColor"
        >
            <title>{label ?? String(n)}</title>
            {shapes}
        </svg>
    );
};

MayaNumeral = styled(MayaNumeral)`
    display: inline-block;
    flex: none;
    overflow: visible;
`;

export { MayaNumeral };
