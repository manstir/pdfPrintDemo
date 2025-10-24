const express = require("express");
const cors = require("cors");
const xml2js = require("xml2js");
const React = require("react");
const ReactPDF = require("@react-pdf/renderer");
const { Document, Page, Text, View, StyleSheet } = ReactPDF;

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.text({ type: "application/xml" }));
app.use(express.json());

// Styles for the PDF
const styles = StyleSheet.create({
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

// PDF Document Component using JSX
const MyDocument = ({ message, name }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.section}>
        <Text style={styles.title}>Hello World PDF</Text>
        <Text style={styles.label}>Message:</Text>
        <Text style={styles.text}>{message || "No message provided"}</Text>
        <Text style={styles.label}>Name:</Text>
        <Text style={styles.text}>{name || "No name provided"}</Text>
      </View>
    </Page>
  </Document>
);

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "OK", message: "PDF Generator API is running" });
});

// Main endpoint to generate PDF from XML
app.post("/generate-pdf", async (req, res) => {
  try {
    // Check if request body exists
    if (!req.body) {
      return res.status(400).json({ error: "No XML data provided" });
    }

    // Parse XML
    const parser = new xml2js.Parser();
    const xmlData = await parser.parseStringPromise(req.body);

    // Extract message and name from XML
    const hello = xmlData.hello;
    if (!hello) {
      return res.status(400).json({
        error: 'Invalid XML structure. Expected root element "hello"',
      });
    }

    const message = hello.message ? hello.message[0] : "";
    const name = hello.name ? hello.name[0] : "";

    // Generate PDF
    const pdfBuffer = await ReactPDF.renderToBuffer(
      <MyDocument message={message} name={name} />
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
    res.setHeader("Content-Length", pdfBuffer.length);

    // Send PDF as download stream
    res.send(pdfBuffer);
  } catch (error) {
    console.error("Error generating PDF:", error);

    if (error.message.includes("XML")) {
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
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ error: "Something went wrong!" });
});

// Start server
app.listen(PORT, () => {
  console.log(`PDF Generator API is running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
  console.log(`PDF endpoint: POST http://localhost:${PORT}/generate-pdf`);
});

module.exports = app;
