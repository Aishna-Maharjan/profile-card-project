import { useState } from "react";

import classess from "./CardItem.module.css";
import Card from "./Card";

export default function CardItem({
  name,
  role,
  avatarImg,
  email,
  location,

  experience, //you can use props and use props.name,,, and soon
}) {
  const [showDetails, setShowDetails] = useState(false);
  const [buttonText, setButtonText] = useState("View More");

  function handleToggleDetails() {
    setShowDetails(!showDetails);
    setButtonText(buttonText==='View More'?'View Less':'View More');
  }

  return (
    <Card>
      <div className={classess.header}>
        <img className={classess.avatar} src={avatarImg} alt="profile avatar" />

        <div className={classess.userInfo}>
          <h2 className={classess.name}>{name}</h2>
          <p className={classess.role}>{role}</p>
        </div>
      </div>

      {showDetails &&<div className={classess.details}>
        <div className={classess.detailItem}>
          <span className={classess.label}>Email:</span>
          <span>{email}</span>
        </div>

        <div className={classess.detailItem}>
          <span className={classess.label}>Location</span>
          <span>{location}</span>
        </div>

        <div className={classess.detailItem}>
          <span className={classess.label}>Experience:</span>
          <span>{experience} Years</span>
        </div>
      </div>}
      <button className={classess.button} onClick={handleToggleDetails}>
        {buttonText}
      </button>
    </Card>
  );
}
