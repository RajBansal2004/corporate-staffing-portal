import LoginForm from "@/app/components/auth/LoginForm";
import { candidateLoginAPI } from "@/app/services/auth.service";
export const metadata = {

    title: "Candidate Login"

};

export default function CandidateLoginPage() {

    return (

        <LoginForm

            title="Candidate Login"

            allowedRoles={[

                "candidate"

            ]}

            redirect="/candidate/dashboard"

            showRegister={true}
             type="candidate"
        />

    );

}