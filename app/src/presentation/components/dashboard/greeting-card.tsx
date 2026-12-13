import { StyleSheet } from "react-native";
import { Text } from "myapps-ui/native";

import { ThemedView } from "@/components/themed-view";
import { Spacing } from "@/presentation/theme/theme";
import { useMyAppsUiTheme } from "@/presentation/theme/myapps-ui-theme";

export function GreetingCard() {
  const theme = useMyAppsUiTheme();

  return (
    <ThemedView type="backgroundElement" style={styles.container}>
      <Text theme={theme} variant="title">
        Good morning, André.
      </Text>
      <Text theme={theme}>Here&apos;s your day.</Text>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    gap: Spacing.two,
    padding: Spacing.four,
    borderRadius: Spacing.four,
  },
});
