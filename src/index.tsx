import { DocumentHandler as PolizeibriefDocumentHandler } from "./PolizeibriefBefund/DocumentHandler";
import { ConfigureServer } from "./PrintServerModule/Endpoint/server";
import { IHandler } from "./PrintServerModule/IHandler";

const handlers: IHandler<any>[] = [PolizeibriefDocumentHandler];

const app = ConfigureServer(handlers);

export default app;
