'use client';
import "@/app/globals.css";
import Link from "next/link";
import ButtonDelete from "@/app/components/buttonDelete";
import { useState, useEffect } from "react";
export default function GetStudents() {
      const [students, setStudent] = useState([]);
      const fetchStu = async () => {
            const res = await fetch('/student', {
                  method: 'GET',
                  headers: {
                        "Content-Type": "application/json",
                  },
            });
            const data: any = await res.json();
            setStudent(data);

      };

      useEffect(() => {
            fetchStu();
      }, []);

      const deleteitems = (id: number) => {
            setStudent((prev) => prev.filter((u: any) => u.stu_id !== id));
      }
      return (
            <main className="mx-auto w-1/2 mt-10 flex flex-col items-center justify-center">
                  <div className="w-full flex flex-col items-center justify-center m-5">
                        <h1 className="">Students Lists</h1>
                        <Link href="/form/create" className="mt-5">
                              <button className="cursor-pointer text-white bg-blue-500 h-8 w-35 rounded-lg" type="button">Create Students</button>
                        </Link>
                  </div>

                  <table className="border-collapse border border-gray-400 ">
                        <thead>
                              <tr>
                                    <th className="font-light border border-grey-300 p-2 w-30">No</th>
                                    <th className="font-light border border-grey-300 p-2 w-40">Student Name</th>
                                    <th className="font-light border border-grey-300 p-2 w-40">Student Gender</th>
                                    <th className="font-light border border-grey-300 p-2 w-30">Scores</th>
                                    <th className="font-light border border-grey-300 p-2 w-45">Actions</th>
                              </tr>
                        </thead>
                        <tbody>
                              {
                                    students.map((stu: any, index) => (
                                          <tr key={stu.stu_id}>
                                                <td className="border p-2 text-center">{index + 1}</td>
                                                <td className="border p-2 text-center">{stu.stu_name}</td>
                                                <td className="border p-2 text-center">{stu.stu_gender}</td>
                                                <td className="border p-2 text-center">{stu.stu_score}</td>
                                                <td className="border p-2 text-center">
                                                      <Link href={`/form/edit/${stu.stu_id}`}>
                                                            <button className="m-1 w-14 rounded-lg text-xs cursor-pointer bg-blue-500 text-white" type="button">
                                                                  Edit
                                                            </button>
                                                      </Link>
                                                      <ButtonDelete stuid={stu.stu_id} onDelete={deleteitems} />
                                                </td>

                                          </tr>
                                    ))
                              }
                        </tbody>
                  </table>
            </main>
      );
}