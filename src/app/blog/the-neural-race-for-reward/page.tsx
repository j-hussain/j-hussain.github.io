import Link from "next/link";
import MobileNav from "../../components/mobile-nav";
import TopNav from "../../components/top-nav";
import Lagoon from "./lagoon";

const title = "The Neural Race for Reward";
const description =
    "A mathematical theory explaining and predicting why, when and how reward hacking emerges during learning.";

export const metadata = { title: `${title} · Jabir Hussain`, description };

export default function NeuralRaceForReward() {
    return (
        <>
            <TopNav />
            <MobileNav />
            <main className="mx-auto max-w-2xl px-6 py-32 font-geistSans">
                <Link href="/blog" className="text-sm underline underline-offset-4">
                    Blog
                </Link>
                <article className="mt-6">
                    <h1 className="mb-8 text-3xl">{title}</h1>
                    <figure>
                        <Lagoon />
                        <figcaption className="mt-4 italic">{description}</figcaption>
                    </figure>
                    <p className="mt-8 leading-relaxed text-foreground/80">
                        In CoastRunners, the intended goal was to finish the race quickly. The agent earned points by
                        hitting targets. It learned to circle a lagoon and collect the same three targets each time they
                        respawned. Each circuit added to its score without bringing it any closer to the finish.{" "}
                        <a
                            className="underline underline-offset-4"
                            href="https://openai.com/index/faulty-reward-functions/"
                        >
                            OpenAI’s original report
                        </a>
                    </p>
                </article>
            </main>
        </>
    );
}
