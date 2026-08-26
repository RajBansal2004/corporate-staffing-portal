"use client";

import InfoRow from "./InfoRow";
import Section from "./Section";

export default function BankInformation({
    employee
}) {
    if (!employee) return null;

    return (
        <Section title="Bank Information">
            <div className="grid gap-3.5 sm:grid-cols-2">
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