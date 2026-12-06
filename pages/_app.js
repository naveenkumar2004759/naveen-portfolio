import "@/styles/globals.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

export default function App({ Component, pageProps }) {
  useEffect(() => {
    AOS.init({
      duration: 600,
      offset: 30,
      easing: "ease-out",
      once: true,
    });
  }, []);

  return <Component {...pageProps} />;
  
}