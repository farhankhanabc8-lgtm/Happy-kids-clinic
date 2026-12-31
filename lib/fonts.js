import { Baloo_2, Figtree, Noto_Nastaliq_Urdu } from 'next/font/google';

const display = Baloo_2({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--font-display' });
const body = Figtree({ subsets: ['latin'], variable: '--font-body' });
const urdu = Noto_Nastaliq_Urdu({ subsets: ['arabic'], weight: ['400', '700'], variable: '--font-urdu' });

export const fonts = `${display.variable} ${body.variable} ${urdu.variable}`;