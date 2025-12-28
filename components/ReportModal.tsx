
import React, { useState } from 'react';

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  questionId: number;
  questionSource: string;
}

const REPORT_REASONS = [
  "Question out of HKDSE syllabus",
  "Missing information in question/answer",
  "Diagrams could not be loaded",
  "Wrong answer option",
  "Wrong explanation",
  "Typo or formatting error",
  "Other"
];

const ReportModal: React.FC<ReportModalProps> = ({ isOpen, onClose, questionId, questionSource }) => {
  const [selectedReason, setSelectedReason] = useState<string | null>(null);
  const [details, setDetails] = useState("");
  const [isSent, setIsSent] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = () => {
    // In a real app, this would send an API request
    console.log(`Report submitted for Q${questionId} (${questionSource}): ${selectedReason} - ${details}`);
    setIsSent(true);
    setTimeout(() => {
        setIsSent(false);
        setSelectedReason(null);
        setDetails("");
        onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl transform transition-all scale-100">
        <div className="bg-red-50 p-4 border-b border-red-100 flex justify-between items-center">
            <h3 className="text-red-800 font-black text-lg flex items-center gap-2">
                <span>🐞</span> Report Issue
            </h3>
            <button onClick={onClose} className="text-red-400 hover:text-red-600 transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
        </div>

        <div className="p-6">
            {isSent ? (
                <div className="text-center py-8">
                    <div className="text-5xl mb-4">✅</div>
                    <h4 className="text-xl font-bold text-stone-800 mb-2">Report Sent!</h4>
                    <p className="text-stone-500">Thanks for helping us improve.</p>
                </div>
            ) : (
                <>
                    <p className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-4">
                        Question ID: {questionId} • Source: {questionSource}
                    </p>
                    
                    <div className="space-y-2 mb-4">
                        {REPORT_REASONS.map((reason) => (
                            <button
                                key={reason}
                                onClick={() => setSelectedReason(reason)}
                                className={`w-full text-left px-4 py-3 rounded-xl border-2 text-sm font-bold transition-all ${
                                    selectedReason === reason 
                                    ? 'border-red-500 bg-red-50 text-red-700' 
                                    : 'border-stone-100 text-stone-600 hover:bg-stone-50'
                                }`}
                            >
                                {reason}
                            </button>
                        ))}
                    </div>

                    <textarea
                        className="w-full border-2 border-stone-200 rounded-xl p-3 text-sm font-medium focus:border-red-400 outline-none resize-none bg-stone-50"
                        rows={3}
                        placeholder="Any additional details... (optional)"
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                    />

                    <div className="mt-6 flex gap-3">
                        <button 
                            onClick={onClose}
                            className="flex-1 py-3 bg-stone-100 text-stone-500 font-bold rounded-xl hover:bg-stone-200 transition-colors"
                        >
                            Cancel
                        </button>
                        <button 
                            onClick={handleSubmit}
                            disabled={!selectedReason}
                            className="flex-1 py-3 bg-red-500 text-white font-bold rounded-xl hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-red-200"
                        >
                            Send Report
                        </button>
                    </div>
                </>
            )}
        </div>
      </div>
    </div>
  );
};

export default ReportModal;
