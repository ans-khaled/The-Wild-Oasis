import { useEffect, useRef } from "react";

export default function useOutSideClick(onCloseForm) {
  const ref = useRef();

  useEffect(
    function () {
      function handleClick(e) {
        if (ref.current && !ref.current.contains(e.target)) {
          onCloseForm?.();
        }
      }

      document.addEventListener("click", handleClick, true);

      return () => document.removeEventListener("click", handleClick, true);
    },
    [onCloseForm],
  );

  return ref;
}
