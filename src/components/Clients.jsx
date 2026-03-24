import zapier from "../assets/zapier.png";
import spotify from "../assets/spotify.png";
import zoom from "../assets/zoom.png";
import slack from "../assets/slack.png";
import amazon from "../assets/amazon.png";
import adobe from "../assets/adobe.png";

export default function Clients() {
  return (
  <div className="bg-black border-t border-b border-blue-600 py-6">
  <div className="flex justify-center items-center gap-12 opacity-70">
    <img src={zapier} className="h-15" />
    <img src={spotify} className="h-15" />
    <img src={zoom} className="h-15" />
    <img src={slack} className="h-15" />
    <img src={amazon} className="h-15" />
    <img src={adobe} className="h-15" />
  </div>
</div>
  );
}