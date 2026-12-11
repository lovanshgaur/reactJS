import axios from "axios";
import { useEffect, useState } from "react";
import Card from "./components/Card";

const App = () => {
  const [data, setData] = useState([]);
  const [index, setIndex] = useState(1);
  const picsumURL = `https://picsum.photos/v2/list?page=${index}&limit=12`;

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await axios.get(picsumURL);
        console.log(response.data);
        setData(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchImages();
  }, [picsumURL, index]);

  let galleryContent = "loading...";
  if (data.length > 1) {
    galleryContent = data.map((elem) => {
      return <Card key={elem.id} data={elem}></Card>;
    });
  }
  return (
    <div className="appWrapper bg-black text-white min-h-screen h-full w-full">
      <header></header>
      <main className="flex flex-col gap-16 px-3 py-5">
        <div className="galleryWrapper min-h-[70vh] flex flex-wrap items-center justify-center gap-12">
          {galleryContent}
        </div>
        <div className="galleryActions flex items-center justify-center gap-8">
          <button
            className="px-5 py-2 rounded-xl bg-amber-300 text-black text-2xl"
            onClick={() => {
              setData([]);
              index > 1 ? setIndex(index - 1) : setIndex(1);
            }}
          >
            Prev
          </button>
          {index}
          <button
            className="px-5 py-2 rounded-xl bg-amber-300 text-black text-2xl"
            onClick={() => {
              setData([]);
              setIndex(index + 1);
            }}
          >
            Next
          </button>
        </div>
      </main>
    </div>
  );
};

export default App;
