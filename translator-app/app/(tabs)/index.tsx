import { useState } from "react";
import { View, Text, TextInput, StyleSheet, ScrollView } from "react-native";
import { Link } from "expo-router";
import LanguagePicker from "../../components/LanguagePicker";
import { useTranslate } from "../../hooks/useTranslate";
import { useLanguagePack } from "../LanguagePackContext";

export default function Index() {
  const [text, setText] = useState("");
  const [sourceLang, setSourceLang] = useState("uk");
  const [targetLang, setTargetLang] = useState("en");
  const [notice, setNotice] = useState("");
  const [translated, setTranslated] = useState("");
  const [history, setHistory] = useState<{
    id: number;
    from: string;
    to: string;
    input: string;
    output: string;
    at: string;
  }[]>([]);

  const { installed, allLanguages } = useLanguagePack();

  const { loading, translate } = useTranslate();

  const availableLanguages = allLanguages.filter((lang) => installed.includes(lang.code));

  const onTranslate = async () => {
    if (!text.trim()) {
      setNotice("Введіть текст для перекладу");
      return;
    }

    if (!installed.includes(sourceLang) || !installed.includes(targetLang)) {
      setNotice("Встановіть мову(и) на сторінці мовних пакетів");
      return;
    }

    if (sourceLang === targetLang) {
      setNotice("Виберіть різні мови для перекладу");
      return;
    }

    setNotice("");
    const result = await translate(text, sourceLang, targetLang);

    const out = result || "";
    setTranslated(out);

    if (out) {
      setHistory((prev) => [{
        id: Date.now(),
        from: sourceLang,
        to: targetLang,
        input: text,
        output: out,
        at: new Date().toLocaleTimeString(),
      }, ...prev].slice(0, 10));
    }
  };

  // language pack loading тепер керується через LanguagePackContext (installed list)
  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>📚 Перекладач</Text>

      <LanguagePicker
        sourceLang={sourceLang}
        targetLang={targetLang}
        onSourceChange={setSourceLang}
        onTargetChange={setTargetLang}
        availableLanguages={availableLanguages}
      />

      <View style={styles.swapWrap}>
        <Text style={styles.swapText} onPress={() => {
          const previousSource = sourceLang;
          setSourceLang(targetLang);
          setTargetLang(previousSource);
          setNotice("");
        }}>
          🔄 свапнути мови
        </Text>
      </View>

      <Text style={styles.installed}>Встановлені мови: {installed.join(', ')}</Text>

      <TextInput
        style={styles.input}
        placeholder="Введіть текст..."
        multiline
        value={text}
        onChangeText={setText}
      />

      <View style={styles.buttonWrap}>
        <Text
          style={styles.actionButton}
          onPress={onTranslate}
        >
          {loading ? "Переклад..." : "Почати переклад"}
        </Text>
      </View>

      <Text style={styles.resultTitle}>Результат:</Text>
      <View style={[styles.resultBox, notice ? styles.noticeBox : null]}>
        <Text style={[styles.result, notice ? styles.noticeText : null]}>{notice || translated || "—"}</Text>
      </View>

      <Text style={styles.historyTitle}>Історія перекладів</Text>
      {history.length === 0 ? (
        <Text style={styles.historyEmpty}>Поки що немає перекладів</Text>
      ) : (
        history.map((item) => (
          <View key={item.id} style={styles.historyItem}>
            <Text style={styles.historyItemHeader}>Переклад {item.id} • {item.from} → {item.to}</Text>
            <Text style={styles.historyMeta}>{item.at}</Text>
            <Text style={styles.historyText}>📥 Оригінал: {item.input}</Text>
            <Text style={styles.historyText}>📤 Переклад: {item.output}</Text>
            <Text style={styles.historyAction} onPress={() => setText(item.input)}>
              ↩️ Відновити текст для редагування
            </Text>
          </View>
        ))
      )}

      <View style={styles.nextPageWrap}>
        <Link href="/langpacks" style={styles.nextPageLink}>
          Керувати мовними пакетами
        </Link>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f2f5fb",
    padding: 20,
    paddingTop: 40,
    minHeight: '100%',
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#0e1a33",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
    minHeight: 120,
    marginBottom: 20,
    fontSize: 16,
  },
  buttonWrap: {
    marginTop: 10,
    marginBottom: 20,
    borderRadius: 10,
    overflow: "hidden",
  },
  actionButton: {
    backgroundColor: "#007BFF",
    color: "#fff",
    textAlign: "center",
    paddingVertical: 14,
    borderRadius: 10,
    fontSize: 16,
    fontWeight: "700",
  },
  swapWrap: {
    marginBottom: 12,
    borderRadius: 8,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 10,
  },
  swapText: {
    textAlign: "center",
    color: "#007BFF",
    fontWeight: "700",
  },
  resultTitle: {
    marginTop: 20,
    fontSize: 20,
    fontWeight: "bold",
  },
  resultBox: {
    marginTop: 8,
    backgroundColor: "#fff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    minHeight: 80,
    justifyContent: "center",
  },
  noticeBox: {
    backgroundColor: "#fff3cd",
    borderColor: "#ffeeba",
  },
  historyTitle: {
    marginTop: 20,
    fontSize: 20,
    fontWeight: "bold",
  },
  historyEmpty: {
    marginTop: 8,
    color: "#666",
  },
  historyItem: {
    marginTop: 12,
    padding: 14,
    backgroundColor: "#eef3ff",
    borderRadius: 12,
    borderColor: "#c7d7f5",
    borderWidth: 1,
  },
  historyItemHeader: {
    fontSize: 13,
    color: "#1f3f92",
    fontWeight: "700",
    marginBottom: 6,
  },
  historyMeta: {
    fontSize: 12,
    color: "#4c5a75",
    marginBottom: 6,
  },
  historyText: {
    fontSize: 14,
    color: "#333",
    marginBottom: 4,
  },
  historyAction: {
    color: "#007BFF",
    marginTop: 6,
    fontWeight: "700",
  },
  noticeText: {
    color: "#856404",
  },
  nextPageWrap: {
    marginBottom: 12,
    marginTop: 8,
  },
  nextPageLink: {
    textAlign: "center",
    color: "#fff",
    backgroundColor: "#204bcf",
    paddingVertical: 10,
    borderRadius: 8,
    fontWeight: "700",
  },
  installed: {
    marginTop: 6,
    marginBottom: 8,
    color: "#1f3f92",
    fontWeight: "600",
  },
  result: {
    marginTop: 0,
    fontSize: 18,
    color: "#333",
  },
});
