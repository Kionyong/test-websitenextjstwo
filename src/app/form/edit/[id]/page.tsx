'use client';
import "@/app/globals.css";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
export default function EditStudents() {
      const params = useParams();
      const id = params.id;
      const [update, setUpdate] = useState({
            stu_name: "",
            stu_gender: "m",
            stu_score: 0,
      });
      const [error,setError] = useState<any>(null);
      console.log("====",error)
      //fetch by id
      useEffect(() => {
            const getStudent = async () => {
                  const res = await fetch('/student',{
                        method:"GET",
                        headers:{
                              'Content-Type' : 'application/json'
                        },
                  });
                  const data = await res.json();
                  const user = data.find((u:any)=> u.stu_id == id);
                  setUpdate(user);
            };
            getStudent();
      }, [id]);

      //handle input change
      const handleChanges = (e: any) => {
            const { name, value } = e.target;

            setUpdate((prev) => ({
                  ...prev,
                  [name]: value,
            }));
      };

      // update
      const handleEdit = async (e: any) => {
            e.preventDefault();

            const res = await fetch('/student', {
                  method: "PUT",
                  headers: {
                        "Content-Type": "application/json",
                  },
                  body: JSON.stringify(update),
            });
            
            const data = await res.json();
            setError(data);
            //alert(data.message);
      };
      return (
            <main className="w-full flex flex-col items-center mt-10">
                  <form
                        onSubmit={handleEdit}
                        className="border p-5 flex flex-col gap-2"
                  >
                        <h1 className="text-center">Update Students</h1>

                        <input
                              type="text"
                              name="stu_name"
                              value={update.stu_name}
                              onChange={handleChanges}
                              placeholder="Enter name"
                              className="border p-2 w-100 rounded-lg border-blue-300"
                              required
                        />

                        <select
                              name="stu_gender"
                              value={update.stu_gender}
                              onChange={handleChanges}
                              className="border p-2 w-10 rounded-lg border-blue-300" 
                        >
                              <option value="m">M</option>
                              <option value="f">F</option>
                        </select>

                        <input
                              type="number"
                              name="stu_score"
                              value={update.stu_score}
                              onChange={handleChanges}
                              className="border p-2 w-50 rounded-lg border-blue-300"
                              required
                        />
                        <div className="w-full">
                              <p className="text-center text-blue-300">{error ? error.message : null}</p>
                        </div>
                        <button className="bg-blue-500 text-white p-2 rounded-lg cursor-pointer" type="submit">
                              Update
                        </button>
                        <Link href="/form/get">← Back</Link>
                  </form>
            </main>
      );
}