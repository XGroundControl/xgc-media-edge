import { type HTMLAttributes, type ReactNode } from 'react';
export type PanelProps = Omit<HTMLAttributes<HTMLElement>, 'title'> & {
    actions?: ReactNode;
    bodyLayout?: 'block' | 'column';
    bodyScroll?: boolean;
    /**
     * `framed` is the normal card chrome. Deep nesting is flattened
     * automatically from the third Panel level onward; products should not
     * calculate nesting depth themselves. `flat` remains available when the
     * product intentionally wants a borderless section earlier.
     */
    chrome?: 'framed' | 'flat';
    description?: ReactNode;
    fill?: boolean;
    /** Extra attributes stamped on the panel header chrome (markable identity). */
    headerProps?: Omit<HTMLAttributes<HTMLElement>, 'children' | 'className'> & {
        [attribute: `data-${string}`]: string | number | boolean | undefined;
    };
    padding?: 'default' | 'none';
    title?: ReactNode;
};
export declare function Panel({ actions, bodyLayout, bodyScroll, children, chrome, className, description, fill, headerProps, padding, title, ...props }: PanelProps): import("react/jsx-runtime").JSX.Element;
