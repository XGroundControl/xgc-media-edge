import { type AnchorHTMLAttributes, type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
type DataAttributes = {
    [key: `data-${string}`]: boolean | number | string | undefined;
};
export type AppShellProps = HTMLAttributes<HTMLDivElement> & {
    contentClassName?: string;
    contentPadding?: 'default' | 'none';
    height?: 'viewport' | 'parent';
    mobileBreakpoint?: 'compact' | 'mobile';
    mobileLayout?: 'document' | 'fixed';
    overlays?: ReactNode;
    sidebar?: ReactNode;
    topbar?: ReactNode;
    workspaceClassName?: string;
};
export declare function AppShell({ children, className, contentClassName, contentPadding, height, mobileBreakpoint, mobileLayout, overlays, sidebar, topbar, workspaceClassName, ...props }: AppShellProps): import("react/jsx-runtime").JSX.Element;
export type ResponsiveSplitProps = HTMLAttributes<HTMLDivElement> & {
    primary: ReactNode;
    ratio?: 'balanced' | 'primary' | 'secondary';
    secondary: ReactNode;
};
export declare function ResponsiveSplit({ className, primary, ratio, secondary, ...props }: ResponsiveSplitProps): import("react/jsx-runtime").JSX.Element;
export type AppSidebarProps = Omit<HTMLAttributes<HTMLElement>, 'children'> & {
    brandLabel: ReactNode;
    /** Remains visible as the collapse/expand affordance when the sidebar is collapsed. */
    brandMark: ReactNode;
    children: ReactNode;
    collapsed?: boolean;
    collapseLabel?: string;
    defaultCollapsed?: boolean;
    expandLabel?: string;
    footer?: ReactNode;
    footerProps?: HTMLAttributes<HTMLDivElement>;
    mobileDismissLabel?: string;
    mobileMode?: 'drawer' | 'rail';
    mobileOpen?: boolean;
    onCollapsedChange?: (collapsed: boolean) => void;
    onMobileOpenChange?: (open: boolean) => void;
    toggleProps?: Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-expanded' | 'children' | 'onClick' | 'type'> & DataAttributes;
};
export declare function AppSidebar({ brandLabel, brandMark, children, className, collapsed, collapseLabel, defaultCollapsed, expandLabel, footer, footerProps, mobileDismissLabel, mobileMode, mobileOpen, onCollapsedChange, onKeyDown, onMobileOpenChange, toggleProps, ...props }: AppSidebarProps): import("react/jsx-runtime").JSX.Element;
export declare function SidebarNav({ className, ...props }: HTMLAttributes<HTMLElement>): import("react/jsx-runtime").JSX.Element;
export type SidebarNavItemProps = {
    active?: boolean;
    badge?: ReactNode;
    buttonProps?: Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'disabled' | 'onClick' | 'type'>;
    className?: string;
    dataAttributes?: DataAttributes;
    depth?: 0 | 1;
    disabled?: boolean;
    href?: string;
    icon?: ReactNode;
    label: ReactNode;
    linkProps?: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'href' | 'onClick'>;
    onSelect?: () => void;
    size?: 'compact' | 'default';
};
export declare function SidebarNavItem({ active, badge, buttonProps, className, dataAttributes, depth, disabled, href, icon, label, linkProps, onSelect, size, }: SidebarNavItemProps): import("react/jsx-runtime").JSX.Element;
export type TopbarProps = Omit<HTMLAttributes<HTMLElement>, 'children' | 'title'> & {
    actions?: ReactNode;
    brand?: ReactNode;
    navigation?: ReactNode;
    title?: ReactNode;
};
export declare function Topbar({ actions, brand, className, navigation, title, ...props }: TopbarProps): import("react/jsx-runtime").JSX.Element;
export {};
