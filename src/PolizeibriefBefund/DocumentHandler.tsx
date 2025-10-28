import { A4Document } from "../PrintServerModule/Components/A4Document/A4Document";
import { BriefkopfElement } from "../PrintServerModule/Components/Briefkopf/BriefkopfElement";
import { BefundElement } from "./Befund";
import { DocumentBody } from "./DocumentBody";
import { SignaturElement } from "../PrintServerModule/Components/Signatur/SignaturElement";
import { IHandler } from "../PrintServerModule/IHandler";

export const DocumentHandler: IHandler<DocumentBody> = {
  render: (body: DocumentBody) => (
    <A4Document>
      <BriefkopfElement model={body.briefkopf} />
      <BefundElement model={body} />
      <SignaturElement model={body.signatur} />
    </A4Document>
  ),
  documentType: "POLIZEIBRIEF_BEFUND",
};
