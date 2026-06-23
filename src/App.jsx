import { useState , useCallback, useEffect, useRef} from 'react'


import './App.css'

function app () {

  const [length, setLength] = useState(8)

  const [numberAllowed,setNumberAllowed] =  useState (false)

  const [charAllowed, setCharAllowed] = useState (true)

  const [password ,setPassword] = useState ("")

  // useReff hook

  const passwordRef = useRef(null);


  const  passwordGenerator = useCallback (() => {

    let pass = " "
    let str = "ABCFEFGHIJKLMNOPQRSTUVWXYZ"

    if (numberAllowed) str += "01234567897" 
    if (charAllowed) str += "#@$#%$$#%#"
  });

    for (let i = 1; i <= array.length; i++) {
       let char =Math.floor (Math.random) * str . length +1
      
       pass += str.charAt(char)
    }

  } (fn , [length,numberAllowed,charAllowed,setPassword])

   const copypasswordtoclipboard = useCallback (() => {

    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
   },[password])
   
   
  useEffect (()=> {
passwordGenerator()
  }, [length, charAllowed, numberAllowed])

  return (
    <>
    
    <div className='w-full max-w-md  flex shadow-md 
    mx-auto rounded-md flow bg-gray-400 '>

<hi className = 'text-white-center my-3'> passwordGenerator</hi>

<div className='w-full max-w-md  flex shadow-md 
    mx-auto rounded-md flow bg-gray-400 '>

      <input type="text"
      value={password}
      className='outline-none w-full px-3 py-1'
      placeholder='password'
      readOnly

      ref={passwordRef}

      />

      <button
      onClick={copypasswordtoclipboard} 
      className=' outline-none bg-blue-500 *
      text-white-center my-3'>copy</button>
    </div>
    <div className='flex-text-sm gap-x-2 '>

      <div className='flex items-center gap-x-2'>

        <input 
        type="range"
        min={6}
        max={100}
        value={length}
        className='cursor-pointer'
        onChange={(e) => {setLength () }
  }/>

<label>length: {length} </label>
      </div>
      <div className='flex items-center gap-x-1'>

        <label htmlFor='number input'>numbers</label>

        <input
        type="checkbox"
        defaultChecked={"numberAllowed"}
        id='number input'
        onChange={() => {
          setNumberAllowed ((prev) => !prev);
        } } />
 <div className='flex items-center gap-x-1'>
  <input type='checkbox'
  defaultChecked= {"charAllowed"}
  id='characterinput'
  onChange={() => {
    setCharAllowed ((prev) => !prev);
  } } />

 </div>

      </div>
    </div>
     </div>
</>
  )

export default app