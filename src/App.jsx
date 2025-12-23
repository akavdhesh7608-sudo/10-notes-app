import { X } from 'lucide-react'
import React, { useState } from 'react'







const App = () => {


  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')

  const [task, setTask] = useState([])


  const submitHandler = (e) => {
    e.preventDefault()

    const copyTask = [...task];


    copyTask.push({ title, details })
    setTask(copyTask)


    console.log(task)
    setTitle('')
    setDetails('')
  }


  return (
    <div className=' h-screen  bg-black  lg:flex  text-white'>

      <form onSubmit={(e) => {
        submitHandler(e)
      }} className=' flex  items-start lg:w-1/2    gap-4 flex-col p-10' >

        <h1 className=' text-3xl font-bold'> add notes </h1>

        {/*Pahla input for heading */}


        <input type='text'
          placeholder='Enter Notes Heading'
          className="px-5 w-full  py-2 font-medium  outline-none  border-2 rounded"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />

        {/*Details vala Input */}

        <textarea type='text'
          placeholder='Write Details here'
          className=' px-5   w-full  h-32 py-2 flex  font-medium border-2 outline-none items-start flex-row   rounded '
          value={details}
          onChange={(e) => {
            setDetails(e.target.value)
          }}
        />

        <button className='bg-white   active:bg-gray-800 w-full text-black px-5   font-medium outline-none   py-2 rounded'> Submit here</button>

      </form>

      <div className='lg:w-1/2  lg:border-l-2  p-10'>
        <h1 className=' text-3xl font-bold'> Recent Notes </h1>

        <div className='flex  gap-5  flex-wrap items-start justify-start  h-full overflow-auto mt-5'>

          {task.map(function (elem, idx) {


            return <div key={idx} className='   relative h-52 w-40   bg-cover text-black rounded-2xl   p-4 bg-gray-300'> 

          
            <h3   className=' leading-tight   text-xl font-bold'> {elem.title}</h3>
            <p   className='mt-4 leading-tight font-medium   bg-gray-200'>{elem.details}</p>
            </div>

          })}

        </div>
      </div>

    </div>
  )
}

export default App
