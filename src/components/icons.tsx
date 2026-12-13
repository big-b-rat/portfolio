import type { SVGProps } from "react"

type IconProps = SVGProps<SVGSVGElement> & { size?: number; strokeWidth?: number }

const base = (size: number, props: SVGProps<SVGSVGElement>) => ({
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": true,
    focusable: false,
    ...props,
})

const stroke = (strokeWidth: number) => ({
    stroke: "currentColor",
    strokeWidth,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
})

/** Arrow pointing up-right (the "See more" arrow). Paths copied from the live icon set. */
export function ArrowUpRight({ size = 21, strokeWidth = 1.5, ...props }: IconProps) {
    return (
        <svg {...base(size, props)}>
            <path d="M 8.5 8.5 L 8.5 0 L 0 0" transform="translate(8.75 6.75)" {...stroke(strokeWidth)} />
            <path d="M 10.25 0 L 0 10.25" transform="translate(6.75 7)" {...stroke(strokeWidth)} />
        </svg>
    )
}

export function MailIcon({ size = 20, strokeWidth = 1.5, ...props }: IconProps) {
    return (
        <svg {...base(size, props)}>
            <path
                d="M 0 2 C 0 0.895 0.895 0 2 0 L 12.5 0 C 13.605 0 14.5 0.895 14.5 2 L 14.5 10.5 C 14.5 11.605 13.605 12.5 12.5 12.5 L 2 12.5 C 0.895 12.5 0 11.605 0 10.5 Z"
                transform="translate(4.75 5.75)"
                {...stroke(strokeWidth)}
            />
            <path d="M 0 0 L 6.5 5.75 L 13 0" transform="translate(5.5 6.5)" {...stroke(strokeWidth)} />
        </svg>
    )
}

export function FileTextIcon({ size = 20, strokeWidth = 1.5, ...props }: IconProps) {
    return (
        <svg {...base(size, props)}>
            <path
                d="M 2 14.5 L 10.5 14.5 C 11.605 14.5 12.5 13.605 12.5 12.5 L 12.5 4.25 L 8.25 0 L 2 0 C 0.895 0 0 0.895 0 2 L 0 12.5 C 0 13.605 0.895 14.5 2 14.5 Z"
                transform="translate(5.75 4.75)"
                {...stroke(strokeWidth)}
            />
            <path d="M 4.25 4.25 L 0 4.25 L 0 0" transform="translate(13.75 5)" {...stroke(strokeWidth)} />
            <path d="M 0 0 L 4.5 0" transform="translate(9.75 15.25)" {...stroke(strokeWidth)} />
            <path d="M 0 0 L 4.5 0" transform="translate(9.75 12.25)" {...stroke(strokeWidth)} />
        </svg>
    )
}

export function LinkedInIcon({ size = 14, ...props }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden focusable={false} {...props}>
            <path d="M 13.631 13.635 L 11.262 13.635 L 11.262 9.922 C 11.262 9.037 11.244 7.897 10.027 7.897 C 8.792 7.897 8.603 8.861 8.603 9.857 L 8.603 13.635 L 6.234 13.635 L 6.234 6 L 8.51 6 L 8.51 7.041 L 8.541 7.041 C 8.859 6.441 9.632 5.807 10.787 5.807 C 13.188 5.807 13.632 7.387 13.632 9.444 L 13.632 13.635 Z M 3.558 4.955 C 3.193 4.956 2.843 4.811 2.584 4.553 C 2.326 4.294 2.182 3.944 2.183 3.579 C 2.183 2.819 2.799 2.203 3.559 2.203 C 4.319 2.204 4.935 2.82 4.935 3.58 C 4.934 4.34 4.318 4.956 3.558 4.955 M 4.746 13.635 L 2.37 13.635 L 2.37 6 L 4.746 6 Z M 14.817 0 L 1.181 0 C 0.528 0 0 0.516 0 1.153 L 0 14.847 C 0 15.485 0.528 16 1.181 16 L 14.815 16 C 15.467 16 16 15.485 16 14.847 L 16 1.153 C 16 0.516 15.467 0 14.815 0 Z" />
        </svg>
    )
}

export function BehanceIcon({ size = 14, ...props }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden focusable={false} {...props}>
            <path d="M 11.313 8.563 C 11.655 8.881 12.114 9.044 12.58 9.014 C 12.946 9.024 13.304 8.912 13.601 8.698 C 13.842 8.541 14.025 8.308 14.12 8.038 L 15.843 8.038 C 15.659 8.809 15.211 9.492 14.577 9.968 C 13.967 10.372 13.247 10.577 12.516 10.555 C 11.994 10.562 11.476 10.464 10.993 10.266 C 10.556 10.084 10.165 9.808 9.845 9.459 C 9.527 9.092 9.283 8.668 9.125 8.21 C 8.947 7.697 8.861 7.157 8.869 6.614 C 8.866 6.081 8.955 5.551 9.133 5.048 C 9.625 3.598 10.994 2.629 12.525 2.646 C 13.077 2.635 13.621 2.764 14.109 3.021 C 14.55 3.262 14.93 3.601 15.221 4.011 C 15.519 4.441 15.732 4.923 15.85 5.433 C 15.979 5.98 16.025 6.544 15.987 7.105 L 10.854 7.105 C 10.812 7.632 10.977 8.154 11.313 8.563 M 4.631 0.001 C 5.064 -0.007 5.495 0.037 5.917 0.133 C 6.272 0.21 6.609 0.355 6.91 0.558 C 7.189 0.76 7.409 1.032 7.549 1.346 C 7.709 1.732 7.787 2.148 7.776 2.566 C 7.795 3.026 7.677 3.481 7.439 3.874 C 7.189 4.245 6.842 4.542 6.437 4.732 C 6.987 4.88 7.466 5.22 7.788 5.69 C 8.097 6.188 8.253 6.766 8.235 7.352 C 8.245 7.819 8.149 8.283 7.953 8.707 C 7.772 9.077 7.506 9.4 7.177 9.649 C 6.84 9.896 6.459 10.078 6.055 10.187 C 5.637 10.304 5.204 10.362 4.77 10.36 L 0 10.36 L 0 0.001 Z M 4.475 8.601 C 4.681 8.604 4.884 8.582 5.085 8.535 C 5.268 8.494 5.441 8.419 5.596 8.314 C 5.748 8.208 5.87 8.066 5.952 7.901 C 6.047 7.69 6.091 7.459 6.079 7.228 C 6.121 6.802 5.963 6.379 5.651 6.085 C 5.325 5.845 4.925 5.726 4.521 5.748 L 2.161 5.748 L 2.161 8.601 Z M 13.565 4.623 C 13.274 4.332 12.872 4.182 12.462 4.21 C 12.193 4.2 11.926 4.259 11.687 4.383 C 11.497 4.488 11.33 4.628 11.195 4.796 C 11.075 4.954 10.985 5.133 10.931 5.324 C 10.881 5.484 10.851 5.647 10.839 5.814 L 14.019 5.814 C 13.991 5.381 13.833 4.966 13.566 4.624 Z M 4.356 4.191 C 4.696 4.205 5.03 4.103 5.305 3.902 C 5.571 3.666 5.709 3.316 5.678 2.96 C 5.687 2.756 5.646 2.552 5.559 2.366 C 5.485 2.219 5.371 2.096 5.229 2.011 C 5.086 1.918 4.924 1.856 4.755 1.828 C 4.572 1.793 4.385 1.776 4.199 1.78 L 2.161 1.78 L 2.161 4.2 L 4.356 4.2 Z M 14.413 0.693 L 10.429 0.693 L 10.429 1.711 L 14.413 1.711 Z" transform="translate(0 2.722)" />
        </svg>
    )
}
