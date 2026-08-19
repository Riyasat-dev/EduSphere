import { useEffect, useRef } from "react";
import useCursor from "../../hooks/useCursor";
import "./Cursor.css";

const Cursor = () => {
  const dotRef = useRef(null);
  const outlineRef = useRef(null);

  useCursor(dotRef, outlineRef);

  return (
    <>
      <div ref={dotRef} className="custom-cursor-dot" />
      <div ref={outlineRef} className="custom-cursor-outline" />
    </>
  );
};

export default Cursor;
