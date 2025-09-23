import { Link } from "react-router-dom";
import "./Home.css";
import backgroundimg from "../../assets/hehe.jpeg"

const Home = () => {
    return (
        <div className="home-container">
        <h1> Página Inicial Do Bel Valorant tlg </h1>
        <img src={backgroundimg} alt="hehe" />

        <a href="https://playvalorant.com/pt-br/?gclsrc=aw.ds&gad_source=1&gad_campaignid=10161918620&gclid=Cj0KCQjw58PGBhCkARIsADbDilzgUzy0JMPRQzeL0-1E_10JBJUX6zZzBdwnkUP8Uz-qqh5vxrp77noaAt7cEALw_wcB" target="blank">Clica aq se vc qr jogar isso ai</a>

        </div>
    );
};

export default Home;
