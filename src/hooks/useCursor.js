import { useEffect } from "react";

const useCursor = (dotRef, outlineRef) => {
  useEffect(() => {
    const dot = dotRef.current;
    const outline = outlineRef.current;

    if (!dot || !outline) return;

    // Disable custom cursor on touch devices
    const isTouchDevice = window.matchMedia(
      "(hover: none), (pointer: coarse)",
    ).matches;

    if (isTouchDevice) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let outlineX = mouseX;
    let outlineY = mouseY;

    let animationFrame;

    // --------------------------------
    // Mouse Movement
    // --------------------------------

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Inner dot follows instantly
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;

      dot.classList.add("cursor-visible");
      outline.classList.add("cursor-visible");
    };

    // --------------------------------
    // Smooth Outer Cursor
    // --------------------------------

    const animate = () => {
      outlineX += (mouseX - outlineX) * 0.12;
      outlineY += (mouseY - outlineY) * 0.12;

      outline.style.left = `${outlineX}px`;
      outline.style.top = `${outlineY}px`;

      animationFrame = requestAnimationFrame(animate);
    };

    // --------------------------------
    // Magnetic Elements
    // --------------------------------

    const handleMouseOver = (e) => {
      const magneticElement = e.target.closest(
        "a, button, [data-cursor='magnetic'], .magnetic",
      );

      if (!magneticElement) return;

      document.body.classList.add("cursor-hover");

      magneticElement.classList.add("magnetic-active");

      const rect = magneticElement.getBoundingClientRect();

      const elementX = rect.left + rect.width / 2;
      const elementY = rect.top + rect.height / 2;

      const moveX = (mouseX - elementX) * 0.18;
      const moveY = (mouseY - elementY) * 0.18;

      magneticElement.style.transform = `translate(${moveX}px, ${moveY}px)`;
    };

    const handleMouseOut = (e) => {
      const magneticElement = e.target.closest(
        "a, button, [data-cursor='magnetic'], .magnetic",
      );

      if (!magneticElement) return;

      document.body.classList.remove("cursor-hover");

      magneticElement.classList.remove("magnetic-active");

      magneticElement.style.transform = "";
    };

    // --------------------------------
    // Mouse Leave
    // --------------------------------

    const handleMouseLeave = () => {
      dot.classList.remove("cursor-visible");
      outline.classList.remove("cursor-visible");
    };

    const handleMouseEnter = () => {
      dot.classList.add("cursor-visible");
      outline.classList.add("cursor-visible");
    };

    window.addEventListener("mousemove", handleMouseMove);

    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);

    document.documentElement.addEventListener("mouseleave", handleMouseLeave);

    document.documentElement.addEventListener("mouseenter", handleMouseEnter);

    animationFrame = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);

      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);

      document.documentElement.removeEventListener(
        "mouseleave",
        handleMouseLeave,
      );

      document.documentElement.removeEventListener(
        "mouseenter",
        handleMouseEnter,
      );

      cancelAnimationFrame(animationFrame);

      document.body.classList.remove("cursor-hover");

      document.querySelectorAll(".magnetic-active").forEach((element) => {
        element.classList.remove("magnetic-active");
        element.style.transform = "";
      });
    };
  }, [dotRef, outlineRef]);
};

export default useCursor;
