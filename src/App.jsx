import { useState } from "react";

export default function TranslatorApp() {
  const [text, setText] = useState("");
  const [translated, setTranslated] = useState("");
  const [language, setLanguage] = useState("hi");
  const [loading, setLoading] = useState(false);

  const translateText = async () => {
    if (!text) return;

    setLoading(true);

    try {
      const response = await fetch("https://translator-app-bgz1.onrender.com/translate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ text, language })
      });

      const result = await response.json();

      if (!response.ok) {
        alert(result.error || "Server error");
        setLoading(false);
        return;
      }

      setTranslated(result?.[0] || "No translation found");
    } catch (error) {
      alert("Server connection failed");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-4">

      <div className="bg-white/20 backdrop-blur-xl border border-white/30 shadow-2xl rounded-3xl p-8 w-full max-w-xl">

        <h1 className="text-3xl font-bold text-white text-center mb-6">
          🌐 Text Translator
        </h1>

        <textarea
          className="w-full p-4 rounded-xl mb-4 bg-white/80 outline-none focus:ring-2 focus:ring-purple-400 shadow"
          rows="4"
          placeholder="Type something in English..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <select
          className="w-full p-3 rounded-xl mb-4 bg-white/80 outline-none shadow"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="hi">🇮🇳 Hindi</option>
          <option value="es">🇪🇸 Spanish</option>
          <option value="fr">🇫🇷 French</option>
          <option value="de">🇩🇪 German</option>
          <option value="ja">🇯🇵 Japanese</option>
        </select>

        <button
          onClick={translateText}
          className="w-full bg-black text-white p-3 rounded-xl hover:bg-gray-800 transition duration-300 shadow-lg"
        >
          {loading ? "Translating..." : "Translate 🚀"}
        </button>

        {translated && (
          <div className="mt-6 p-4 bg-white/90 rounded-xl shadow">
            <h2 className="font-semibold mb-2 text-gray-700">
              Translated Text:
            </h2>
            <p className="text-lg font-medium text-gray-900">
              {translated}
            </p>
          </div>
        )}

      </div>
    </div>
  );
}