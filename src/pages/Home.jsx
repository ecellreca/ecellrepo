import Hero from "../components/Hero";
import Events from "../components/Events";
import PhotoCarousel from "../components/PhotoCarousel";
import LoadingScreen from "../components/LoadingScreen";

export default function Home() {
  return (
    <LoadingScreen>
    <div>
      <Hero />
      <Events />
      <PhotoCarousel />
    </div>
    </LoadingScreen>
  );
}
