import ForgotPasswordForm from "../../components/auth/ForgotPasswordForm";

export default function Page() {

    return (
        <ForgotPasswordForm
            title="Employee Forgot Password"
            loginUrl="/employee/login"
        />
    );

}