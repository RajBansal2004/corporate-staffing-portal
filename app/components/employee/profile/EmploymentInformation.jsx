"use client";

import InfoRow from "./InfoRow";
import Section from "./Section";

export default function EmploymentInformation({
    employee
}) {

    return (

        <Section title="Employment Information">

            <div className="grid gap-4 sm:grid-cols-2">

                <InfoRow
                    label="Employee Code"
                    value={employee.employeeCode}
                />

                <InfoRow
                    label="Department"
                    value={employee.department}
                />

                <InfoRow
                    label="Designation"
                    value={employee.designation}
                />

                <InfoRow
                    label="Employee Type"
                    value={employee.employeeType}
                />

                <InfoRow
                    label="Shift"
                    value={employee.shift}
                />

                <InfoRow
                    label="Reporting Manager"
                    value={employee.reportingManager}
                />

                <InfoRow
                    label="Branch"
                    value={employee.branch}
                />

                <InfoRow
                    label="Work Location"
                    value={employee.workLocation}
                />

                <InfoRow
                    label="Joining Date"
                    value={
                        employee.joiningDate
                            ? new Date(employee.joiningDate).toLocaleDateString()
                            : "-"
                    }
                />

            </div>

        </Section>

    );

}