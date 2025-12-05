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
    fontSize?: number;
    fontColor?: string;
}
export enum ButtonPosition {
    TopLeft = 'top-left',
    TopCenter = 'top-center',
    TopRight = 'top-right',
    CenterLeft = 'center-left',
    Center = 'center',
    CenterRight = 'center-right',
    BottomLeft = 'bottom-left',
    BottomCenter = 'bottom-center',
    BottomRight = 'bottom-right',
}
export interface ContentButton {
    text?: string;
    font?: string;
    fontSize?: number;
    fontColor?: string;
    backgroundColor?: string;
    referralLink?: string;
    position?: ButtonPosition;
    link?: string;
}

export interface ContentBanner {
    imageUrl?: string;
    previewUrl?: string;
    referralLink?: number;
    link?: string;
}