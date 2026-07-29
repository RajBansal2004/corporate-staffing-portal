"use client";

import InfoRow from "./InfoRow";
import Section from "./Section";

export default function BankInformation({
    employee
}) {

    return (

        <Section title="Bank Information">

            <div className="grid gap-4">

                <InfoRow
                    label="Bank Name"
                    value={employee.bankName}
                />

                <InfoRow
                    label="Account Holder"
                    value={employee.accountHolder}
                />

                <InfoRow
                    label="Account Number"
                    value={employee.accountNumber}
                />

                <InfoRow
                    label="IFSC"
                    value={employee.ifsc}
                />

                <InfoRow
                    label="Branch"
                    value={employee.bankBranch}
                />

                <InfoRow
                    label="Salary Cycle"
                    value={employee.salaryCycle}
                />

            </div>

        </Section>

    );

}