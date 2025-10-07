import React from 'react'
import { IoIosRemoveCircleOutline } from "react-icons/io";
import { CiCircleCheck } from "react-icons/ci";
import { FaRegEdit } from "react-icons/fa";

function Todo() {
    return (
        <div className='todo'>
            <div>Ben ilk todoyyum</div>
            <div>
                <IoIosRemoveCircleOutline className='icons' />
                <FaRegEdit className='icons' />
            </div>

        </div>
    )
}

export default Todo