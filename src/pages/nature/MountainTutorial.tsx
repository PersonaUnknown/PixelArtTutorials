import mountainTutorial from "../../assets/mountain-slynyrd.gif";
import BackButton from "../../components/BackButton";

/**
 * @description Tutorial page for drawing various pixel art mountains
 */
const MountainTutorial = () => {
    return (
        <main className="bg-surface-a0 min-h-screen p-4 text-white space-y-4">
            <header className="w-full flex flex-row items-center">
                <BackButton />
                <h2 className="text-4xl text-center font-semibold flex-1">
                    Mountain Tutorial
                </h2>
            </header>
            <div className="flex justify-center">
                <img src={mountainTutorial} alt="mountain-slynyrd" className="responsive-image" />
            </div>
        </main>
    );
}

export default MountainTutorial;