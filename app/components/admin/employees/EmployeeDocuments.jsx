"use client";

import {
  FileText,
  Eye,
  Download,
} from "lucide-react";

export default function EmployeeDocuments({
  employee,
}) {

  return (

    <div className="bg-white rounded-3xl border border-[#E8EEF7] shadow-sm">

      <div className="px-7 py-5 border-b">

        <h2 className="text-xl font-bold">

          Employee Documents

        </h2>

      </div>

      <div className="p-7">

        {

          employee.documents?.length ? (

            <div className="space-y-4">

              {

                employee.documents.map((doc,index)=>(

                  <div

                    key={index}

                    className="flex items-center justify-between rounded-xl border p-4"

                  >

                    <div className="flex items-center gap-3">

                      <div className="w-11 h-11 rounded-xl bg-[#EEF4FF] flex items-center justify-center">

                        <FileText className="text-[#0D3B8E]" size={20}/>

                      </div>

                      <div>

                        <h4 className="font-semibold">

                          {doc.title}

                        </h4>

                      </div>

                    </div>

                    <div className="flex gap-2">

                      <a

                        href={doc.url}

                        target="_blank"

                        className="h-10 w-10 rounded-lg bg-blue-50 hover:bg-blue-100 flex items-center justify-center"

                      >

                        <Eye size={18}/>

                      </a>

                      <a

                        href={doc.url}

                        download

                        className="h-10 w-10 rounded-lg bg-green-50 hover:bg-green-100 flex items-center justify-center"

                      >

                        <Download size={18}/>

                      </a>

                    </div>

                  </div>

                ))

              }

            </div>

          )

          :

          (

            <div className="text-center py-12">

              <FileText

                className="mx-auto text-slate-300"

                size={60}

              />

              <p className="mt-4 text-slate-500">

                No Documents Uploaded

              </p>

            </div>

          )

        }

      </div>

    </div>

  );

}