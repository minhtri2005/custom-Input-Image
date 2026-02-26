import React from "react";

interface AdminInputProps {
    label: string;
    name: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>)=> void;
    placeholder?: string;
    type?: string;
    required?: boolean;
    isTextArea?: boolean;
    rows?: number;
    className?: string;
    error?: string;
}

const AdminInput = ({
    label, name, value, onChange, placeholder, type = 'text', required = false, isTextArea = false, rows = 3, className = "", error
}: AdminInputProps) => {

    // KỸ THUẬT GỘP CLASS TỰ ĐỘNG
    const baseInputClass = "w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 transition-all duration-200";
    // Nếu có error thì viền đỏ, nếu không thì viền xám bình thường
    const errorClass = error 
        ? "border-red-500 focus:ring-red-500 bg-red-50" 
        : "border-gray-300 focus:ring-[#4a6d97] bg-white";

    const combinedInputClass = `${baseInputClass} ${errorClass}`;

    return (
        <div className={`flex flex-col ${className}`}>
            <label className="block text-sm font-medium text-gray-700">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            {/* nếu là textarea thì dùng thẻ textarea */}
            {isTextArea ? (
                <textarea 
                    name={name} 
                    value={value} 
                    onChange={onChange} 
                    required = {required}
                    placeholder={placeholder}
                    rows={rows}
                    className={combinedInputClass}
                />
            ) : (
                <input
                    type={type}
                    name={name}
                    value={value}
                    onChange={onChange}
                    required = {required}
                    placeholder={placeholder}
                    className={combinedInputClass}
                />
            )}
            {error && <p className="text-red-500 text-xs mt-1 font-medium">{error}</p>}
        </div>
    )
}

export default AdminInput;