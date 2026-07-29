import LeaveCalendarHero from "../../../components/employee/leaves/LeaveCalendarHero";
import LeaveCalendarView from "../../../components/employee/leaves/LeaveCalendarView";
import LeaveLegend from "../../../components/employee/leaves/LeaveLegend";
import LeaveMonthSummary from "../../../components/employee/leaves/LeaveMonthSummary";

export default function LeaveCalendarPage() {

    return (

        <div className="space-y-8">

            <LeaveCalendarHero/>

            <LeaveLegend/>

            <LeaveMonthSummary/>

            <LeaveCalendarView/>

        </div>

    );

}