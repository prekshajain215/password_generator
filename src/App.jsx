import { useCallback, useEffect, useRef } from 'react'
import { useState } from 'react'

function App() {
  const [length, setlength] = useState(6)
  const[number, setnumber]=useState(false)
  const[char,setchar]=useState(false)
  const[pw,setpw]=useState("")
  const pwRef=useRef(null)
const pwgen=useCallback(()=>{
let pass=""
let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
if(number){
  str+="0123456789"
}
if(char){
  str+="!@#$%^&*(){}?"
}
for(let i=1;i<=length;i++){
  let char=Math.floor(Math.random()*str.length+1)
  pass+=str.charAt(char)
}
setpw(pass)
},[length,number,char,setpw])

const copyPasswordToClipboard=useCallback(()=>{
  pwRef.current?.select()
window.navigator.clipboard.writeText(pw)
},[pw])


useEffect(()=>{
pwgen()
},[length,number,char,pwgen])
  return (
    
    <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800">
  <h1 className="text-white text-2xl text-center mb-4 font-semibold">
    Password generator
  </h1>

  <div className="flex shadow rounded-lg overflow-hidden">
    <input
      type="text"
      value={pw}
      placeholder="Password"
      readOnly
      ref={pwRef}
      className="w-full px-3 py-2 bg-white text-black outline-none"
    />

    <button 
    onClick={copyPasswordToClipboard}
    className="bg-blue-700 text-white px-4 hover:bg-blue-800">
      Copy
    </button>
  </div>
  <div className='flex text-sm gap-x-2'>
  <div className='flex items-center gap-x-1'>
    <input
    type="range"
    min={6}
    max={100}
    value={length}
    className='cursor-pointer'
    onChange={(e)=>{setlength(e.target.value)}}
    />
    <label className='text-white'>Length:{length}</label>
  </div>
  <div className="flex items-center gap-x-1">
      <input
      type="checkbox"
      defaultChecked={number}
      id="numberInput"
      onChange={()=>{
        setnumber((prev)=>!prev);
      }}
      />
      <label htmlFor='numberInput'className='text-white'>Numbers</label>
    </div>
    <div className="flex items-center gap-x-1">
      <input
      type="checkbox"
      defaultChecked={char}
      id="charInput"
      onChange={()=>{
        setchar((prev)=>!prev);
      }}
      />
      <label htmlFor='charInput'className='text-white'>Characters</label>
    </div>
</div>
</div>

)
}

export default App
