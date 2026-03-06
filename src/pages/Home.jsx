import React from "react";
import Gallery from "../components/Gallery";
import Message from "../components/Message";
import OnlineClass from "../components/OnlineClass";
import AboutUs from "../components/AboutUs";
import MentorMessage from "../components/MentorMessage";
import Newsletter from "../components/Newsletter";

function Home() {
  return (
    <>
      <Gallery />
      <Message />
      <OnlineClass />
      <AboutUs />
      <MentorMessage />
      <Newsletter />
    </>
  );
}

export default Home;
