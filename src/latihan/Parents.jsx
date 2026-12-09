import React, { useState } from "react"; 

// Component Parent
function Parent() {
  const [count, setCount] = useState(0);

  return (
    <div className="p-10 bg-gray-200 text-2xl">
      Parent, count : {count}
      <button
        className="ms-2 p-2 bg-gray-300 rounded-md border"
        onClick={() => setCount(count + 1)}
      >
        Tambah
      </button>
    </div>
  );
}

export default Parent;