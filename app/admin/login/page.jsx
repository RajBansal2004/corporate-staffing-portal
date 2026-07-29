import LoginForm from "../../components/auth/LoginForm";
import { loginAPI } from "../../services/auth.service";
export const metadata = {

    title: "Admin Login"

};

export default function AdminLoginPage() {

    return (

        <LoginForm

            title="Admin Login"

            allowedRoles={[

                "admin",

                "super_admin"

            ]}

            redirect="/admin/dashboard"
             type="admin"

        />

    );

}