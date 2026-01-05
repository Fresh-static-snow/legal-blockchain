import { GlobeIcon } from "./GlobeIcon";

export const Header = () => {
  return (
    <header className="w-full">
      <div className="max-w-[1328px] mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo and Text */}
          <div className="flex items-center gap-3">
            <GlobeIcon width={31} height={31} />
            <h1 className="text-white text-lg leading-tight text-gradient-legal">
              Legal Blockchain <br />
              Commission
            </h1>
          </div>

          {/* Contact Button */}
          <a href="#contact-us"
            className="font-[Helvetica] text-[#5B6977] font-bold px-5 py-[10px] text-[18px] leading-[100%] rounded-2xl transition-opacity hover:opacity-90"
            style={{
              background: "linear-gradient(90deg, #FFFFFF 0%, #BDBFC3 100%)",
              boxShadow: "0px 0px 30px 0px #B8C9E9CC",
            }}
          >
            Contact us
          </a>
        </div>
      </div>
    </header>
  );
};

