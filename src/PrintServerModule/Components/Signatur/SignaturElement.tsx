import { View, Text, Image } from "@react-pdf/renderer";
import { styles } from "../../Endpoint/styles";
import { SignaturModel } from "./SignaturModel";

export interface SignaturElementProps {
  model: SignaturModel;
}

export const SignaturElement: React.FC<SignaturElementProps> = (props) => (
  <View style={styles.section}>
    <Text style={styles.label}>Unterschrift:</Text>
    <Text style={{ marginTop: "3cm" }}>__________________________</Text>
    <Text style={styles.text}>{props.model.name}</Text>
    <Text style={styles.text}>{props.model.dienstgrad}</Text>
  </View>
);
