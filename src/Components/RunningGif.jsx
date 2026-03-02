import runningGif from "../assets/icons/rhino44.gif";
import grass from '../assets/icons/grass-green.webp'

export default function BottomRhino() {
  return (
    <div className="fixed bottom-0 left-0 w-full h-[150px] overflow-hidden z-50 hidden md:block">
         <img
        src={grass}
        alt="running rhino"
        className="absolute bottom-0 w-full h-[50px] animate-run z-50"
      />
      {/* Rhino GIF */}
      <img
        src={runningGif}
        alt="runningrhino"
        className="absolute bottom-0 w-[1920px] h-[130px] animate-run"
      />
    </div>
  );
}
