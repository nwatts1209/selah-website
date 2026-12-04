import InkSmoke from "@/components/home/InkSmoke";
import GoldStream from "@/components/home/GoldStream";
import ScrollFx from "./ScrollFx";

// The shared v4 background layer for inner pages: gold smoke behind dark sections, the gold line, scroll effects.
export default function PageFx() {
  return (<><InkSmoke /><GoldStream /><ScrollFx /></>);
}
