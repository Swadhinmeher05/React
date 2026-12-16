import { useCallback, useEffect, useState,useRef } from "react";

function App() {
  const[length,setLength]=useState(8);
  const[numberAllowed,setNumberAllowed]=useState(false);
  const[charAllowed,setCharAllowed]=useState(false);
  const[password,setPassword]=useState("");

  const passwordRef=useRef(null);

  const passwordGenerator=useCallback(()=>{
    let pass=""
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if(numberAllowed) str +="0123456789"
    if(charAllowed) str +="!@#$%^&*()_+-"

    for(let i=1;i<length;i++){
      let randomIndex = Math.floor(Math.random() * str.length);
      pass += str.charAt(randomIndex);
    }
    setPassword(pass);

  },[length,numberAllowed,charAllowed,setPassword]);

  let copyCurrentPass=useCallback(()=>{
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password);
  },[password])

  useEffect(()=>{
    passwordGenerator()
  },[length,numberAllowed,charAllowed,setPassword])

  return (
    <>
      <div className="min-h-screen w-full bg-gray-900 flex items-center justify-center p-4">
        <div className="w-full max-w-lg bg-gray-800 p-8 rounded-2xl shadow-2xl">
          <h1 className="text-4xl font-bold text-white text-center mb-8">
            Password Generator
          </h1>
          <div className="flex flex-col gap-6">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Generated Password"
              value={password}
              ref={passwordRef}
              readOnly
              className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white outline-none border border-gray-600 focus:border-blue-500"
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-semibold" onClick={copyCurrentPass}>
              Copy
            </button>
          </div>

          {/* length */}
          <div className="flex items-center justify-between text-white">
            <label className="font-medium">Length:{length}</label>
            <input type="range" className="w-2/3 cursor-pointer" min={8} max={50} value={length} onChange={(e)=>{setLength(e.target.value)}}/>
          </div>

          {/* Options */}
          <div className="flex items-center justify-between text-white">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" 
                defaultChecked={numberAllowed}
                onChange={()=>setNumberAllowed((prev)=>!prev)}
              />
              Numbers
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" 
              defaultChecked={charAllowed}
              onChange={()=>setCharAllowed((prev)=>!prev)}
              />
              Characters
            </label>
          </div>

          {/* Generate Button */}
          <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-bold transition-colors" onClick={passwordGenerator}>
            Generate Password
          </button>

        </div>
      </div>
    </div>
    </>
  )
}

export default App
