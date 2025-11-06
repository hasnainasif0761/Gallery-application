import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './components/Card'

const App = () => {

  const [userData, setUserData] = useState([])

  const [index, setIndex] = useState(1)

  const getdata = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
    setUserData(response.data)
  }

  let printoutput = <h3 className='text-gray-400 text-2xl absolute top-1/2 left-1/2 translate-x-xl translate-y-1/2'>Loading......</h3>;

  if (userData.length > 0) {
    printoutput = userData.map((elem, idx) => {
      return (
        <div key={idx}>
          <Card elem={elem}/>
        </div>
      )
    })
  }

  useEffect(()=>{
   getdata()
  },[index])

  return (
    <>
      <div className='overflow-auto '>
        <h1 className='text-white text-center mt-5 text-4xl'>Gallery <span className='text-amber-300'> Application</span></h1>
        <div className='flex flex-wrap justify-center items-center md:h-113 h-full py-5 gap-4 text-white'>
          {/* <h1 className='fixed text-5xl'>{index}</h1> */}
          {printoutput}
        </div>
        <div className='flex justify-center gap-6 items-center'>
          <button 
           className='bg-amber-400 text-black px-5 py-2 font-semibold my-3 rounded cursor-pointer active:scale-95'
           onClick={()=>{
            if(index>1){
              setIndex(index-1)
              setUserData([])
            }
           }}
           >Prev</button>
           <h4 className='text-white'>Page {index}</h4>
          <button
          className='bg-amber-400 text-black px-5 py-2 font-semibold my-3 rounded cursor-pointer active:scale-95'
           onClick={()=>{
            setIndex(index+1)
            setUserData([])
           }}
          >Next</button>
        </div>
      </div>
    </>
  )
}

export default App