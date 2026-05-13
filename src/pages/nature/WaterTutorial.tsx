import waterTutorial from "../../assets/water-8bitnoob.jpg";
import BackButton from "../../components/BackButton";

/**
 * @description Tutorial page for drawing various pixel art water
 */
const WaterTutorial = () => {
    return (
        <main className="bg-surface-a0 min-h-screen p-4 text-white space-y-4">
            <header className="w-full flex flex-row items-center">
                <BackButton />
                <h2 className="text-4xl text-center font-semibold flex-1">
                    Water Tutorial
                </h2>
            </header>
            <div className="flex justify-center">
                <img src={waterTutorial} alt="water-8bitnoob" className="responsive-image" />
            </div>
        </main>
    );
}

export default WaterTutorial;