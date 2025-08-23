import Banner from "./components/Banner";
import FeatureProduct from "./components/FeatureProduct";

export default function Home() {
  return (
    <div className="w-11/12 mx-auto">
      <Banner></Banner>
      <FeatureProduct></FeatureProduct>
    </div>
  );
}
