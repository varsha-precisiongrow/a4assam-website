
import ProfileCard from "../GovernmentComponent/ProfileCard";
import { whoIsWhoData } from "../data/GovernerData";
import bgImage from "../../assets/bg-img/leaf_border.webp";
import { Helmet } from "react-helmet-async";

export default function WhoIsWho() {
  return (
    <>
        <Helmet>
          <title>Assam Government | Key Leaders List</title>
          <meta name="description" content="Explore all top officials and ministers in Assam. Get up-to-date info on who runs the state government today!" />
           <link rel="canonical" href="https://a4assam.com/governments/whoiswho" />
        </Helmet>

        <section className=" relative w-full min-h-screen" style={{backgroundImage: `url(${bgImage})` }}>

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 space-y-16">
              <h1 className="text-3xl font-bold text-center text-green-900">
                Who is Who – Government of Assam
              </h1>

              {whoIsWhoData.map((person, index) => (
                <ProfileCard
                  key={index}
                  person={person}
                  reverse={index % 2 !== 0}
                />
              ))}
            </div>
          </section>
    </>
  );
}
