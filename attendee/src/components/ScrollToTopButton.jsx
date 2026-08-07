import { ArrowUp } from "lucide-react";

const ScrollUpButton = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top"
      title="Scroll to top"
      className="
        fixed
        bottom-6
        right-6
        z-50
        w-12
        h-12
        flex
        items-center
        justify-center
        rounded-full
        bg-blue-700
        text-white
        shadow-lg
        hover:bg-blue-800
        hover:scale-110
        transition-all
        duration-300
        cursor-pointer
      "
    >
      <ArrowUp size={24} strokeWidth={2.5} />
    </button>
  );
};

export default ScrollUpButton;
