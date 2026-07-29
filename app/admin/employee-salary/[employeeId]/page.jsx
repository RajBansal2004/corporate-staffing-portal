"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
  User,
  IndianRupee,
  Calendar,
  Building2,
} from "lucide-react";

import PageHeader from "../../../components/admin/common/PageHeader";
import { getEmployeeSalary } from "../../../services/employeeSalary.service";

export default function EmployeeSalaryDetailsPage() {

  const { employeeId } = useParams();

  const [loading, setLoading] = useState(true);

  const [salary, setSalary] = useState(null);

  useEffect(() => {

    loadData();

  }, []);

  const loadData = async () => {

    try {

      const res = await getEmployeeSalary(employeeId);

      setSalary(res.data);

    } catch (err) {

      console.error(err);

    } finally {

      setLoading(false);

    }

  };

  if (loading) {

    return (

      <div className="p-10">

        Loading...

      </div>

    );

  }

  if (!salary) {

    return (

      <div className="p-10">

        Salary not found

      </div>

    );

  }

  return (

    <div className="space-y-6">

      <PageHeader

        title="Employee Salary Details"

        description="Current assigned salary structure"

      />

      {/* Employee Card */}

      <div className="bg-white rounded-3xl border shadow-sm p-6">

        <div className="grid lg:grid-cols-4 gap-6">

          <div>

            <div className="flex gap-3 items-center">

              <User />

              <div>

                <p className="text-sm text-gray-500">

                  Employee

                </p>

                <h3 className="font-semibold">

                  {salary.employee?.name}

                </h3>

              </div>

            </div>

          </div>

          <div>

            <div className="flex gap-3 items-center">

              <Building2 />

              <div>

                <p className="text-sm text-gray-500">

                  Salary Structure

                </p>

                <h3 className="font-semibold">

                  {salary.salaryStructure?.structureName}

                </h3>

              </div>

            </div>

          </div>

          <div>

            <div className="flex gap-3 items-center">

              <Calendar />

              <div>

                <p className="text-sm text-gray-500">

                  Effective From

                </p>

                <h3 className="font-semibold">

                  {new Date(

                    salary.effectiveFrom

                  ).toLocaleDateString()}

                </h3>

              </div>

            </div>

          </div>

          <div>

            <div className="flex gap-3 items-center">

              <IndianRupee />

              <div>

                <p className="text-sm text-gray-500">

                  Gross Salary

                </p>

                <h3 className="font-semibold">

                  ₹ {salary.grossSalary}

                </h3>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Salary Heads */}

      <div className="bg-white rounded-3xl border shadow-sm">

        <div className="border-b px-6 py-4">

          <h2 className="text-lg font-semibold">

            Salary Breakup

          </h2>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-gray-50">

              <tr>

                <th className="text-left px-6 py-4">

                  Salary Head

                </th>

                <th className="text-right px-6 py-4">

                  Amount

                </th>

              </tr>

            </thead>

            <tbody>

              {salary.salaryHeads?.map((item) => (

                <tr

                  key={item.head._id}

                  className="border-t"

                >

                  <td className="px-6 py-4">

                    {item.head.headName}

                  </td>

                  <td className="px-6 py-4 text-right">

                    ₹ {item.amount}

                  </td>

                </tr>

              ))}

            </tbody>

            <tfoot>

              <tr className="border-t bg-slate-50">

                <td className="px-6 py-4 font-bold">

                  Gross Salary

                </td>

                <td className="px-6 py-4 text-right font-bold">

                  ₹ {salary.grossSalary}

                </td>

              </tr>

            </tfoot>

          </table>

        </div>

      </div>

      {/* Summary */}

      <div className="grid lg:grid-cols-3 gap-6">

        <div className="bg-white rounded-2xl border p-6">

          <p className="text-sm text-gray-500">

            Monthly CTC

          </p>

          <h2 className="text-2xl font-bold mt-2">

            ₹ {salary.monthlyCTC}

          </h2>

        </div>

        <div className="bg-white rounded-2xl border p-6">

          <p className="text-sm text-gray-500">

            Annual CTC

          </p>

          <h2 className="text-2xl font-bold mt-2">

            ₹ {salary.annualCTC}

          </h2>

        </div>

        <div className="bg-white rounded-2xl border p-6">

          <p className="text-sm text-gray-500">

            Status

          </p>

          <span
            className={`inline-block mt-2 px-3 py-1 rounded-full text-sm font-medium ${
              salary.status === "Active"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {salary.status}
          </span>
        </div>

      </div>

    </div>

  );

}