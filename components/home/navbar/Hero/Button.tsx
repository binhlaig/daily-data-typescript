"use client";

interface ButtonProps {
  text: string;
  className?: string;
  id?: string;
}

const Button = ({ text, className, id = "counter" }: ButtonProps) => {
  const handleClick = () => {
    const target = document.getElementById(id);
    if (!target) return;

    const offset = window.innerHeight * 0.15;
    const top =
      target.getBoundingClientRect().top + window.pageYOffset - offset;

    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`${className ?? ""}  relative z-20 cursor-pointer`}
    >
      <div className="px-4 py-4 rounded-lg bg-gray-200 flex justify-center items-center relative cursor-pointer overflow-hidden dark:bg-neutral-700">
        <div
          className="absolute -right-10 origin-center top-1/2 -translate-y-1/2 
        w-[120%] h-[120%] group-hover:size-10 group-hover:right-10
        rounded-full bg-white-50 transition-all duration-500"
        />
        <p
          className="uppercase md:text-lg text-black transition-all duration-500
        group-hover:text-green-100 group-hover:-translate-x-5 xl:translate-x-0 -translate-x-5 dark:text-white"
        >
          {text}
        </p>
        <div
          className="group-hover:bg-white size-10 rounded-full absolute right-10 top-1/2 
        -translate-y-1/2 flex justify-center items-center overflow-hidden dark:bg-white"
        >
          <img
            src="/images/arrow-down.svg"
            alt="arrow"
            className="size-5 xl:-translate-y-32 translate-y-0 animate-bounce group-hover:translate-y-0 transition-all duration-500"
          />
        </div>
      </div>
    </button>
  );
};

export default Button;
