import { useEffect, useState } from "react";

function Home() {
  const headingText = "Hello Everyone, Welcome to website";
  const paraText =
    "“I’m a passionate web developer and graphic designer focused on creating modern, responsive, and visually engaging digital experiences. I enjoy transforming ideas into functional designs using clean code and creative visuals. Always eager to learn, collaborate, and deliver impactful freelance solutions.";

  const [heading, setHeading] = useState("");
  const [para, setPara] = useState("");
  const [hIndex, setHIndex] = useState(0);
  const [pIndex, setPIndex] = useState(0);

  // Heading typing
  useEffect(() => {
    if (hIndex < headingText.length) {
      const timer = setTimeout(() => {
        setHeading(prev => prev + headingText[hIndex]);
        setHIndex(hIndex + 1);
      }, 80);
      return () => clearTimeout(timer);
    }
  }, [hIndex]);

  // Paragraph typing
  useEffect(() => {
    if (hIndex === headingText.length && pIndex < paraText.length) {
      const timer = setTimeout(() => {
        setPara(prev => prev + paraText[pIndex]);
        setPIndex(pIndex + 1);
      }, 30);
      return () => clearTimeout(timer);
    }
  }, [pIndex, hIndex]);

  return (
    <section className="home">
      <div className="homeContent">
        <h1 className={`homeHd ${hIndex < headingText.length ? "typing" : ""}`}>
  {heading}
</h1>

        <p className="pHd typing-para">{para}</p>
      </div>
    </section>
  );
}

export default Home;
