"use client";

import InfoRow from "./InfoRow";
import Section from "./Section";

export default function PersonalInformation({
    employee
}) {
    if (!employee) return null;

    return (
        <Section title="Personal Information">
            <div className="grid gap-3.5 sm:grid-cols-2">
                <InfoRow
                    label="Date of Birth"
                    value={
                        employee.dob
                            ? new Date(employee.dob).toLocaleDateString("en-IN", {
                                  day: "2-digit",
                                  month: "short",
                                  year: "numeric",
                              })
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