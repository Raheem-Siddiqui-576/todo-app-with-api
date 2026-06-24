import { NextResponse } from "next/server"
const user = [
    {   id :1,
        name: "chair",
        
    },
    {
        id:2,
        name: "table",
        
    },
    {
        id:3,
        name: "laptop",
        
    },
    {
        id:4,
        name: "mobile",
        
    }
]

export async function GET(){
    return NextResponse.json({
        success:true,
        message:"fetching user successfully",
        data:user
    })
}
export async function POST(request){
const body =await request.json()

user.unshift({
  id:user.length+1,
  name:body.name
})
return NextResponse.json({
  success:true,
  message:"User Add successfully",
  data:user
})
}
export async function PUT(request) {
 const body=await request.json() 
  let index=user.findIndex((item)=>{
    return item.id==body.id
  })
  user[index].name=body.name
  return NextResponse.json({
    success:true,
    message:"product updated successfully",
    data:user
  })
  
}
export async function DELETE(request){
  const body= await request.json()
  console.log(body.id)
  let index=user.findIndex((item)=>item.id==body.id)
  user.splice(index,1)
  return NextResponse.json({
    success:true,
    message:"product delete successfully",
    data:user
  })
}