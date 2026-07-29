"use client";

import InfoRow from "./InfoRow";
import Section from "./Section";

export default function EmergencyInformation({
    employee
}) {

    return (

        <Section title="Emergency Contact">

            <div className="grid gap-4">

                <InfoRow
                    label="Emergency Contact"
                    value={employee.emergencyContact}
                />

                <InfoRow
                    label="Alternate Mobile"
                    value={employee.alternateMobile}
                />

            </div>

        </Section>

    );

}