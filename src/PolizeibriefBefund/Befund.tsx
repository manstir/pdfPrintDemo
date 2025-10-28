import { View, Text, Image } from "@react-pdf/renderer";
import { DocumentBody } from "./DocumentBody";
import { styles } from "../PrintServerModule/Endpoint/styles";

export interface BefundElementProps {
  model: DocumentBody;
}

export const BefundElement: React.FC<BefundElementProps> = (props) => (
  <View style={styles.section}>
    <Text style={styles.label}>Befund:</Text>
    <Text style={styles.text}>{props.model.befund}</Text>
    <Text style={styles.label}>Grund:</Text>
    <Text style={styles.text}>{props.model.grund}</Text>
  </View>
);
