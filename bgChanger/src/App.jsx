import { useState } from "react";

function App() {

  const [color, setColor] = useState("black");

  return (
    <>
      <div className="w-full h-screen duration-200" style={{ backgroundColor: color }} >

        <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">

          <div className="flex flex-wrap justify-center gap-5 shadow-lg bg-white px-3 py-2 rounded-3xl">

            <button className=" outline-none px-4  rounded-full text-white shadow-lg px-4 py-1 hover:cursor-pointer"
              style={{ backgroundColor: "red" }} onClick={() => setColor('red')} >
              Red
            </button>

            <button className=" outline-none px-4  rounded-full text-white shadow-lg px-4 py-1 hover:cursor-pointer"
              style={{ backgroundColor: "blue" }} onClick={() => setColor('blue')} >
              Blue
            </button>

            <button className=" outline-none px-4  rounded-full text-white shadow-lg px-4 py-1 hover:cursor-pointer"
              style={{ backgroundColor: "green" }} onClick={() => setColor('green')} >
              Green
            </button>

            <button className=" outline-none px-4  rounded-full text-white shadow-lg px-4 py-1 hover:cursor-pointer"
              style={{ backgroundColor: "aqua" }} onClick={() => setColor('aqua')} >
              Aqua
            </button >

            <button className=" outline-none px-4  rounded-full text-white shadow-lg px-4 py-1 hover:cursor-pointer"
              style={{ backgroundColor: "orange" }} onClick={() => setColor('orange')} >
              Saffron
            </button>

            <button className=" outline-none px-4  rounded-full text-white shadow-lg px-4 py-1 hover:cursor-pointer"
              style={{ backgroundColor: "deeppink" }} onClick={() => setColor('deeppink')} >
              Pink
            </button>

            <button className=" outline-none px-4  rounded-full text-white shadow-lg px-4 py-1 hover:cursor-pointer"
              style={{ backgroundColor: "violet" }} onClick={() => setColor('violet')} >
              Violet
            </button>

            <button className=" outline-none px-4  rounded-full text-white shadow-lg px-4 py-1 hover:cursor-pointer"
              style={{ backgroundColor: "gray" }} onClick={() => setColor('gray')} >
              Gray
            </button>

          </div >
        </div >
      </div >
    </>

  );
}

export default App;