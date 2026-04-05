import { View, Text, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker";

type Language = { code: string; label: string };

type LanguagePickerProps = {
  sourceLang: string;
  targetLang: string;
  onSourceChange: (value: string) => void;
  onTargetChange: (value: string) => void;
  availableLanguages: Language[];
};

export default function LanguagePicker({ sourceLang, targetLang, onSourceChange, onTargetChange, availableLanguages }: LanguagePickerProps) {
  return (
    <View style={styles.root}>
      <View style={styles.pickerBlock}>
        <Text style={styles.label}>Мова оригіналу</Text>
        <View style={styles.pickerContainer}>
          <Picker selectedValue={sourceLang} onValueChange={onSourceChange} mode="dropdown">
            {availableLanguages.map((item) => (
              <Picker.Item key={`src-${item.code}`} label={item.label} value={item.code} />
            ))}
          </Picker>
        </View>
      </View>

      <View style={styles.pickerBlock}>
        <Text style={styles.label}>Мова перекладу</Text>
        <View style={styles.pickerContainer}>
          <Picker selectedValue={targetLang} onValueChange={onTargetChange} mode="dropdown">
            {availableLanguages.map((item) => (
              <Picker.Item key={`tgt-${item.code}`} label={item.label} value={item.code} />
            ))}
          </Picker>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { marginBottom: 16, backgroundColor: "#fff", borderRadius: 12, padding: 12, elevation: 2, shadowColor: "#000", shadowOpacity: 0.08, shadowRadius: 10, shadowOffset: { width: 0, height: 2 } },
  pickerBlock: { marginBottom: 10 },
  label: { fontSize: 14, color: "#333", fontWeight: "600", marginBottom: 6 },
  pickerContainer: { borderWidth: 1, borderColor: "#ddd", borderRadius: 8, overflow: "hidden", backgroundColor: "#fafafa" },
});
