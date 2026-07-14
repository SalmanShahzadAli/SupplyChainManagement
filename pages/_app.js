import "@/styles/globals.css";
// INTERNAL IMPORT
import {TrackingProvider} from '../Context/Tracking';
import NavBar from '../Components/NavBar';
import Footer from '../Components/Footer';
// import Services from "../Components/Services";
export default function App({ Component, pageProps }) {
  return(
    <>
     <TrackingProvider>
      <NavBar />
      <Component {...pageProps} />
      <Footer />
     </TrackingProvider>
    </>
  );
}
