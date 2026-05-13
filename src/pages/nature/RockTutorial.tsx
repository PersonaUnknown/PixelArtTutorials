import YouTube from "react-youtube";
import rockTutorial from "../../assets/rock-moonfell-rpg.png";
import rockTutorialTwo from "../../assets/rock-mage-drop.jpg";
import BackButton from "../../components/BackButton";

/**
 * @description Tutorial page for drawing various pixel art rocks / rock formations
 */
const RockTutorial = () => {
    return (
        <main className="bg-surface-a0 min-h-screen p-4 text-white space-y-4">
            <header className="w-full flex flex-row items-center">
                <BackButton />
                <h2 className="text-4xl text-center font-semibold flex-1">
                    Rock Tutorial
                </h2>
            </header>
            <section className="flex justify-center">
                <div className="flex flex-col gap-4">
                    <YouTube videoId="NbYHlevpqYY" />
                    <img src={rockTutorial} alt="rock-moonfell-rpg" className="responsive-image" />
                    <img src={rockTutorialTwo} alt="rock-mage-drop" className="responsive-image" />
                </div>
            </section>
        </main>
    );
}

export default RockTutorial;