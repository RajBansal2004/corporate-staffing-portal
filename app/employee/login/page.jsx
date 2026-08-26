import LoginForm from "@/app/components/auth/LoginForm";

export const metadata = {

    title: "Employee Login"

};

export default function EmployeeLoginPage() {

    return (

        <LoginForm

            title="Employee Login"

            allowedRoles={[

                "employee"

            ]}

            redirect="/employee/dashboard"
            type="employee"

        />

    );

}