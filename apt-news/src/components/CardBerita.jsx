// src/components/CardBerita.jsx
import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Link } from "react-router-dom";

const CardBerita = ({ news, index, getCategoryStyle }) => {
  // HOOK ada di komponen — TIDAK di dalam map()
  const { ref, inView, entry } = useInView({
    triggerOnce: false,
    threshold: 0.2,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={
        inView
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: entry?.boundingClientRect?.top < 0 ? -50 : 50 }
      }
      transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.05 }}
    >
      <Link
        to={`/berita/${news.id}`}
        className="block bg-white border border-gray-300 shadow-lg rounded-xl p-4 hover:shadow-xl transition duration-300"
      >
        <img
          src={news.img}
          alt={news.title}
          className="rounded-lg mb-2 w-full h-40 object-cover"
        />

        <h3 className="text-md font-semibold mb-2 line-clamp-2">
          {news.title}
        </h3>

        <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
          <span
            className={`px-2 py-0.5 rounded-md text-[11px] font-medium ${getCategoryStyle(
              news.category
            )}`}
          >
            {news.category}
          </span>
          <span>{news.author}</span>
        </div>

        <p className="text-sm text-gray-400">{news.date}</p>
      </Link>
    </motion.div>
  );
};

export default CardBerita;
