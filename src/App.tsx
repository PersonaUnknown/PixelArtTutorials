import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import './App.css'
import HomePage from "./pages/HomePage";
import CloudTutorial from "./pages/nature/CloudTutorial";
import MountainTutorial from "./pages/nature/MountainTutorial";
import RockTutorial from "./pages/nature/RockTutorial";
import TreeTutorial from "./pages/nature/TreeTutorial";
import WaterTutorial from "./pages/nature/WaterTutorial";

/**
 * @description Main app homepage consisting of various pixel art tutorials
 */
const App = () => {
  return (
    <Router>
			<Routes>
				<Route path="/" element={<HomePage />} />
				<Route path="/cloud" element={<CloudTutorial />} />
				<Route path="/mountain" element={<MountainTutorial />} />
				<Route path="/rocks" element={<RockTutorial />} />
        <Route path="/tree" element={<TreeTutorial />} />
				<Route path="/water" element={<WaterTutorial />} />
			</Routes>
		</Router>
  );
}

export default App;
