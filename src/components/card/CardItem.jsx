import something from '../../assets/images/image.png';

import classess from "./CardItem.module.css";

export default function CardItem() {
  return (
    <div className={classess.card}>
      <div className={classess.header}>
        <img className={classess.avatar} src={something} alt="profile avatar" />

        <div className={classess.userInfo}>
          <h2 className={classess.name}>John Doe</h2>
          <p className={classess.role}>Frontend Developer</p>
        </div>
      </div>

      <div className={classess.details}>
        <div className={classess.detailItem}>
          <span className={classess.label}>Email:</span>
          <span>john@example.com</span>
        </div>

        <div className={classess.detailItem}>
          <span className={classess.label}>Location</span>
          <span>Kathmandu,Nepal</span>
        </div>

        <div className={classess.detailItem}>
          <span className={classess.label}>Experience:</span>
          <span>3 Years</span>
        </div>
      </div>

      <button className={classess.button}>View More</button>
    </div>
  );
}
