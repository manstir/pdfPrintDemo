import { BriefkopfModel } from "../PrintServerModule/Components/Briefkopf/BriefkopfModel";
import { SignaturModel } from "../PrintServerModule/Components/Signatur/SignaturModel";

export interface DocumentBody {
  briefkopf: BriefkopfModel;
  befund: string;
  grund: string;
  signatur: SignaturModel;
}
