
import '../styles/components.css';

import React, { useState } from "react";
import { Link } from 'react-router-dom';

import * as FaIcons from "react-icons/fa";
import * as AiIcons from "react-icons/ai";
//import SubMenu from "./SubMenu";

import { SidebarData } from '../../data/SidebarData.js';

function Sidebar() {

    const [ sidebar, setSidebar ] = useState(false);

    const showSidebar = () => setSidebar(!sidebar);

    return(
        <>
            <div className='sidebar-top'>

                <div className='nav-icon'>

                     <FaIcons.FaBars
                        onClick={showSidebar}
                        className={`${sidebar ? "hidden" : "block"}`}
                    />

                </div>
                
                {/* Ajouter un SVG de profil */}
            </div>
            <div className={`sidebar ${sidebar ? "sidebar--open" : "sidebar--closed"}`}>


                <div className='w-full'>

                    <div className='nav-icon'>

                    <AiIcons.AiOutlineClose
                        onClick={showSidebar}
                    />

                </div>
                

                {SidebarData.map((item, index) => (
                    <Link 
                        to={item.path} 
                        className="sidebar-element" 
                        key={index}
                        onClick={showSidebar}
                    >
                        {item.title}
                    </Link>
                ))}

                </div>

                
            </div>
        </>
    );
}
export default Sidebar;