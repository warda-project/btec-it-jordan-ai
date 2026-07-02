import NewsTicker from "../components/NewsTicker";
import AnimatedBackground from "../components/AnimatedBackground";
import Chat from "../components/Chat";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden text-white">

      <AnimatedBackground />

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-12">

        <div className="text-center mb-10">

          <h1 className="text-5xl font-extrabold text-cyan-400">
            BTEC Compass
          </h1>

          <p className="mt-4 text-xl text-gray-300">
            المرجع الذكي لطلاب ومعلمي تكنولوجيا المعلومات في الأردن
          </p>

        </div>
        <NewsTicker />
        <Chat />

      </div>

    </main>
  );
}