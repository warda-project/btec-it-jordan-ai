export default function AnimatedBackground() {
  return (
    <>
      <div className="fixed inset-0 -z-20 bg-[#071426]" />

      <div className="fixed top-[-200px] left-[-150px] h-[450px] w-[450px] rounded-full bg-cyan-500/20 blur-[140px] animate-float -z-10" />


      <div
        className="fixed bottom-[-200px] right-[-150px] h-[450px] w-[450px] rounded-full bg-blue-600/20 blur-[140px] animate-pulse -z-10"
        style={{ animationDuration: "6s" }}
      />

      <div
        className="fixed top-1/3 left-1/2 h-[300px] w-[300px] rounded-full bg-sky-400/10 blur-[120px] animate-pulse -z-10"
        style={{ animationDuration: "10s" }}
      />
    </>
  );
}