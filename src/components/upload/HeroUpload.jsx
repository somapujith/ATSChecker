import React from 'react';
import { UploadCloud, FileText, CheckCircle, Shield } from 'lucide-react';
import { useDropzone } from 'react-dropzone';
import { useResumeStore } from '../../store/resumeStore';
import { useUIStore } from '../../store/uiStore';
import parseFile from '../../utils/parsing/resumeParser';

export default function HeroUpload() {
  const setResume = useResumeStore(state => state.setResume);
  const { setLoading, setError, error } = useUIStore();

  const onDrop = async (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;

    try {
      setLoading(true, 'Parsing resume...');
      setError(null);
      
      const { text, metadata } = await parseFile(file);
      
      setResume({
        file,
        fileName: file.name,
        rawText: text,
        metadata
      });
    } catch (err) {
      console.error(err);
      setError('Failed to parse file. Please try another resume format.');
    } finally {
      setLoading(false);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'text/plain': ['.txt']
    },
    maxSize: 5242880, // 5MB
  });

  return (
    <div className="w-full max-w-2xl mx-auto mt-8 relative z-10">
      <div 
        {...getRootProps()} 
        className={`bg-white rounded-2xl border-2 border-dashed transition-all duration-200 shadow-lg p-10 text-center cursor-pointer
          ${isDragActive ? 'border-blue-500 bg-blue-50 scale-[1.02]' : 'border-slate-300 hover:border-blue-400 hover:shadow-xl'}`}
      >
        <input {...getInputProps()} />
        <div className="flex justify-center mb-6">
          <div className={`p-4 rounded-full ${isDragActive ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-500'}`}>
            <UploadCloud size={48} />
          </div>
        </div>
        
        <h3 className="text-2xl font-bold text-slate-800 mb-2">
          {isDragActive ? 'Drop your resume here' : 'Upload your resume'}
        </h3>
        <p className="text-slate-500 mb-6">
          Drag & drop your PDF, DOCX, or TXT file here, or click to browse
        </p>
        
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-xl shadow-md transition-colors w-full sm:w-auto">
          Select Resume File
        </button>
        
        {error && (
          <div className="mt-4 p-3 bg-red-50 text-red-700 text-sm rounded-lg border border-red-200">
            {error}
          </div>
        )}
        
        <p className="text-xs text-slate-400 mt-6">Maximum file size: 5MB</p>
      </div>

      <div className="flex flex-wrap justify-center gap-6 mt-8 text-sm font-medium text-slate-600">
        <div className="flex items-center gap-2"><Shield size={18} className="text-green-500" /> 100% Private</div>
        <div className="flex items-center gap-2"><CheckCircle size={18} className="text-blue-500" /> No Signup</div>
        <div className="flex items-center gap-2"><FileText size={18} className="text-amber-500" /> Free Forever</div>
      </div>
    </div>
  );
}
