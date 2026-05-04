
import { NextResponse} from "next/server";
import dbConfig from "../data/db";
//function get data from database and use try for show error, function async and await
export async function GET() {
      const [rows]: any = await dbConfig.query("SELECT * FROM tbstudents"); //select data form database
      return NextResponse.json(rows, { status: 200 }); //reutrn data get form database to show to frontEnd and status for create success
}

//functions insert data to database, functons it has paramater type methods for request ot database
export async function POST(res: Request){
      try{ //use try for get error
            const {stu_name,stu_gender,stu_score } = await res.json(); //create it is desctructuring object and respones type json
            const sql = "INSERT INTO tbstudents (stu_name,stu_gender,stu_score) VALUES (?,?,?)";
            await dbConfig.query(sql,[stu_name,stu_gender,stu_score]); 
            return NextResponse.json({message:'Add users success'},{status:201});
      }catch(error){ //for return error
            console.log(error);
            return NextResponse.json({message:'Faild add users!'},{status:500});
      }
}
//function deletes
export async function DELETE(req:Request){
      const {id} = await req.json();
      const query = "DELETE FROM tbstudents WHERE stu_id = ?";
      await dbConfig.query(query,[id]);
      return NextResponse.json({message: 'Delete studnets success'}, {status:200});
}
//function update
export async function PUT(req:Request){
      const {stu_id ,stu_name, stu_gender, stu_score} = await req.json();
      const sql = "UPDATE tbstudents SET stu_name= ?, stu_gender= ?, stu_score=? WHERE stu_id = ?";
      await dbConfig.query(sql,[stu_name,stu_gender,stu_score, stu_id]);
      return NextResponse.json({message:'Update Success'},{status:201});
}
// export async function PUT(
//       req: Request,
//       { params }: { params: { id: number } }
// ) {
//       const { stu_name, stu_gender, stu_score } = await req.json();

//       await dbConfig.query(
//             "UPDATE tbstudents SET stu_name=?, stu_gender=?, stu_score=? WHERE stu_id=?",
//             [stu_name, stu_gender, stu_score, params.id]
//       );

//       return NextResponse.json({ message: "Update success" });
// }
/*export async function PUT(req: Request) {
      try {
            const { id, name, gender, phone } = await req.json();
            const query = "UPDATE users SET name = ?, gender = ?, phone = ? WHERE id = ?";
            await dbConfig.query(query, [name, gender, phone, id]);
            return NextResponse.json(
                  { message: "User updated successfully" },
                  { status: 200 }
            );
      }
      catch (error) {
            console.error(error);
            return NextResponse.json(
                  { message: "Failed to update user" },
                  { status: 500 }
            );
      }
}*/