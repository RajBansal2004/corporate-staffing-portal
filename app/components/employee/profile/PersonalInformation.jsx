"use client";

import InfoRow from "./InfoRow";
import Section from "./Section";

export default function PersonalInformation({
    employee
}) {

    return (

        <Section title="Personal Information">

            <div className="grid gap-4 sm:grid-cols-2">

                <InfoRow
                    label="Date of Birth"
                    value={
                        employee.dob
                            ? new Date(employee.dob).toLocaleDateString()
                            : "-"
                    }
                />

                <InfoRow
                    label="Gender"
                    value={employee.gender}
                />

                <InfoRow
                    label="Blood Group"
                    value={employee.bloodGroup}
                />

                <InfoRow
                    label="City"
                    value={employee.city}
                />

                <InfoRow
                    label="State"
                    value={employee.state}
                />

                <InfoRow
                    label="Pincode"
                    value={employee.pinCode}
                />

                <div className="sm:col-span-2">

                    <InfoRow
                        label="Current Address"
                        value={employee.currentAddress}
                    />

                </div>

                <div className="sm:col-span-2">

                    <InfoRow
                        label="Permanent Address"
                        value={employee.permanentAddress}
                    />

                </div>

            </div>

        </Section>

    );

}