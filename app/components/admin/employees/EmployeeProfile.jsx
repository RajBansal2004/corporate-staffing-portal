"use client";

import EmployeeHeader from "./EmployeeHeader";
import EmployeePersonalCard from "./EmployeePersonalCard";
import EmployeeContactCard from "./EmployeeContactCard";
import EmployeeEmploymentCard from "./EmployeeEmploymentCard";
import EmployeeSalaryCard from "./EmployeeSalaryCard";
import EmployeeBankCard from "./EmployeeBankCard";
import EmployeeDocuments from "./EmployeeDocuments";
import EmployeeActions from "./EmployeeActions";


export default function EmployeeProfile({
  employee,
}) {

  return (

    <div className="space-y-6">
<EmployeeActions employee={employee}/>
      <EmployeeHeader employee={employee}/>

      <div className="grid lg:grid-cols-2 gap-6">

        <EmployeePersonalCard employee={employee}/>

        <EmployeeContactCard employee={employee}/>

        <EmployeeEmploymentCard employee={employee}/>

        <EmployeeSalaryCard employee={employee}/>

        <EmployeeBankCard employee={employee}/>

        <EmployeeDocuments employee={employee}/>

      </div>

    </div>

  );

}