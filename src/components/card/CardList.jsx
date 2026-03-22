import CardItem from "./CardItem";
import classes from "./CardList.module.css";
import {cardData} from '../../data/card-data';

export default function CardList() {
  return (
    <div className={classes.listContainer}>
      {cardData.map((item) => {
        return (
          <CardItem
            key={item.id}
            name={item.name}
            avatarImg={item.avatarImg}
            role={item.role}
            email={item.email}
            location={item.location}
            experience={item.experience}
          />
        );
      })}
      ;
      {/* <CardItem
        name="John Doe"
        avatarImg={something}
        role="FrontEnd Developer"
        email="john@gmail.com"
        location="Ason"
        experience="4"
      />
      <CardItem
        name="Alice Smith"
        avatarImg={pic1}
        role="Senior Developer"
        email="alice@gmail.com"
        location="Paknajol"
        experience="5"
      />
      <CardItem
        name="Erwin Smith"
        avatarImg={pic2}
        role="FrontEnd Developer"
        email="erwin@gmail.com"
        location="Lagan"
        experience="2"
      />
      <CardItem
        name="Bob Johnson"
        avatarImg={pic3}
        role="BackEnd Developer"
        email="bob@gmail.com"
        location="Balaju"
        experience="3"
      /> */}
    </div>
  );
}
