"use client";

import InfoRow from "./InfoRow";
import Section from "./Section";

export default function EmergencyInformation({
    employee
}) {
    if (!employee) return null;

    return (
        <Section title="Emergency Contact">
            <div className="flex-1 flex flex-col gap-3.5">
                <InfoRow
                    label="Emergency Contact"
                    value={employee.emergencyContact}
                    className="flex-1 flex flex-col justify-center"
                />

                <InfoRow
                    label="Alternate Mobile"
                    value={employee.alternateMobile}
                    className="flex-1 flex flex-col justify-center"
                />
            </div>
        </Section>
    );
}