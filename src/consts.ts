/** Where every primary CTA (Let’s Build Your Site, nav Book a Call) sends people. */
export const CTA_URL = 'https://go.edtrek.digital/work-with-me';

/** Link props for those CTAs: spread onto <Button {...CTA_LINK}>. Opens in a new tab. */
export const CTA_LINK = { href: CTA_URL, target: '_blank', rel: 'noopener' } as const;
