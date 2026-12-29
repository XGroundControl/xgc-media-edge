import { type HTMLAttributes, type InputHTMLAttributes, type ReactElement, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import type { ComponentSize } from './Button';
export type SelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> & {
    onValueChange?: (value: string) => void;
    uiSize?: ComponentSize;
};
export declare const Select: import("react").ForwardRefExoticComponent<Omit<SelectHTMLAttributes<HTMLSelectElement>, "size"> & {
    onValueChange?: (value: string) => void;
    uiSize?: ComponentSize;
} & import("react").RefAttributes<HTMLSelectElement>>;
type DescribedControlProps = {
    id?: string;
    'aria-describedby'?: string;
    'aria-invalid'?: boolean | 'false' | 'true' | 'grammar' | 'spelling';
};
export type FormFieldProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
    children: ReactElement<DescribedControlProps>;
    description?: ReactNode;
    error?: ReactNode;
    htmlFor?: string;
    label: ReactNode;
    required?: boolean;
    tooltip?: ReactNode;
    tooltipEnabled?: boolean;
    'data-xgc-id'?: string;
};
export declare const FormField: import("react").ForwardRefExoticComponent<Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    children: ReactElement<DescribedControlProps>;
    description?: ReactNode;
    error?: ReactNode;
    htmlFor?: string;
    label: ReactNode;
    required?: boolean;
    tooltip?: ReactNode;
    tooltipEnabled?: boolean;
    'data-xgc-id'?: string;
} & import("react").RefAttributes<HTMLDivElement>>;
export type FormGroupProps = HTMLAttributes<HTMLFieldSetElement> & {
    description?: ReactNode;
    error?: ReactNode;
    label: ReactNode;
    required?: boolean;
};
export declare const FormGroup: import("react").ForwardRefExoticComponent<HTMLAttributes<HTMLFieldSetElement> & {
    description?: ReactNode;
    error?: ReactNode;
    label: ReactNode;
    required?: boolean;
} & import("react").RefAttributes<HTMLFieldSetElement>>;
export type SegmentedControlOption = {
    ariaControls?: string;
    dataXgcId?: string;
    disabled?: boolean;
    icon?: ReactNode;
    id?: string;
    label: ReactNode;
    value: string;
};
export type SegmentedControlProps = Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> & {
    ariaLabel: string;
    asTabs?: boolean;
    dataXgcId?: string;
    dataXgcRole?: string;
    onValueChange: (value: string) => void;
    optionClassName?: string;
    optionDataXgcRole?: string;
    options: readonly SegmentedControlOption[];
    size?: ComponentSize;
    value: string;
    variant?: 'contained' | 'underline';
};
export declare function SegmentedControl({ ariaLabel, asTabs, className, dataXgcId, dataXgcRole, onValueChange, optionClassName, optionDataXgcRole, options, size, value, variant, ...props }: SegmentedControlProps): import("react/jsx-runtime").JSX.Element;
export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
    onValueChange?: (value: string) => void;
};
export declare const Textarea: import("react").ForwardRefExoticComponent<TextareaHTMLAttributes<HTMLTextAreaElement> & {
    onValueChange?: (value: string) => void;
} & import("react").RefAttributes<HTMLTextAreaElement>>;
export type BooleanControlProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'role' | 'type'> & {
    checked: boolean;
    dataXgcId?: string;
    dataXgcRole?: string;
    description?: ReactNode;
    label?: ReactNode;
    layout?: 'field' | 'inline';
    onCheckedChange: (checked: boolean) => void;
    tooltip?: ReactNode;
    tooltipEnabled?: boolean;
};
export declare function Checkbox(props: BooleanControlProps): import("react/jsx-runtime").JSX.Element;
export declare function Switch(props: BooleanControlProps): import("react/jsx-runtime").JSX.Element;
export type FormActionsProps = HTMLAttributes<HTMLDivElement> & {
    status?: ReactNode;
};
export declare function FormActions({ children, className, status, ...props }: FormActionsProps): import("react/jsx-runtime").JSX.Element;
export {};
