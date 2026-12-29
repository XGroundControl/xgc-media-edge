import type { HTMLAttributes } from 'react';
export type StatusTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';
export type StatusTextProps = HTMLAttributes<HTMLSpanElement> & {
    status: string;
    tone?: StatusTone;
};
export declare function StatusText({ children, className, status, tone, ...props }: StatusTextProps): import("react/jsx-runtime").JSX.Element;
