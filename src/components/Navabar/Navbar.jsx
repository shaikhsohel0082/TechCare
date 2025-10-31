import React, { useState } from "react";
import styles from "./Navbar.module.scss";
import logo from "src/assets/TestLogo.svg";
import docter from "src/assets/docter.png";
import setting from "src/assets/settings.png";
import dots from "src/assets/threeDots.png";
import overview from "src/assets/overview.svg";
import patients from "src/assets/Patients.svg";
import schedule from "src/assets/Schedule.svg";
import Message from "src/assets/Message.svg";
import Transactions from "src/assets/Transactions.svg";
const menuList = [
  {
    img: overview,
    title: "Overview",
  },
  {
    img: patients,
    title: "Patients",
  },
  {
    img: schedule,
    title: "Schedule",
  },
  {
    img: Message,
    title: "Message",
  },
  {
    img: Transactions,
    title: "Transactions",
  },
];
const Navbar = () => {
  
  const [activeMenu, setActiveMenu] = useState(1);
  return (
    <div className={`${styles.nav}`}>
      <div className={`${styles.left}`}>
        <div className={`${styles.logo}`}>
          <img src={logo} alt="logo" />
        </div>
      </div>
      <div className={`${styles.middle} `}>
        <ul className={`${styles.menu} mt-3`}>
          {menuList.map((menu, index) => (
            <li key={menu.title} onClick={()=>{
              // setActiveMenu(index)
            }}>
              <div
                className={`${styles.menuWrapper} ${
                  index === activeMenu ? styles.activeMenu : ""
                }`}
              >
                <img src={menu.img} alt={menu.title} className="me-2" />
                <span>{menu.title}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className={`${styles.right} d-flex align-items-center`}>
        <div className={`${styles.drLogo}`}>
          <img src={docter} alt="docter" />
        </div>
        <div className="ms-1">
          <span className={`${styles.drName}`}>Dr. Jose Simmons</span>
          <span className={`${styles.drDesignation}`}>
            General Practitioner
          </span>
        </div>
        <div className={`${styles.verticleLine} ms-2 me-2`}></div>
        <div className="d-flex align-items-center">
          <img
            src={setting}
            alt="settings"
            width={18}
            height={20}
            className={`${styles.setting}`}
          />
          <img src={dots} alt="dots" height={18} width={4} />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
