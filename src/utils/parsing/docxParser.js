import mammoth from 'mammoth';

export const extractDocxText = async (file) => {
  const arrayBuffer = await file.arrayBuffer();
  
  try {
    const result = await mammoth.extractRawText({ arrayBuffer });
    return { text: result.value, pageCount: 1 }; // mammoth doesn't provide accurate page count
  } catch (error) {
    console.error('Docx extraction error:', error);
    throw new Error('Failed to parse DOCX file.');
  }
};
