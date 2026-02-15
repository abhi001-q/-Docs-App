import React from "react";
import { FaRegFileAlt } from "react-icons/fa";
import { IoCloudDownloadSharp } from "react-icons/io5";
import { motion } from "framer-motion";     
function Cards({ data, refernces }) {
  return (
    <motion.div
      drag
      dragConstraint={refernces}
      className="w-55 h-72 flex-shrink relative rounded-[50px] bg-zinc-900/90  text-white p-10 px-8 overflow-hidden"
    >
      <FaRegFileAlt />
      ences
      <p className="text-sm leading-1ight mt-5 font-semibold">{data.desc}</p>
      <div className="footer absolute bottom-0  w-full   left-0">
        <div className="flex items-cover justify-between px-8 py-3 mb-3">
          <h5>{data.filesize}</h5>
          <span className="w-7 h-7 bg-sky-200 rounded-full flex items-center justify-center text-sky-900">
            {data.close ? (
              <IoCloudDownloadSharp size=".7em" color="#fff" />
            ) : (
              <IoCloudDownloadSharp size=".7em" color="#fff" />
            )}
            <IoCloudDownloadSharp size=".7em" color="#fff" />
          </span>
        </div>
        <div className="tag w-full py-4 bg-green-600 flex items-center justify-center">
          <h3 className="text-sm font-semibold ">{data.tag.tagTitle}</h3>
        </div>
      </div>
    </motion.div>
  );
}

export default Cards;
