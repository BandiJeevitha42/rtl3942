import { useEffect } from "react";
import "./App.css";

function App() {
  useEffect(() => {
    // Define callback BEFORE the script loads
    window.googleTranslateElementInit = () => {
      if (window.google && window.google.translate) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: "en", // source language
            includedLanguages: "en,ar,iw", 
            // "iw" is the older code Google Translate still uses for Hebrew
            layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
            autoDisplay: false,
          },
          "google_translate_element"
        );
      }
    };

    // Load Google Translate script dynamically
    const script = document.createElement("script");
    script.src =
      "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    script.async = true;
    document.body.appendChild(script);

    // Cleanup when component unmounts
    return () => {
      document.body.removeChild(script);
      delete window.googleTranslateElementInit;
    };
  }, []);

  return (
    <div className="App">
      <h1>Hello World 🌍</h1>
      <p>
        This app supports <strong>English</strong>, <strong>Arabic</strong>, and{" "}
        <strong>Hebrew</strong>. Choose your language below:
      </p>

      {/* Google Translate widget renders here */}
      <div id="google_translate_element"></div>
    </div>
  );
}

export default App;
