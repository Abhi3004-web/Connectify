
import Input from "../utils/Input";
function Registration() {
    return (
        <form className="space-y-6">
            <Input label="FULL NAME" placeholder="Enter your full name" />

            <Input
                label="PASSWORD"
                type="password"
                placeholder="Enter your password"
            />

            <Input label="EMAIL" placeholder="Enter your email" />

            <label className="flex items-center gap-2 text-sm text-gray-500">
                <input type="checkbox" />
                I agree all statement in terms of service
            </label>

            <button
                type="submit"
                className="bg-[#D93F68] px-8 py-3 text-white shadow-md transition hover:scale-105"
            >
                SIGN UP
            </button>
        </form>
    );
}
export default Registration;