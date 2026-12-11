import { MdDensitySmall } from "react-icons/md";
import { MdFreeBreakfast } from "react-icons/md";
import { LuSoup } from "react-icons/lu";
import { CiBowlNoodles } from "react-icons/ci";
import { MdRestaurantMenu } from "react-icons/md";
import { GiFullPizza } from "react-icons/gi";
import { FaHamburger } from "react-icons/fa";
export const Categories=[
    {
        id:1,
        name:"ALL" ,
        image:<MdDensitySmall  className="text-green-500 h-[60px] w-[60px]  shadow-2xl transition-all duration-200 hover:bg-green-100" />
    },
     {
        id:2,
        name:"breakfast",
        image:<MdFreeBreakfast className="text-green-500 h-[60px] w-[60px] transition-all duration-200" />
    },
     {
        id:3,
        name:"soups",
        image:<LuSoup className="text-green-500 h-[60px] w-[60px]" />
    },
     {
        id:4,
        name:"pasta",
        image:<CiBowlNoodles className="text-green-500 h-[60px] w-[60px]"/>
    },
     {
        id:5,
        name:"main_course",
        image:<MdRestaurantMenu  className="text-green-500 h-[60px] w-[60px]"/>
    },
     {
        id:6,
        name:"pizza",
        image:<GiFullPizza className="text-green-500 h-[60px] w-[60px]" />
    },
     {
        id:7,
        name:"burger",
        image:<FaHamburger className="text-green-500 h-[60px] w-[60px]"/>
    },
] 