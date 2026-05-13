import treeTutorialOne from "../../assets/tree-mark-mp.png";
import treeTutorialTwo from "../../assets/tree-mwaayk.webp";
import BackButton from "../../components/BackButton";

/**
 * @description Tutorial page for drawing various pixel art plants / trees
 */
const TreeTutorial = () => {
    return (
        <main className="bg-surface-a0 min-h-screen p-4 text-white space-y-4">
            <header className="w-full flex flex-row items-center">
                <BackButton />
                <h2 className="text-4xl text-center font-semibold flex-1">
                    Tree Tutorial
                </h2>
            </header>
            <section className="flex justify-center">
                <div className="flex flex-col gap-4">
                    <img src={treeTutorialOne} alt="tree-mark-mp" className="responsive-image" />
                    <img src={treeTutorialTwo} alt="tree-mwaayk" className="responsive-image" />
                </div>
            </section>
        </main>
    );
}

export default TreeTutorial;