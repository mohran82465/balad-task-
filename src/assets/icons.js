import { FiCheck } from "react-icons/fi";
import { FiChevronRight } from "react-icons/fi";
import { FiChevronLeft } from "react-icons/fi";
import { FiX } from "react-icons/fi";
import { FaUsers } from "react-icons/fa";
import { FaMapMarkedAlt } from "react-icons/fa";
import { MdAccessTimeFilled } from "react-icons/md";
import { FaHome } from "react-icons/fa";
import { FaCalendarAlt } from "react-icons/fa";

const check = ()=>{
    return <FiCheck /> 
}
const rightArrow = ()=>{
    return <FiChevronRight /> 
}
const leftArrow = ()=>{
    return <FiChevronLeft /> 
}
const wrong = ()=>{
    return <FiX /> 
}
const people =() =>{
    return <FaUsers />
}
const map = ()=>{
    return <FaMapMarkedAlt />
}
const time = ()=>{
    return <MdAccessTimeFilled />
}
const home = ()=>{
    return <FaHome /> 
}
const calendar = ()=>{
    return <FaCalendarAlt />
}
export const icons = {
    check, 
    rightArrow, 
    leftArrow, 
    wrong,
    people,
    map,
    time, 
    home,
    calendar

}