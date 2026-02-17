import React, { useEffect, useMemo, useState } from 'react'
import About from './About';


function Home() {
  const imageslist = useMemo(
    () => [
      
      "https://cdn.pixabay.com/photo/2025/11/08/15/01/15-01-19-332_1280.jpg" ,
      "https://cdn.pixabay.com/photo/2025/11/08/15/01/15-01-19-332_1280.jpg/",
      "https://cdn.pixabay.com/photo/2025/11/08/15/01/15-01-19-332_1280.jpg",
      "https://cdn.pixabay.com/photo/2025/11/08/15/01/15-01-19-332_1280.jpg",
      "https://cdn.pixabay.com/photo/2025/11/08/15/01/15-01-19-332_1280.jpg",
    ],
    []
  );

  const [images, setImages] = useState([]);
  const [count, setCount] = useState(0);
  const [start, setStart] = useState(false);

  useEffect(() => {
    if (!start) return;

    if (count >= imageslist.length) {
      setStart(false);
      return;
    }

    const timer = setTimeout(() => {
      setImages((prev) => [...prev, imageslist[count]]);
      setCount((prev) => prev + 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [count, start, imageslist]);

  const handleStart = () => {
    setImages([]);
    setCount(0);
    setStart(true);
  };


  return (
    <>
  <div>
      <button onClick={handleStart} disabled={start}>
        Start
      </button>

      <h3>Timer: {count}</h3>

      <div style={{ display: "flex", gap: "10px",  width:"10px",  padding:"20px"}}>
        <p style={{backgroundColor:"red", position:'relative', left:"40px"}}> pravin</p>
        {images.map((img, index) => (
          <img key={index} src={img} alt={`img-${index}`} />
        ))}
       
      </div>
      <About/>
    </div>
   
    </>
     
  )
}

export default Home