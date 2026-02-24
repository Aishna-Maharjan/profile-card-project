import classess from './Footer.module.css';

function Footer(){
    const date=new Date();
    const currentYear=date.getFullYear();
    return <footer className={classess.footer}>Copyright {currentYear}</footer>
}

export default Footer;