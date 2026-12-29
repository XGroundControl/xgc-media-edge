import { type AnchorHTMLAttributes, type ButtonHTMLAttributes } from 'react';
export type ButtonTone = 'default' | 'primary' | 'danger' | 'success';
export type ButtonAppearance = 'default' | 'ghost' | 'solid' | 'raised' | 'inverse' | 'flat';
export type ComponentSize = 'default' | 'compact';
export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    appearance?: ButtonAppearance;
    iconOnly?: boolean;
    tone?: ButtonTone;
    uiSize?: ComponentSize;
};
export declare const Button: import("react").ForwardRefExoticComponent<ButtonHTMLAttributes<HTMLButtonElement> & {
    appearance?: ButtonAppearance;
    iconOnly?: boolean;
    tone?: ButtonTone;
    uiSize?: ComponentSize;
} & import("react").RefAttributes<HTMLButtonElement>>;
export type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
    appearance?: ButtonAppearance;
    iconOnly?: boolean;
    tone?: ButtonTone;
    uiSize?: ComponentSize;
};
export declare const ButtonLink: import("react").ForwardRefExoticComponent<AnchorHTMLAttributes<HTMLAnchorElement> & {
    appearance?: ButtonAppearance;
    iconOnly?: boolean;
    tone?: ButtonTone;
    uiSize?: ComponentSize;
} & import("react").RefAttributes<HTMLAnchorElement>>;
