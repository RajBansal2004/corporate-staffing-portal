import ForgotPasswordForm from "../../components/auth/ForgotPasswordForm";

export const metadata = {
    title: "Admin Forgot Password",
};

export default function Page() {

    return (
        <ForgotPasswordForm
            title="Admin Forgot Password"
            loginUrl="/admin/login"
        />
    );

}