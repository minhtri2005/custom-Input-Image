import React from "react";

interface AdminImageUpLoadProps {
    label: string;
    image: string | File | null;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    error?: string;
    className?: string;
}


const AdminImageUpload = ({ label, image, onChange, error, className = ''}: AdminImageUpLoadProps) => {
    const getPreviewUrl = () => {
        if (!image) return null;
        if (image instanceof File) {
            return URL.createObjectURL(image);
        }
        return image;
    }
    const previewUrl = getPreviewUrl();

    return (
        <div className={`flex flex-col ${className}`}>
            <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
            
            <div className={`mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed rounded-md transition-colors relative
                ${error ? 'border-red-500 bg-red-50' : 'border-gray-300 hover:border-[#4a6d97] bg-white'}
            `}>
                <div className="space-y-1 text-center w-full">
                    
                    {/* KHU VỰC HIỂN THỊ PREVIEW */}
                    {previewUrl ? (
                        <div className="relative inline-block w-full">
                            <img 
                                src={previewUrl} 
                                alt="Preview" 
                                className="max-h-40 mx-auto object-contain rounded-md"
                            />
                        </div>
                    ) : (
                        <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                            <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    )}

                    {/* NÚT CHỌN ẢNH */}
                    <div className="flex text-sm text-gray-600 justify-center mt-4">
                        <label className="relative cursor-pointer bg-white rounded-md font-medium text-[#4a6d97] hover:text-blue-800 focus-within:outline-none">
                            <span className="px-2 py-1 border border-[#4a6d97] rounded-md transition-colors hover:bg-gray-50">
                                {previewUrl ? "Đổi ảnh khác" : "Tải ảnh lên"}
                            </span>
                            <input 
                                type="file" 
                                className="sr-only" 
                                accept="image/*"    
                                onChange={onChange} 
                            />
                        </label>
                    </div>
                    {!previewUrl && <p className="text-xs text-gray-500 mt-2">PNG, JPG, GIF tối đa 5MB</p>}
                </div>
            </div>
            
            {/* HIỂN THỊ LỖI NẾU CÓ */}
            {error && <p className="text-red-500 text-xs mt-1 font-medium">{error}</p>}
        </div>
    );
}

export default AdminImageUpload;