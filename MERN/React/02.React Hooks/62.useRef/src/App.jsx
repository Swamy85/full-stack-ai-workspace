import {useRef} from "react";

function searchBox(){
  const inputRef=useRef(null);
  const focusInput=()=>{
    inputRef.current.focus();
  }
  const clearInput=()=>{
    inputRef.current.value="";
    inputRef.current.focus();

  }

  return(
    <div>
      <input
      ref={inputRef}
      placeholder="Search jobs..."
      />
      <button onClick={focusInput}>
        Focus
      </button>
      <button onClick={clearInput}>
        Clear
      </button>
    </div>
  )
}

export default searchBox;