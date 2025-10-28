import { Page } from "@react-pdf/renderer";
import { PropsWithChildren } from "react";
import { styles } from "../../Endpoint/styles";

interface A4DocumentProps extends PropsWithChildren {}

export const A4Document: React.FC<A4DocumentProps> = (
  props
): React.ReactElement => (
  <Page size="A4" style={styles.page}>
    {props.children}
  </Page>
);
