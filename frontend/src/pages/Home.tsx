import Hero from "../components/Hero";
import LiveData from "../components/LiveData";
import TravelStylePicker from "../components/TravelPicker";
import Features from "../components/Features";
import StartTravelAction from "../components/StartTravelAction";

const Home = () => {
	return (
		<div>
			<Hero />
			<LiveData />
			<TravelStylePicker />
			<Features />
			<StartTravelAction />
		</div>
	);
};

export default Home;
