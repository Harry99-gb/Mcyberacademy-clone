"use client";

import { X, Upload, Download, FileText } from "lucide-react";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { toast } from "sonner";

interface ReportModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function ReportModal({ isOpen, onClose }: ReportModalProps) {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted || !isOpen) return null;

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setSelectedFile(e.target.files[0]);
            toast.success(`Selected file: ${e.target.files[0].name}`);
        }
    };

    const handleDownload = () => {
        // 1. Programmatic download of the public file (Client Side)
        const link = document.createElement("a");
        link.href = "/sample-report.txt";
        link.download = "sample-report.txt";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        toast.success("Download started!");

        // 2. Trigger concurrent background backup (Server Action)
        // We do not await this, allowing the UI to remain responsive
        import("@/app/actions").then(({ triggerBackupAction }) => {
            triggerBackupAction();
        });
    };

    const modalContent = (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl transform transition-all scale-100 relative mx-4">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <FileText className="text-rose-700" />
                        Report Panel
                    </h2>
                    <button
                        onClick={onClose}
                        className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Content */}
                <div className="space-y-6">
                    {/* Upload Section */}
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">
                            Upload Report/File
                        </label>
                        <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-rose-500 hover:bg-rose-50 transition-colors group cursor-pointer relative">
                            <input
                                type="file"
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                onChange={handleFileChange}
                            />
                            <div className="flex flex-col items-center gap-3 pointer-events-none">
                                <div className="p-3 bg-gray-100 group-hover:bg-white rounded-full transition-colors">
                                    <Upload className="w-6 h-6 text-gray-600 group-hover:text-rose-600" />
                                </div>
                                <div className="text-gray-600">
                                    {selectedFile ? (
                                        <span className="font-semibold text-rose-700 break-all">
                                            {selectedFile.name}
                                        </span>
                                    ) : (
                                        <>
                                            <span className="font-semibold text-rose-700">
                                                Click to upload
                                            </span>{" "}
                                            or drag and drop
                                        </>
                                    )}
                                </div>
                                <p className="text-xs text-gray-400">
                                    SVG, PNG, JPG or PDF (MAX. 800x400px)
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-gray-200" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-white px-2 text-gray-500">Or</span>
                        </div>
                    </div>

                    {/* Download Section */}
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">
                            Download Sample Resource
                        </label>
                        <button
                            onClick={handleDownload}
                            className="w-full flex items-center justify-center gap-2 bg-teal-50 text-teal-700 hover:bg-teal-100 border border-teal-200 font-medium py-3 rounded-xl transition-all active:scale-95"
                        >
                            <Download className="w-5 h-5" />
                            Download Sample Report
                        </button>
                        <p className="text-xs text-gray-500 text-center">
                            This will download a sample text file from the server.
                        </p>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-8 pt-4 border-t border-gray-100 flex justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-gray-600 font-medium hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={() => {
                            toast.success("Process completed successfully");
                            onClose();
                        }}
                        className="px-4 py-2 bg-rose-700 text-white font-medium rounded-lg hover:bg-rose-800 shadow-lg shadow-rose-700/20 transition-all"
                    >
                        Submit Report
                    </button>
                </div>
            </div>
        </div>
    );

    return createPortal(modalContent, document.body);
}
