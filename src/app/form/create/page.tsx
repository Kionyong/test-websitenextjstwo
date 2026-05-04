'use client';
import "@/app/globals.css";
import Link from "next/link";
import { useState } from "react";
export default function CreateStudents(){
      const [students,setStudents] =useState({
            stu_name: '',
            stu_gender: 'm',
            stu_score: 0,
      });//create student type hook(useState) for changes UI ,and faild name gender score type objects
      const [error, setError] =useState<any>(null); //creare error for return message for insert student to database (message = add success and null)
      console.log(error);
      //for return error
      const handleChanges =(e:any)=>{
            const {name,value} = e.target; //create type desctructuring object
            setStudents((prev)=>({
                  ...prev,[name]:value,
            })) //copy values to changes and send to students 
      };//function changes values and avriables name = "Kim"....

      const handleSubmit=async(e:any)=>{ //functioin for create students
            e.preventDefault(); //use if is not refresh pages
            const res = await fetch('/student',{
                  method:'POST', //for methods fetch with folder/student/route.ts
                  headers:{
                        'Content-Type':'application/json'
                  },
                  body:JSON.stringify(students), //return form is '{"name": "K", "gender":"m"..}'
            });
            const data = await res.json();  //aviravles data for get values form res type json()
            setError(data); // get data and show error, create students to error
            //alert(data.message);
      }
      return(
            <main className="w-full flex flex-col items-center h-auto mt-10">
                  <form onSubmit={handleSubmit} className="w-auto border p-5 flex flex-col">
                        <div className="w-full ">
                              <h1 className="text-center mt-2">Create New</h1>
                        </div>
                        <input 
                              className="border border-blue-300 rounded-lg h-10 w-100 ps-1 mt-2"
                              type="text" name="stu_name" 
                              placeholder="Enter name"
                              onChange={handleChanges}
                              required

                        />
                        <select name="stu_gender" onChange={handleChanges} className="mt-2 border border-blue-300 rounded-lg w-12">
                              <option value="m">M</option>
                              <option value="f">F</option>
                        </select>
                        <input
                              className="border border-blue-300 rounded-lg h-10 w-1/2 ps-1 mt-2"
                              type="number" name="stu_score"
                              placeholder="Enter scores"
                              onChange={handleChanges}
                              required

                        />
                        <div className="w-full mt-2 flex justify-center">
                              <p className="text-blue-300 text-center bg-pink-100 w-50 rounded-lg">{error ? error.message : null }</p>
                              {/* show error ,create stucent 'Add student success and null' */}
                        </div>
                        <button type="submit" className="bg-red-300 mt-3 p-2 text-white rounded-lg cursor-pointer">
                              Created
                        </button>
                        <Link href="/form/get" className="mt-2"> {`<-Back`}</Link>
                  </form>
            </main>
      );
}