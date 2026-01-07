import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { Menu } from "lucide-react";

const Header = () => {
  return (
    <div className="md:px-14">
      <div className=" flex items-center justify-center pt-10">
        <div className="flex items-center justify-between bg-white rounded-md shadow-md w-[400px] p-2 md:w-[900px]">
          <div className="pl-5">
            <h2 className="font-arteksReg text-[#874eb1] font-bold text-xl">
              Moodl.
            </h2>
          </div>
          <div className="md:flex items-center gap-7 hidden">
            {links.map((l) => (
              <Link
                key={l.title}
                href={"#"}
                className="text-[#874eb1] font-arteksReg font-bold text-[14.7px] relative after:block after:h-0.5 after:bg-[#874eb1] after:scale-x-0 after:origin-center after:transition-transform after:duration-300 hover:after:scale-x-100"
              >
                {l.title}
              </Link>
            ))}
          </div>

          <div className="flex gap-2 items-center font-arteksReg">
            <div className="md:block hidden">
              <Button className="relative group overflow-hidden h-8 shadow-none rounded-md w-20 text-sm bg-white text-[#874eb1] border-[1.5px] border-[#874eb1] hover:bg-white hover:text-white dark:bg-transparent">
                <div className="absolute  bg-[#874eb1] bottom-0 left-0 w-full h-0 transition-all duration-1000 ease-out group-hover:h-full hover:text-white z-0"></div>
                <div className="relative z-10 flex gap-2 items-center text-sm">
                  Login
                </div>
              </Button>
            </div>
            <Button className="relative group overflow-hidden shadow-none rounded-md h-8 w-20 text-sm bg-[#874eb1] text-white border-[1.5px] border-[#874eb1] hover:bg-[#874eb1]">
              <div className="absolute bottom-0 left-0 w-full h-0 bg-white transition-all duration-1000 ease-out group-hover:h-full z-0"></div>

              <div className="relative z-10 text-sm flex items-center justify-center group-hover:text-[#874eb1]">
                Signup
              </div>
            </Button>
            <div className="md:hidden pr-1">
              <Menu className="h-6 w-6 text-[#874eb1]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
const links = [
  {
    title: "About",
    link: "",
  },
  {
    title: "Blogs",
    link: "",
  },
  {
    title: "Moods",
    link: "",
  },
  {
    title: "Reviews",
    link: "",
  },
];
