import Header from "./Header.jsx"
import aboutImage from './about.png';

export  default function About(){
    return (
        <main className="aboutPageContainer">
        <img src="./about.png" />
        <section className="abautInfo">
        <h2>Don’t squeeze in a sedan when you could relax in a van.</h2>
        <p>Our mission is to enliven your road trip with the perfect travel van rental. Our vans are recertified before each trip to ensure your travel plans can go off without a hitch.
(Hitch costs extra 😉)</p>
        <p>Our team is full of vanlife enthusiasts who know firsthand the magic of touring the world on 4 wheels.</p>
        </section>
        <section className="aboutBtnBox">
        <p>Your destination is waiting.</p>
        <p>Your van is ready.</p>
        <button className="aboutBtn">Explore our vans</button>
        </section>
        </main>
    )
}