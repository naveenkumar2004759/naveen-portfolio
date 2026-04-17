import "@/styles/globals.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

export default function App({ Component, pageProps }) {
  useEffect(() => {
    AOS.init({
      duration: 1000,      // animation speed
      easing: "ease-in-out", // 🔥 your requirement
      once: true,          // run only once
    });
  }, []);

  return <Component {...pageProps} />;
  
}