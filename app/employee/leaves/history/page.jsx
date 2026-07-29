import LeaveHistoryHero from "../../../components/employee/leaves/LeaveHistoryHero";
import LeaveHistoryStats from "../../../components/employee/leaves/LeaveHistoryStats";
import LeaveHistoryTable from "../../../components/employee/leaves/LeaveHistoryTable";


export default function LeaveHistoryPage() {

    return (

        <div className="space-y-8">

            <LeaveHistoryHero/>

            <LeaveHistoryStats/>

            <LeaveHistoryTable/>

        </div>

    );

}