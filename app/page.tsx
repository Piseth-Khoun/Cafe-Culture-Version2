import Header from "../components/Header";
import Hero from "../components/Hero";
import Story from "../components/Story";
import Menu from "../components/Menu";
import Experience from "../components/Experience";
import Gallery from "../components/Gallery";
import Reviews from "../components/Reviews";
import Visit from "../components/Visit";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";
import { Root } from "../components/ui";

export default function Page() {
  return (
    <Root>
      <Header />
      <main>
        <Hero /><Story /><Menu /><Experience /><Gallery /><Reviews /><Visit /><Newsletter />
      </main>
      <Footer />
    </Root>
  );
}
