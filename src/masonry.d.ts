/**
 * TypeScript Declarations for @adminuiux/masonry
 */

export interface MasonryItem {
    element: HTMLElement;
    span: number;
    title?: string;
    caption?: string;
    src?: string;
    thumb?: string;
}

export interface MasonryOptions {
    columns?: number;
    gap?: number;
    preview?: boolean;
    thumbPreview?: boolean;
    responsive?: {
        [minWidth: number]: number;
    };
    onLayout?: (items: MasonryItem[]) => void;
    onDestroy?: () => void;
    [key: string]: any;
}

export interface LightboxOptions {
    startIndex?: number;
    preview?: boolean;
    thumbPreview?: boolean;
    onOpen?: () => void;
    onClose?: () => void;
    onChange?: (index: number) => void;
}

export declare class AdminUIUXMasonry {
    constructor(container: HTMLElement | string, options?: MasonryOptions);

    container: HTMLElement;
    options: MasonryOptions;
    columns: number;
    gap: number;
    items: HTMLElement[];

    init(): void;
    layout(): void;
    setColumns(cols: number): void;
    addItem(element: HTMLElement): void;
    refresh(): void;
    destroy(): void;

    static openLightbox(items: Array<{ src: string; title?: string; caption?: string; thumb?: string }>, startIndex?: number, options?: LightboxOptions): void;
    static closeLightbox(): void;
    static defaults: MasonryOptions;
}

export declare function initMasonry(target?: HTMLElement | string, options?: MasonryOptions): AdminUIUXMasonry[];

export default AdminUIUXMasonry;

