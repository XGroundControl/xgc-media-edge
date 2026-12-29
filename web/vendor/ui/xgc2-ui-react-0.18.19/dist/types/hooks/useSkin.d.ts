import { type SetStateAction } from 'react';
export type XGCSkin = 'dark' | 'light';
/**
 * A product-owned, already initialized skin authority. Successful writes publish
 * the committed snapshot and notify subscribers before resolving. Failed writes
 * reject without replacing the authoritative snapshot. The owner defines commit
 * ordering/conflicts; ui-react does not queue, retry, or persist writes.
 */
export interface SkinStore {
    getSnapshot(): XGCSkin;
    subscribe(listener: () => void): () => void;
    setSkin(next: XGCSkin): Promise<void>;
}
export type SkinOptions = {
    store: SkinStore;
};
/** An explicit, nonpersistent store for previews and applications without saved preferences. */
export declare function createMemorySkinStore(initialSkin: XGCSkin): SkinStore;
/** Call after the product restores its store, before the first React render. Never writes the store. */
export declare function initializeSkin({ store }: SkinOptions): XGCSkin;
/** Shared document skin and subscriptions; persistence belongs to the injected store. */
export declare function useSkin({ store }: SkinOptions): readonly [XGCSkin, (next: SetStateAction<XGCSkin>) => Promise<void>];
