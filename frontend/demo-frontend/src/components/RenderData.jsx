import React , {useEffect, useState} from "react";

function RenderData(){
   
  const [result, setResult] = useState("")
  const [loading, setLoading]= useState(true)

  useEffect(()=>{
    try { 
        const fetchData =()=>{
            fetch('http://localhost:8090/snippets')
            .then((data)=>data.json()
            ).then((data)=>{
              console.log("data", data)
              setLoading(false)
              setResult(data)
            })
      }
     fetchData()

    } catch (error) {
      console.log("error")
    }
  }
  , [])

  return (
    <div>
      <div>Smaple data</div>

     {
      !loading ? (
        result && result.map((data)=>{
          return(
          <ul key={data.id}>
            <div>{data.title}</div>
            <div>{data.content}</div>
            <div>{data.language}</div>
            <div>{data.createdAt}</div>
          </ul>
          )
       })
      ):(
        <p>Data is loading</p>
      )
     }
    </div>
  )

}

export default RenderData