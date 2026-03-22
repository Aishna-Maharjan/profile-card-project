import classes from './Card.module.css';

export default function Card(props){
    return <div className={classes.card}>{props.children}</div>;
}



// rafc for arrow function like ! for html