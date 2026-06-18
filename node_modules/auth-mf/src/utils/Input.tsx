type InputProps = {
    label: string;
    placeholder: string;
    type?: string;
};

export default function Input({
    label,
    placeholder,
    type = "text",
}: InputProps) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-[#D93F68]">
                {label}
            </label>

            <input
                type={type}
                placeholder={placeholder}
                className="w-full border-b border-gray-200 pb-2 outline-none transition focus:border-[#D93F68]"
            />
        </div>
    );
}