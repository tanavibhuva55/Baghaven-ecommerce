import React from "react";
import Hero from "./Hero";
import Categories from "./Categories";
import Featured from "./Featured";
import Deal from "./Deal";
import Testimonials from "./Testimonials";
import FeaturesStrip from "./FeaturesStrip";
import AllProducts from "./AllProducts";

function Home() {
    const isUserLoggedIn = localStorage.getItem("userLoggedIn") === "true" || localStorage.getItem("isAdminLoggedIn") === "true";

    return (
        <>
            <Hero />
            <Categories />
            {isUserLoggedIn && <AllProducts />}
            <Featured />
            <Deal />
            <Testimonials />

            <FeaturesStrip />
        </>
    );
}

export default Home;
