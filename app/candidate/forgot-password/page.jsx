import ForgotPasswordForm from "../../components/auth/ForgotPasswordForm";

export const metadata = {
    title: "Forgot Password",
};

export default function Page() {

    return (
        <ForgotPasswordForm
            title="Forgot Password"
            loginUrl="/candidate/login"
        />
    );

}