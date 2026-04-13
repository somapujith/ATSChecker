export const extractTxtText = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (event) => {
      resolve({ text: event.target.result, pageCount: 1 });
    };
    
    reader.onerror = (error) => {
      reject(new Error('Failed to read text file.'));
    };
    
    reader.readAsText(file);
  });
};
