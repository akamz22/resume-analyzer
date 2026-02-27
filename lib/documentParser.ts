import mammoth from 'mammoth';
import pdf from 'pdf-parse';

export async function parseDocument(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  if (file.type === 'application/pdf') {
    return parsePDF(buffer);
  } else if (
    file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    file.type === 'application/msword'
  ) {
    return parseWord(buffer);
  } else {
    throw new Error('Unsupported file type. Please upload PDF or Word documents.');
  }
}

async function parsePDF(buffer: Buffer): Promise<string> {
  try {
    const data = await pdf(buffer);
    return data.text;
  } catch (error) {
    throw new Error('Failed to parse PDF file');
  }
}

async function parseWord(buffer: Buffer): Promise<string> {
  try {
    const result = await mammoth.extractRawText({ buffer });
    return result.value;
  } catch (error) {
    throw new Error('Failed to parse Word document');
  }
}

export function validateResumeText(text: string): boolean {
  // Basic validation - check if text has reasonable content
  const minLength = 100;
  const hasText = text.trim().length > minLength;
  
  return hasText;
}
