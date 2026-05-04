'use client';
export default function ButtonDelete( {stuid,onDelete} : {stuid:number; onDelete: (id:number)=> void}){
      const handleDelete = async()=>{
            const confirms = confirm('Are you sure?');
            if(!confirms) return;
            const res = await fetch('/student',{
                  method:'DELETE',
                  headers:{
                        'Content-Type': 'application/json'
                  },
                  body:JSON.stringify({id: stuid}),
            });
            const data = await res.json();
            if(res.ok){
                  onDelete(stuid);
                  alert(data.message);
            }else{
                  alert('Delete faild');
            }
      }
      return(
            <button 
                  type="button"
                  onClick={handleDelete}
            >
                  Delete
            </button>
      )
}