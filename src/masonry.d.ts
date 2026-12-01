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
    masonry?: boolean;
    preview?: boolean;
    thumbPreview?: boolean;
    loop?: boolean;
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
    loop?: boolean;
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
    getGalleryItems(): Array<{ el: HTMLElement; src: string; thumb: string; title: string; category: string; description: string }>;
    openGallery(index?: number): void;
    refresh(): void;
    destroy(): void;

    static openLightbox(items: Array<{ src: string; title?: string; caption?: string; thumb?: string }>, startIndex?: number, options?: LightboxOptions): void;
    static openGallery(target: HTMLElement | string, index?: number): void;
    static closeLightbox(): void;
    static defaults: MasonryOptions;
}

export declare function initMasonry(target?: HTMLElement | string, options?: MasonryOptions): AdminUIUXMasonry[];
export declare function initGallery(root?: Document | HTMLElement | string): AdminUIUXMasonry[];

export default AdminUIUXMasonry;

