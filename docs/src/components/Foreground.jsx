import React, { useRef } from "react";
import Cards from "./Cards";

function Foreground() {
  const ref = useRef(null);
  const data = [
    {
      desc: "Lorem, ipsum dolor sit amet consectetur adipisicing ",
      filesize: ".9mb",
      close: true,
      tag: { isopen: true, tagTitle: "Download Now", tagcolor: "bg-green-600" },
    },
    {
      desc: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sed, consequatur iste!",
      filesize: ".9mb",
      close: true,
      tag: { isopen: true, tagTitle: "Download Now" },
    },
    {
      desc: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sed, consequatur iste!",
      filesize: ".9mb",
      close: true,
      tag: { isopen: true, tagTitle: "Download Now", tagcolor: "bg-green-600" },
    },
    {
      desc: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sed, consequatur iste!",
      filesize: ".6mb",
      close: true,
      tag: { isopen: true, tagTitle: "Download Now", tagcolor: "bg-blue-600" },
    },
    {
      desc: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sed, consequatur iste!",
      filesize: ".9mb",
      close: true,
      tag: { isopen: true, tagTitle: "upload", tagcolor: "bg-red-600" },
    },
  ];

  return (
    <div
      ref={ref}
      className="fixed top-0 left-0 z-[3] w-full h-full flex gap-10 flex-wrap py-5 "
    >
      {data.map((item) => (
        <Cards data={item} refernces={ref} />
      ))}
    </div>
  );
}

export default Foreground;
