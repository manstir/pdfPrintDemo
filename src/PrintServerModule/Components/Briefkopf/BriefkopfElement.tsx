import { View, Text, Image } from "@react-pdf/renderer";
import { styles } from "../../Endpoint/styles";
import { BriefkopfModel } from "./BriefkopfModel";

export interface BriefkopfElementProps {
  model?: BriefkopfModel;
}

export const BriefkopfElement: React.FC<BriefkopfElementProps> = (props) => {
  return (
    <View
      style={{
        ...styles.section,
        flexDirection: "row",
        alignItems: "center",
        columnGap: 8,
      }}
    >
      {/* returns Not valid image extension */}
      <Image
        source={{
          uri: "https://upload.wikimedia.org/wikipedia/commons/4/4e/CHE_Z%C3%BCrich_Logo.svg",
        }}
      />
      <View style={{ flexDirection: "column", flexGrow: 1, gap: 4 }}>
        <Text style={styles.title}>Stadt Zürich</Text>

        <View
          style={{ flexDirection: "row", alignItems: "center", columnGap: 4 }}
        >
          <Text style={styles.label}>Abteilung:</Text>
          <Text style={styles.text}>{props.model?.abteilung || "N/A"}</Text>
        </View>

        <View
          style={{ flexDirection: "row", alignItems: "center", columnGap: 4 }}
        >
          <Text style={styles.label}>Dienststelle:</Text>
          <Text style={styles.text}>{props.model?.dienststelle || "N/A"}</Text>
        </View>
      </View>
    </View>
  );
};
