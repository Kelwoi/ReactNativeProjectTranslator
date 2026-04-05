import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { useLanguagePack } from "../LanguagePackContext";
import { Link } from "expo-router";

export default function LanguagePacks() {
  const { allLanguages, installed, install, uninstall, isInstalled } = useLanguagePack();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Мовні пакети</Text>

      <Text style={styles.subTitle}>Встановлені:</Text>
      <Text style={styles.installedText}>{installed.join(", ") || "Немає"}</Text>

      <Text style={styles.subTitle}>Доступні пакети:</Text>
      {allLanguages.map((lang) => {
        const active = isInstalled(lang.code);
        return (
          <View key={lang.code} style={[styles.langRow, active ? styles.langRowActive : null]}>
            <Text style={styles.langLabel}>{lang.label}</Text>
            <TouchableOpacity
              style={[styles.langAction, active ? styles.uninstall : styles.install]}
              onPress={() => (active ? uninstall(lang.code) : install(lang.code))}
            >
              <Text style={styles.langActionText}>{active ? "Видалити" : "Встановити"}</Text>
            </TouchableOpacity>
          </View>
        );
      })}

      <Link href="/" style={styles.backLink}>Назад до перекладу</Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f2f5fb",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 16,
  },
  subTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 10,
    marginBottom: 5,
  },
  installedText: {
    marginBottom: 8,
    color: "#0f3f86",
  },
  langRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#d1d6e0",
    backgroundColor: "#fff",
    marginBottom: 8,
  },
  langRowActive: {
    borderColor: "#81b0ff",
    backgroundColor: "#ebf3ff",
  },
  langLabel: {
    fontSize: 16,
    color: "#131a3b",
  },
  langAction: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  install: {
    backgroundColor: "#1f8f33",
  },
  uninstall: {
    backgroundColor: "#bd1f1f",
  },
  langActionText: {
    color: "#fff",
    fontWeight: "700",
  },
  backLink: {
    marginTop: 16,
    textAlign: "center",
    color: "#ffffff",
    backgroundColor: "#007BFF",
    borderRadius: 8,
    paddingVertical: 10,
    fontWeight: "700",
  },
});