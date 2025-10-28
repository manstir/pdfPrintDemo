import { StyleSheet } from "@react-pdf/renderer";

// Styles for the PDF
export const styles = StyleSheet.create({
  page: {
    flexDirection: "column",
    backgroundColor: "#ffffff",
    padding: 30,
  },
  section: {
    margin: 10,
    padding: 10,
    flexGrow: 1,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: "center",
    color: "#333333",
  },
  text: {
    fontSize: 14,
    marginBottom: 10,
    color: "#666666",
  },
  label: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#333333",
    marginBottom: 5,
  },
});
