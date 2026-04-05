import { useState } from "react";
import axios from "axios";

export function useTranslate() {
  const [loading, setLoading] = useState(false);

  const translate = async (text: string, sourceLang: string, targetLang: string) => {
    if (!text.trim()) {
      return "";
    }

    try {
      setLoading(true);
      const response = await axios.get(
        "https://api.mymemory.translated.net/get",
        {
          params: {
            q: text,
            langpair: `${sourceLang}|${targetLang}`,
          },
        }
      );

      const result = response.data.responseData.translatedText;
      return result;
    } catch (error) {
      console.error(error);
      return "Помилка перекладу";
    } finally {
      setLoading(false);
    }
  };

  return { loading, translate };
}
