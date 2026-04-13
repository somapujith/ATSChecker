import { extractPdfText } from './pdfParser';
import { extractDocxText } from './docxParser';
import { extractTxtText } from './txtParser';

export default async function parseFile(file) {
  const fileType = file.name.split('.').pop().toLowerCase();
  let text = '';
  let metadata = {
    fileType: file.type || fileType,
    fileSize: file.size,
    pageCount: 1
  };

  switch (fileType) {
    case 'pdf':
      const pdfResult = await extractPdfText(file);
      text = pdfResult.text;
      metadata.pageCount = pdfResult.pageCount;
      break;
    case 'docx':
      const docxResult = await extractDocxText(file);
      text = docxResult.text;
      break;
    case 'txt':
      const txtResult = await extractTxtText(file);
      text = txtResult.text;
      break;
    default:
      throw new Error(`Unsupported file format: ${fileType}`);
  }

  if (!text || text.trim() === '') {
    throw new Error('No text could be extracted from the file.');
  }

  return { text, metadata };
}
