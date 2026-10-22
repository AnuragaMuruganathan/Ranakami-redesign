import Hero from "@/components/home/Hero";
import Story from "@/components/home/Story";
import Meaning from "@/components/home/Meaning";
import Homebase from "@/components/home/Homebase";
import Offerings from "@/components/home/Offerings";
import SanctuaryTeaser from "@/components/home/SanctuaryTeaser";
import Reviews from "@/components/home/Reviews";
import Journal from "@/components/home/Journal";
import Connect from "@/components/home/Connect";

export default function Home() {
  return (
    <>
      <Hero />
      <Story />
      <Meaning />
      <Homebase />
      <Offerings />
      <SanctuaryTeaser />
      <Reviews />
      <Journal />
      <Connect />
    </>
  );
}
