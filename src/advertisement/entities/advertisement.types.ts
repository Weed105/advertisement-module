export interface AdvertisementContent {
    header?: ContentSection;
    body?: ContentSection;
    footer?: ContentSection;
    button?: ContentButton;
    banner?: ContentBanner;
}

export interface ContentSection {
    text?: string;
    font?: string;
    font_size?: number;
    font_color?: string;
}

export interface ContentButton {
    text?: string;
    font?: string;
    font_size?: number;
    font_color?: string;
    background_color?: string;
    referral_link?: string;
    position?:
    | 'top-left'
    | 'top-center'
    | 'top-right'
    | 'center-left'
    | 'center'
    | 'center-right'
    | 'bottom-left'
    | 'bottom-center'
    | 'bottom-right';
    link?: string;
}

export interface ContentBanner {
    image_url?: string;
    preview_url?: string;
    referral_link?: number;
    link?: string;
}