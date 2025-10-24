# PDF Generator API

A Node.js backend API that receives XML input and generates PDF files using react-pdf.

## Features

- Accepts XML POST requests with hello-world structure
- Generates PDF documents using react-pdf
- Returns PDF as downloadable stream
- CORS enabled for cross-origin requests
- Error handling for invalid XML and server errors

## Installation

1. Install dependencies:

```bash
npm install
```

2. Start the server:

```bash
npm start
```

For development with auto-reload:

```bash
npm run dev
```

## API Endpoints

### Health Check

- **GET** `/health`
- Returns server status

### Generate PDF

- **POST** `/generate-pdf`
- **Content-Type**: `application/xml`
- **Body**: XML with hello-world structure

#### Example XML Input:

```xml
<hello>
  <message>Hello World</message>
  <name>John Doe</name>
</hello>
```

#### Response:

- Returns PDF file as download stream
- Filename: `hello-world.pdf`

## Usage Examples

### Using curl:

```bash
curl -X POST http://localhost:3000/generate-pdf \
  -H "Content-Type: application/xml" \
  -d '<hello><message>Hello World</message><name>John Doe</name></hello>' \
  --output hello-world.pdf
```

### Using JavaScript fetch:

```javascript
const xmlData =
  "<hello><message>Hello World</message><name>John Doe</name></hello>";

fetch("http://localhost:3000/generate-pdf", {
  method: "POST",
  headers: {
    "Content-Type": "application/xml",
  },
  body: xmlData,
})
  .then((response) => response.blob())
  .then((blob) => {
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "hello-world.pdf";
    a.click();
  });
```

## Configuration

The server runs on port 3000 by default. You can change this by setting the `PORT` environment variable:

```bash
PORT=8080 npm start
```

## Dependencies

- **express**: Web framework
- **cors**: Cross-origin resource sharing
- **xml2js**: XML parser
- **@react-pdf/renderer**: PDF generation
- **react**: Required for react-pdf

## Error Handling

The API handles various error scenarios:

- Missing XML data (400)
- Invalid XML structure (400)
- XML parsing errors (400)
- Server errors (500)

All errors return JSON responses with error details.
