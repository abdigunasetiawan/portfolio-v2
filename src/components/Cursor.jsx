import { useEffect, useRef } from "react";

const Cursor = () => {
  const cursorCircle = useRef(null);
  const cursorDot = useRef(null);
  const hasMoved = useRef(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!hasMoved.current) {
        hasMoved.current = true;
        if (cursorCircle.current) {
          cursorCircle.current.classList.remove("opacity-0");
          cursorCircle.current.classList.add("opacity-100");
        }
        if (cursorDot.current) {
          cursorDot.current.classList.remove("opacity-0");
          cursorDot.current.classList.add("opacity-100");
        }
      }

      const postX = e.clientX;
      const postY = e.clientY;

      if (cursorCircle.current) {
        cursorCircle.current.style.left = `${postX}px`;
        cursorCircle.current.style.top = `${postY}px`;
      }

      if (cursorDot.current) {
        cursorDot.current.animate(
          {
            left: `${postX}px`,
            top: `${postY}px`,
          },
          {
            duration: 500,
            fill: "forwards",
          },
        );
      }
    };
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <>
      <div
        ref={cursorCircle}
        className="cursor-cirlce pointer-events-none fixed left-0 top-0 z-9999 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-blax-950 lg:block dark:border-blax-500 opacity-0 transition-opacity duration-500"
      ></div>
      <div
        ref={cursorDot}
        className="cursor-dot pointer-events-none fixed left-0 top-0 z-9999 hidden h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blax-950 lg:block dark:bg-blax-400 opacity-0 transition-opacity duration-500"
      ></div>
    </>
  );
};

export default Cursor;
