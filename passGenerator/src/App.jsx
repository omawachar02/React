import { useState, useCallback, useEffect, useRef } from 'react'
import './App.css'

function App() {

  const [length, setLength] = useState(8);
  const [numberAllowewd, setNumberAllowed] = useState(false);
  const [characterAllowed, setCharacterAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const passRef = useRef(null);
  //useRef Hook

  const copyPassToClipBoard = useCallback(() => {
    passRef.current?.select();
    // passRef.current?.serSelectionRange(0, 101);
    window.navigator.clipboard.writeText(password);
  }, [password]);


  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowewd) str += "0123456789";
    if (characterAllowed) str += "!&*%${}|@+#";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char)
    };

    setPassword(pass);

  }, [length, numberAllowewd, characterAllowed, setPassword]);

  useEffect(() => { passwordGenerator() }, [length, numberAllowewd, characterAllowed, passwordGenerator]);

  return (
    <>
      <div className=' w-full justify-items-center'>
        <h1 className='text-4xl text-center mt-10 text-white'>Password Generator</h1>
        <div className='flex flex-wrap justify-center bg-gray-700 rounded-xl mt-15 w-3xl'>
          <div>
            <input type="text"
              placeholder='Password'
              value={password}
              readOnly
              ref={passRef}
              className='bg-white my-4 py-2 rounded-l-lg w-150 outline-none text-orange-500 text-xl' />
            <button className='w-max overflow-hidden rounded-r-lg py-2 px-3 text-xl bg-blue-500 text-white hover:bg-blue-300 cursor-pointer '
              onClick={copyPassToClipBoard}>Copy</button>
          </div>

          <div className='flex gap-15'>
            <div className='flex gap-1'>
              <input type="range"
                className='justify-items-start'
                min={8}
                max={100}
                value={length}
                onChange={(e) => { setLength(e.target.value) }} />
              <label htmlFor="" className='text-orange-500 text-xl'>Length ({length})</label>
            </div>

            <div className='flex gap-2'>
              <input type="checkbox"
                className='justify-items-start scale-150'
                defaultChecked={numberAllowewd}
                id="numberInput"
                onChange={() => { setNumberAllowed((prev) => !prev) }} />
              <label htmlFor="numberInput" className='text-orange-500 text-xl'>Numbers</label>
            </div>

            <div className='flex gap-2'>
              <input type="checkbox"
                id="characterInput"
                className='justify-items-start scale-150'
                onChange={() => { setCharacterAllowed((prev) => !prev) }} />
              <label htmlFor="characterInput" className='text-orange-500 text-xl'>Characters</label>
            </div>
          </div>
        </div>
      </div>

    </>
  )
}

export default App
