import type { HTMLAttributes, ReactNode } from 'react';
export type ProductBrandProps = HTMLAttributes<HTMLDivElement> & {
    mark?: ReactNode;
    organization?: ReactNode;
    product: ReactNode;
};
export declare function ProductBrand({ className, mark, organization, product, ...props }: ProductBrandProps): import("react/jsx-runtime").JSX.Element;
