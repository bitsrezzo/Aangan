import '@fontsource/manrope/latin-500.css'
import '@fontsource/manrope/latin-700.css'
import '@fontsource/dm-serif-display/latin-400.css'
import 'swiper/css'
import 'swiper/css/effect-fade'
import 'lenis/dist/lenis.css'
import './globals.css'
export const metadata={title:'Aangan Foundation | Stories from rural India',description:'An interactive demonstration of a fictional community foundation.'}
export default function Layout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body>{children}</body></html>
}
