import ForgotPasswordForm from "../../components/auth/ForgotPasswordForm";

export default function Page() {

    return (
        <ForgotPasswordForm
            title="Candidate Forgot Password"
            loginUrl="/candidate/login"
        />
    );

}