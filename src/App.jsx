import {useState,useCallback,useEffect} from 'react'

function App(){
  const [data,setdata]=useState({})
  const [load,setload]=useState(false)
  
  const fetchdata=useCallback(()=>{
    setload(true)
    fetch("https://dummyjson.com/quotes/random")
    .then(res=>res.json())
    .then(res=>{setdata(res)
    setload(false)
  })

  .catch(error=>{
    console.log(error)
    setload(false)
  });

},[])

  
  useEffect(()=>{
    fetchdata();
  },[fetchdata])

  if(load) return <p>Loading.....</p>
  
  return(
     <div className="flex items-center justify-center w-full h-screen " style={{backgroundColor:"gray"}}>
      <div className="fixed flex flex-wrap border-2 border-black w-96 h-96 justify-between" style={{backgroundColor:"blue"}}>
        <div>
          <p className="text-lg italic">"{data.content}"</p>
          <p className="text-right mt-4 font-semibold">
            — {data.author}</p>
        </div>
        <button onClick={fetchdata} className="rounded-2xl bg-black">NewQuote</button>
      </div>
    </div>
  )

  
}

export default App;