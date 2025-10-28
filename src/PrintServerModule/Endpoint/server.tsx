import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import xml2js from "xml2js";
import { Document, renderToBuffer } from "@react-pdf/renderer";
import { IHandler } from "../IHandler";
import { IHeader } from "../IHeader";

const getHandlerBydocumentType = (
  documentType: string,
  handlers: IHandler<any>[]
) => {
  return handlers.find((handler) => handler.documentType === documentType);
};

export const ConfigureServer = (handlers: IHandler<any>[]) => {
  const app = express();
  const PORT = process.env.PORT || 3000;

  // Middleware
  app.use(cors());
  app.use(express.text({ type: "application/xml" }));
  app.use(express.json());

  // Health check endpoint
  app.get("/health", (req: Request, res: Response) => {
    res.json({ status: "OK", message: "PDF Generator API is running" });
  });

  // Main endpoint to generate PDF from XML
  app.post("/generate-pdf", async (req: Request, res: Response) => {
    try {
      // Check if request body exists
      if (!req.body) {
        return res.status(400).json({ error: "No XML data provided" });
      }

      // Parse XML
      const parser = new xml2js.Parser({ explicitArray: false });
      const xmlData = await parser.parseStringPromise(req.body as string);

      // Extract message and name from XML
      const header = xmlData.root.header as IHeader;
      const body = xmlData.root.body;

      console.log(JSON.stringify(xmlData, null, 2));

      console.log("Received document type:", header.documentType);
      console.log("Received message versoin:", header.version);

      if (!header || !body) {
        return res.status(400).json({
          error: 'Invalid XML structure. Expected root element "hello"',
        });
      }

      if (!header.documentType) {
        return res.status(400).json({
          error: "Invalid XML documentType.",
        });
      }

      // Generate PDF
      const pdfBuffer = await renderToBuffer(
        <Document>
          {getHandlerBydocumentType(header.documentType, handlers)?.render(
            body
          )}
        </Document>
      );

      // Validate PDF buffer
      if (!pdfBuffer || !Buffer.isBuffer(pdfBuffer) || pdfBuffer.length === 0) {
        throw new Error("Failed to generate PDF buffer");
      }

      // Set response headers for PDF download
      res.setHeader("Content-Type", "application/pdf");
      res.setHeader(
        "Content-Disposition",
        'attachment; filename="hello-world.pdf"'
      );
      res.setHeader("Content-Length", pdfBuffer.length.toString());

      // Send PDF as download stream
      res.send(pdfBuffer);
    } catch (error: any) {
      console.error("Error generating PDF:", error);

      if (error.message && error.message.includes("XML")) {
        return res
          .status(400)
          .json({ error: "Invalid XML format", details: error.message });
      }

      res
        .status(500)
        .json({ error: "Internal server error", details: error.message });
    }
  });

  // Error handling middleware
  app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error("Unhandled error:", err);
    res.status(500).json({ error: "Something went wrong!" });
  });

  // Start server
  app.listen(PORT, () => {
    console.log(`PDF Generator API is running on port ${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/health`);
    console.log(`PDF endpoint: POST http://localhost:${PORT}/generate-pdf`);
  });

  return app;
};
