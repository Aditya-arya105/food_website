import { FaBorderAll } from "react-icons/fa";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import {TbSoup} from "react-icons/tb"
import { CiBowlNoodles } from "react-icons/ci";
import { MdOutlineFoodBank } from "react-icons/md";
import { GiFullPizza } from "react-icons/gi";
import { GiHamburger } from "react-icons/gi";
const Category=[
    {
        id:1,
        name:"All",
        image:<FaBorderAll className="w-[60px] h-[60px] text-green-600" />
    },
    {
        id:2,
        name:"Breakfast",
        image:<MdOutlineFreeBreakfast className="w-[60px] h-[60px] text-green-600" />
    },
    {
        id:3,
        name:"Soups",
        image:<TbSoup  className="w-[60px] h-[60px] text-green-600"/>
    },
    {
        id:4,
        name:"Pasta",
        image:<CiBowlNoodles className="w-[60px] h-[60px] text-green-600" />
    },
    {
        id:5,
        name:"main_course",
        image:<MdOutlineFoodBank  className="w-[60px] h-[60px] text-green-600"/>
    },
    {
        id:6,
        name:"Pizza",
        image:<GiFullPizza className="w-[60px] h-[60px] text-green-600" />
    },
    {
        id:7,
        name:"Burger",
        image:<GiHamburger  className="w-[60px] h-[60px] text-green-600"/>
    }
]

export default Category
