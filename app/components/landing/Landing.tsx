import React, { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  Heart, MessageCircle, Share2, Bookmark, Play, MousePointerClick,
  Users, Upload, ArrowRight, ChevronRight, CheckCircle2, ShieldCheck,
  Zap, Link2, FolderHeart, Store, Sparkles, Video, MapPin, TrendingUp,
  Instagram, Youtube, Facebook, Pause, Volume2, Maximize2,
  Trophy, Award, Gem, Crown,Medal,   Star, Check, Lock, Target, X, User, Building,
  MoreVertical,ChevronLeft,
  Linkedin
} from "lucide-react";
import RoleSelectionModal from "./RoleSelectionModal";

import {
  Send,
  Folder,
  Wallet,
  PlaySquare,
  Building2,
} from "lucide-react";
import {
  FaHeart,
  FaPaperPlane,
  FaBookmark,
  FaRegClone,
  FaMoneyBillWave,
  FaStore,
  FaUsers,
  FaShieldAlt,
  FaPlayCircle,
  FaWallet,
  FaBuilding,
  FaPinterest,
} from "react-icons/fa";
import Link from "next/link";
import blogData from "@/data/blogData.json";
import './landing.css';
const heroImg = "/pics/wedding-hero.png";
const planningImg = "/pics/image1.png";
const marriedimg = "/pics/image2.png";
const vendorImg = "/pics/image3.png";
const videoImg = "/pics/wedding-video.jpg";
const wedzatlogo = "/icons/WedzatLogoMain.png";
const milestoneImg = "/pics/milestone.png";
const couple1 = "/pics/copule1.png";
const couple2 = "/pics/couple2.png";
const couple3 = "/pics/couple3.jpeg";
const couple4 = "/pics/couple4.jpg";
const photographerImg = "/pics/photographerimg.jpeg";
const makeupArtistImg = "/pics/makeupartistimg.jpg";
const decoratorImg = "/pics/decoratorimg.jpg";
const venueImg = "/pics/venueimg.jpg";
const trophybg = "/pics/trophy.png";
const secondImg = "/pics/secondimg.jpg";
const likeIcon = "/pics/likeicon.png";
const heartIcon = "/pics/hearticon.png";
const makeupLogo = "/pics/makeuplogo.jpeg";
const decorationLogo = "/pics/decorationlogo.jpeg";
const photographerLogo = "/pics/photographerlogo.jpeg";
const bannerphoto1 = "/pics/decorationbanner.jpeg";
const bannerphoto2 = "/pics/venuebanner.jpeg";
const bannerphoto3 = "/pics/photobanner.jpeg";
const bannerphoto4 = "/pics/photobanner2.jpeg";
const video2 ="/videos/v2.mp4";
const herovideo = "/videos/herovideo.mp4";
const avatars = [couple1, couple2, couple3, couple4];


const scrollCarousel = (
  ref: React.RefObject<HTMLDivElement | null>,
  direction: "left" | "right"
) => {
  if (!ref.current) return;

  const scrollAmount = 400;

  ref.current.scrollBy({
    left: direction === "right" ? scrollAmount : -scrollAmount,
    behavior: "smooth",
  });
};

const goToBlog = () => {};

const blogs = blogData.blogs.slice(0, 6);

const steps = [
  {
    title: "Watch",
    description: "Watch real\nwedding videos",
    icon: Play,
    bg: "bg-[#FFE7E7]",
    iconColor: "text-[#C71F25]",
  },
  {
    title: "Discover",
    description: "Spot vendors\nin videos",
    icon: MousePointerClick,
    bg: "bg-[#E7F0FF]",
    iconColor: "text-[#2563EB]",
  },
  {
    title: "Connect",
    description: "Chat & book\nvendors",
    icon: MessageCircle,
    bg: "bg-[#FFF4E7]",
    iconColor: "text-[#F97316]",
  },
  {
    title: "Plan",
    description: "Organize your\nwedding",
    icon: Upload,
    bg: "bg-[#E7FFE7]",
    iconColor: "text-[#22C55E]",
  },
  {
    title: "Celebrate",
    description: "Upload & earn",
    icon: Heart,
    bg: "bg-[#FFE7F4]",
    iconColor: "text-[#EC4899]",
  },
];

export default function Landing() {
  const router = useRouter();
  const handleExploreGuest = () => router.push("/home");
  const handleViewAllVendors =() =>router.push("/home/categories");
  const [showRoleSelection, setShowRoleSelection] = useState(false);

  const goToLogin = () => {
    setShowRoleSelection(true);
  };

  const handlePlanningCouple = () => {
    setShowRoleSelection(false);
    router.push("/articles?action=login&type=user");
  };

  const handleMarriedCouple = () => {
    setShowRoleSelection(false);
    router.push("/articles?action=login&type=user");
  };

  const handleVendor = () => {
    setShowRoleSelection(false);
    router.push("/articles?action=login&type=vendor");
  };

  const handleExplore = () => {
    setShowRoleSelection(false);
    router.push("/home");
  };

  const handleUserLogin = () => {
    router.push("/articles?action=login&type=user");
  };

  const handleVendorLogin = () => {
    router.push("/articles?action=login&type=vendor");
  };

  const handleGuestMode = () => {
    router.push("/home");
  };

  const handleVendorCategories = () => {
    router.push("/categories");
  };

  return (
    <>
    <div className="min-h-screen bg-background text-foreground">
      <Header
        goToLogin={goToLogin}
        onVendorLogin={handleVendorLogin}
        onGuestMode={handleGuestMode}
      />
      <WeddingBanner />
      <Hero
        goToLogin={goToLogin}
        onGuestMode={handleGuestMode}
        onVendorCategories={handleVendorCategories}
      />
      <ThreeAudiences
        goToLogin={goToLogin}
        onUserLogin={handleUserLogin}
        onVendorLogin={handleVendorLogin}
      />
      <HowItWorks />
      <Milestone goToLogin={goToLogin} />
      <ExtractVendors
        goToLogin={goToLogin}
        onVendorCategories={handleVendorCategories}
      />
      <BlogsSection goToLogin={goToLogin} />
      <RealStories goToLogin={goToLogin} />
      <MoreThanInspiration />
      <Community />
      <CtaBanner goToLogin={goToLogin} />
      <Footer goToLogin={goToLogin} />
    </div>

  {showRoleSelection && (
  <RoleSelectionModal
    onPlanningCouple={handlePlanningCouple}
    onMarriedCouple={handleMarriedCouple}
    onExplore={handleExplore}
    onVendor={handleVendor}
    onClose={() => setShowRoleSelection(false)}
  />
)}
    </>
  );
}


interface HeaderProps {
  goToLogin: () => void;
  onVendorLogin?: () => void;
  onGuestMode?: () => void;
}

function Header({ goToLogin, onVendorLogin, onGuestMode }: HeaderProps) {

    const router = useRouter();
  const handleNavClick = (label: string) => {
    if (label === "Blog") {
      router.push("/articles");
    }else if (label === "Pricing"){
      router.push("/subscription");
    } else if (label === "Wedding Planning"){
      router.push("/services#pricing");
    } else if (label === "Wedding Expert"){
      router.push("https://plan.wedzat.com/");
    } else {
      goToLogin();
    }
  };

  const handleExploreGuest = () => {
    onGuestMode?.() || router.push("/home");
  };

  const navItems = [
    { label: "For Couples" },
    { label: "For Married Couples" },
    { label: "Wedding Planning"},
    { label: "Wedding Expert"},
    { label: "Pricing" },
    { label: "Blog" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-[1400px] mx-auto px-3 sm:px-6">

        <div className="h-auto min-h-[64px] sm:h-[76px] flex flex-wrap items-center justify-between gap-y-2 py-2 sm:py-0">

          <div
            className="flex-shrink-0 cursor-pointer"
            onClick={goToLogin}
          >
             <img src="/icons/WedzatLogoMain.svg" alt="WEDZAT" className="h-8 md:h-12 object-contain" />
          </div>

         <nav className="hidden lg:flex flex-1 items-center gap-7 ml-8 min-w-0">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.label)}
                className="text-[15px] font-medium text-gray-700 hover:text-red-700 transition whitespace-nowrap"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-1 sm:gap-4 shrink-0">

            <button
              onClick={handleExploreGuest}
              className="h-9 sm:h-10 px-3 sm:px-6 rounded-lg border border-red-600 text-red-600 font-semibold text-xs sm:text-[15px] hover:bg-red-50 transition whitespace-nowrap flex-shrink-0"
            >
              Explore as Guest
            </button>
            
            <button
              onClick={goToLogin}
              className="h-9 sm:h-10 px-3 sm:px-6 rounded-lg bg-red-700 text-white font-semibold text-xs sm:text-[15px] hover:bg-red-800 transition whitespace-nowrap flex-shrink-0"
            >
              Sign Up
            </button>
            <p className="hidden sm:block flex-shrink-0">or</p>
            <button
              onClick={goToLogin}
              className="h-9 sm:h-10 px-3 sm:px-6 rounded-lg bg-red-700 text-white font-semibold text-xs sm:text-[15px] hover:bg-red-800 transition whitespace-nowrap flex-shrink-0"
            >
              Sign In
            </button>

          </div>

        </div>

      </div>
    </header>
  );
}

function WeddingBanner() {
  const slides = [
    {
      image: bannerphoto1,
      title: "Plan Your Dream Wedding",
      subtitle: "Discover Real Vendors & Real Weddings",
    },
    {
      image: bannerphoto2,
      title: "Find Perfect Wedding Venues",
      subtitle: "Browse thousands of verified venues",
    },
    {
      image: bannerphoto3,
      title: "Connect With Top Decorators",
      subtitle: "Bring your wedding vision to life",
    },
    {
      image: bannerphoto4,
      title: "Book Trusted Makeup Artists",
      subtitle: "See real bridal transformations",
    },
  ];

  const [active, setActive] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="wedzat-banner">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`banner-slide ${
            active === index ? "banner-active" : ""
          }`}
        >
          <img src={slide.image} alt="" />
        </div>
      ))}

      <div className="banner-overlay" />

      <div className="banner-content">
        <h1>{slides[active].title}</h1>
        <p>{slides[active].subtitle}</p>
      </div>
    </section>
  );
}

interface HeroProps {
  goToLogin: () => void;
  onGuestMode?: () => void;
  onVendorCategories?: () => void;
}

function Hero({ goToLogin, onGuestMode, onVendorCategories }: HeroProps) {
  const router = useRouter();

  const handleExploreGuest = () => {
    onGuestMode?.() || router.push("/home");
  };

  const handleViewAllVendors = () => {
    onVendorCategories?.() || router.push("/categories");
  };
   const vendors = [
    {
      n: "Photographer",
      s: "Pixel Studio",
      img: photographerImg,
      location: "Chennai",
      budget: "₹45K - ₹1.2L",
      mobile: "+91 98765 43210",
    },
    {
      n: "Makeup Artist",
      s: "Glow Artistry",
      img: makeupArtistImg,
      location: "Coimbatore",
      budget: "₹15K - ₹40K",
      mobile: "+91 91234 56789",
    },
    {
      n: "Decorator",
      s: "Dream Decor",
      img: decoratorImg,
      location: "Madurai",
      budget: "₹50K - ₹3L",
      mobile: "+91 99887 77665",
    },
    {
      n: "Venue",
      s: "Ocean Pearl",
      img: venueImg,
      location: "ECR, Chennai",
      budget: "₹2L - ₹8L",
      mobile: "+91 94444 55566",
    },
  ];
  return (
    <section className="bg-[#faf8f8] overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-14">

        <div className="grid grid-cols-1 lg:grid-cols-[52%_48%] items-center gap-10">

          {/* LEFT */}
          <div>

            <div className="inline-flex items-center rounded-full bg-[#fff1f1] border border-[#f4d7d7] px-5 py-3 text-sm font-medium text-[#c23a3a]">
              ✦ India's First Video-First Wedding Platform
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mt-6">
              Watch Real Weddings
              <br />
              <span className="text-[#c93737]">
                Discover Real Vendors 
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base sm:text-lg lg:text-[20px] leading-7 lg:leading-10 text-[#6b6b6b]">
              The video-first wedding platform where you watch real weddings,
              extract the exact vendors, save ideas, connect instantly,
              upload your memories and even earn.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">

              <button
                onClick={handleExploreGuest}
                className="bg-[#c92424] hover:bg-[#b61f1f] text-white px-8 py-3 rounded-2xl text-xl font-bold flex items-center gap-3 shadow-lg"
              >
                Sign Up now →
              </button>

              <button
                onClick={goToLogin}
                className="border-2 border-[#d84a4a] text-black bg-white px-8 py-3 rounded-2xl text-xl font-bold flex items-center gap-3"
              >
                Explore As Guest →
              </button>

            </div>

            <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4">

  <div className="flex -space-x-3 shrink-0">
    {avatars.map((avatar, i) => (
      <img
        key={i}
        src={avatar}
        alt=""
        className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-white object-cover"
      />
    ))}
  </div>

  <p className="text-sm sm:text-base lg:text-[18px] text-[#555] leading-6 sm:leading-7 max-w-full">
    Join <strong>100K+</strong> Couples and creators watching
    planning and earning on wedzat.
  </p>

</div>

          </div>

          {/* RIGHT */}
       <div className="relative flex flex-col items-center justify-center lg:translate-x-[80px]">

<div className="hidden sm:block absolute left-[20px] top-[20px] z-0 rotate-[-20deg]">
  <img
    src={secondImg}
    alt="Background Card"
    className="
      w-[240px]
      h-[470px]
      lg:w-[280px]
      lg:h-[520px]
      rounded-[24px]
      object-cover
      shadow-xl
    "
  />
</div>

  <div className="relative z-10 w-[240px] h-[520px] sm:w-[270px] sm:h-[570px] lg:w-[290px] lg:h-[600px] rounded-[36px] overflow-hidden border-[3px] border-white bg-black shadow-[0_30px_90px_rgba(0,0,0,0.18)]">

<video
  autoPlay
  muted
  loop
  playsInline
  className="absolute inset-0 h-full w-full object-cover"
>
  <source src={herovideo} type="video/mp4" />
</video>

<div className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-[#cf2e2e] text-white text-[10px] sm:text-xs px-3 py-2 rounded-lg font-semibold">
  Unlock Vendor 🔒
</div>

<div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 bg-gradient-to-t from-black/80 to-transparent">

  <div className="flex items-center gap-2 text-white">

    <div className="h-8 w-8 rounded-full overflow-hidden">
      <img
        src={couple1}
        alt=""
        className="w-full h-full object-cover"
      />
    </div>

    <span className="font-semibold">
      Gowtham
    </span>

    <button className="ml-auto bg-[#cf2e2e] px-3 py-1 rounded-full text-[10px] sm:text-xs font-semibold">
      Admire +
    </button>

  </div>

  <p className="mt-3 text-xs sm:text-sm text-white/90">
    Photography that feels like a memory....
  </p>

</div>

  </div>

  <div className="hidden md:block vendor-card absolute left-[-170px] top-[210px] z-20 w-[280px] rounded-[18px] bg-white px-0 py-0">
<div
  className="
    rounded-[10px]
    bg-white/90
    backdrop-blur-xl
    border
    border-white
    p-3
    shadow-[0_12px_30px_rgba(0,0,0,0.08)]
    h-[330px]
    overflow-hidden
    flex
    flex-col
  "
>

  {vendors.map((vendor) => (
    <div
  key={vendor.n}
  className="
  group
  flex
  items-center
  gap-1
  py-2
  px-1
  rounded-l
  border-b
  border-gray-100
  last:border-0
  cursor-pointer
  transition-all
  duration-300
  hover:bg-gradient-to-r
  hover:from-[#fff5f5]
  hover:to-white
  hover:shadow-md
  hover:scale-[1.02]
"
>
  <img
    src={vendor.img}
    alt={vendor.n}
 className="
  h-4
  w-4
  rounded-full
  object-cover
  flex-shrink-0
  transition-all
  duration-300
  group-hover:scale-110
  group-hover:ring-4
  group-hover:ring-[#B31B1E]/15
"
  />

  <div className="flex-1 min-w-0">

    <div className="flex items-center justify-between">
      <h4
  className="
    text-[12px]
    font-bold
    transition-colors
    duration-300
    group-hover:text-[#B31B1E]
  "
>
        {vendor.n}
      </h4>

     <span
  className="
    text-[4px]
    px-1
    py-1
    rounded-full
    bg-green-50
    text-green-700
    transition-all
    duration-300
    group-hover:bg-green-100
    group-hover:scale-110
  "
>
  ✓
</span>
    </div>

    <div className="text-[9px] text-gray-500 truncate">
      {vendor.s}
    </div>

    <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-[8px]">
      <span>📍 {vendor.location}</span>
      <span
  className="
    font-semibold
    transition-all
    duration-300
    group-hover:text-[#B31B1E]
  "
>
         {vendor.budget}
      </span>
      <span>📞 {vendor.mobile}</span>
    </div>

  </div>
</div>
  ))}
  
  <button
    onClick={goToLogin}
    className="
      mt-2
      w-full
      rounded-lg
      bg-[#B31B1E]
      py-2.5
      text-sm
      font-semibold
      text-white
      transition-all
      hover:bg-[#981518]"
  >
    View All Vendors
  </button>

</div>
  </div>

  <div className="md:hidden mt-6 w-full max-w-[320px]">
<div className="rounded-[18px] bg-white p-4 shadow-lg">

  <div className="space-y-3">

    <div className="flex items-center gap-3">
      <img
        src={makeupLogo}
        alt=""
        className="h-10 w-10 rounded-md object-cover"
      />
      <span className="text-sm font-semibold">
        Makeup Artist
      </span>
    </div>

    <div className="flex items-center gap-3">
      <img
        src={decorationLogo}
        alt=""
        className="h-10 w-10 rounded-md object-cover"
      />
      <span className="text-sm font-semibold">
        Decoration
      </span>
    </div>

    <div className="flex items-center gap-3">
      <img
        src={photographerLogo}
        alt=""
        className="h-10 w-10 rounded-md object-cover"
      />
      <span className="text-sm font-semibold">
        Photographers
      </span>
    </div>

  </div>

  <button onClick={handleViewAllVendors} className="mt-4 w-full rounded-lg bg-[#d62828] py-2.5 text-sm font-bold text-white">
    View All Vendors
  </button>

</div>

  </div>

  <div className="absolute top-2 right-2 sm:-top-8 sm:right-0 z-30 flex gap-1">

<img
  src={likeIcon}
  alt="Like"
  className="w-8 h-8 sm:w-12 sm:h-12 object-contain"
/>

<img
  src={heartIcon}
  alt="Heart"
  className="w-8 h-8 sm:w-12 sm:h-12 object-contain -ml-2 mt-1 sm:mt-2"
/>
  </div>

</div>

          
      </div>

      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="py-12 sm:py-20 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <h4
            className="text-2xl md:text-4xl font-bold text-black"
            style={{ fontFamily: "Georgia, serif" }}
          >
            How it Works
          </h4>

          <p className="mt-3 text-gray-600 text-lg">
            Your Stress-Free Wedding Plan in few Steps
          </p>
        </div>

        <div className="flex flex-wrap md:flex-nowrap items-start justify-center gap-4 md:gap-0">

          {steps.map((step, index) => (
            <React.Fragment key={step.title}>
              <div className="flex flex-col items-center text-center w-[140px] sm:w-[180px]">

                <div
                  className={`h-18 w-18 md:h-20 md:w-20 rounded-full flex items-center justify-center ${step.bg}`}
                >
                  <step.icon
                    className={`h-8 w-8 ${step.iconColor}`}
                    strokeWidth={2}
                  />
                </div>

                <h3
                  className="mt-6 text-2xl font-bold text-black"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  {step.title}
                </h3>

                <p className="mt-3 text-gray-500 text-sm leading-7 whitespace-pre-line">
                  {step.description}
                </p>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden md:flex items-center justify-center px-6 pt-16">
                  <span className="text-red-500 text-4xl font-light">
                    →
                  </span>
                </div>
              )}
            </React.Fragment>
          ))}

        </div>
      </div>
    </section>
  );
}

interface ThreeAudiencesProps {
  goToLogin: () => void;
  onUserLogin?: () => void;
  onVendorLogin?: () => void;
}

function ThreeAudiences({ goToLogin, onUserLogin, onVendorLogin }: ThreeAudiencesProps) {
  const router = useRouter();

  const audiences = [
    {
      title: "Planning your Dream Wedding ?",
      img: planningImg,
      bg: "bg-[#F8EAEA]",
      button: "Start Planning",
      buttonColor: "bg-[#C71F25]",
      action: "user",
      points: [
        "Watch real couples for ideas",
        "Extract and connect with vendors",
        "Save your favorite looks and moments",
        "Build your wedding collection",
      ],
    },
    {
      title: "Already Married? Turn your memories into earnings",
      img: marriedimg,
      bg: "bg-[#F6E7BE]",
      button: "Become a creator",
      buttonColor: "bg-[#C71F25]",
      action: "user",
      points: [
        "Upload your wedding videos",
        "Tag your vendors",
        "Get Rs.250 welcome reward",
        "Unlock Monetization",
        "Earn from views and vendor unlocks.",
      ],
    },
    {
      title: "Grow your wedding business with real visibility",
      img: vendorImg,
      bg: "bg-[#E9D8F7]",
      button: "Join as Vendor",
      buttonColor: "bg-[#C71F25]",
      action: "vendor",
      points: [
        "Get discovered through real wedding videos",
        "Showcase your work",
        "Receive quality leads",
        "Grow with Premium Visibility",
      ],
    },
  ];

  const handleCardButton = (action?: string) => {
    if (action === "user") {
      onUserLogin?.() || router.push("/articles?action=login&type=user");
    } else if (action === "vendor") {
      onVendorLogin?.() || router.push("/articles?action=login&type=vendor");
    } else {
      goToLogin();
    }
  };

  return (
    <section className="py-10">
      <h2 className="mt-3 mb-8 text-center text-xs tracking-[0.50em] text-gray-500 uppercase">
  Choose your Path
</h2>
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-3 gap-4">

          {audiences.map((card, index) => (
            <div
              key={index}
              className={`
                group
  relative
  overflow-hidden
  rounded-[18px]
  ${card.bg}
  h-auto
  lg:h-[380px]
  border
  border-gray-200
  transition-all
  duration-500
  hover:-translate-y-3
  hover:shadow-2xl
  hover:border-[#C71F25]/30
              `}
            >
              <div
  className="
    absolute
    inset-0
    opacity-0
    group-hover:opacity-100
    transition-opacity
    duration-500
    bg-gradient-to-br
    from-white/20
    via-transparent
    to-transparent
    pointer-events-none
    z-20
  "
/>

              <div className="lg:hidden relative w-full h-[200px] sm:h-[240px]">
                <img
                  src={card.img}
                  alt={card.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              <div className="relative z-10 lg:h-full p-6 sm:p-7 flex flex-col">

                <div className="w-full lg:w-[58%]">

                  <h3
                    className="
    text-[18px]
    font-bold
    text-[#222]
    leading-[1.35]
    transition-colors
    duration-300
    group-hover:text-[#C71F25]
  "
                    style={{
                      fontFamily: "Libre Baskerville, serif",
                    }}
                  >
                    {card.title}
                  </h3>

                  <ul className="mt-5 sm:mt-7 space-y-3 sm:space-y-4">
                    {card.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-[12px] text-[#444] leading-5"
                      >
                        <span
  className="
    text-[#444]
    mt-[2px]
    transition-transform
    duration-300
    group-hover:translate-x-1
  "
>
                          ✓
                        </span>

                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                </div>

                <div className="mt-6 lg:mt-auto">
                  <button
                    onClick={() => handleCardButton(card.action)}
                    className={`
  ${card.buttonColor}
  text-white
  px-5
  py-3
  rounded-lg
  text-[13px]
  font-semibold
  flex
  items-center
  gap-2
  transition-all
  duration-300
  hover:shadow-lg
  hover:scale-105
`}
                  >
                    {card.button}
                    <span className="transition-transform duration-300 group-hover:translate-x-2">
  →
</span>
                  </button>
                </div>

              </div>

              <div
                className="
                  hidden
                  lg:block
                  absolute
                  top-0
                  right-0
                  h-full
                  w-[55%]
                "
              >
                <img
                  src={card.img}
                  alt={card.title}
                  className="
  h-full
  w-full
  object-cover
  transition-transform
  duration-700
  group-hover:scale-110
"
                />

                <div
                  className="
                    absolute
                    inset-0
                    bg-gradient-to-r
                    from-transparent
                    via-transparent
                    to-transparent
                  "
                />
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

interface ExtractVendorsProps {
  goToLogin: () => void;
  onVendorCategories?: () => void;
}

function ExtractVendors({ goToLogin, onVendorCategories }: ExtractVendorsProps) {
  const router = useRouter();

  const handleViewAllVendors = () => {
    onVendorCategories?.() || router.push("/categories");
  };

  const vendors = [
    {
      n: "Photographer",
      s: "Pixel Studio",
      img: photographerImg,
      location: "Chennai",
      budget: "₹45K - ₹1.2L",
      mobile: "+91 98765 43210",
    },
    {
      n: "Makeup Artist",
      s: "Glow Artistry",
      img: makeupArtistImg,
      location: "Coimbatore",
      budget: "₹15K - ₹40K",
      mobile: "+91 91234 56789",
    },
    {
      n: "Decorator",
      s: "Dream Decor",
      img: decoratorImg,
      location: "Madurai",
      budget: "₹50K - ₹3L",
      mobile: "+91 99887 77665",
    },
    {
      n: "Venue",
      s: "Ocean Pearl",
      img: venueImg,
      location: "ECR, Chennai",
      budget: "₹2L - ₹8L",
      mobile: "+91 94444 55566",
    },
  ];

  const benefits = [
    {
      i: CheckCircle2,
      t: "Accurate Vendor Info",
      d: "Get exact vendor details from real weddings",
    },
    {
      i: ShieldCheck,
      t: "Verified & Trusted",
      d: "Only real vendors from actual events",
    },
    {
      i: Zap,
      t: "Quick & Easy",
      d: "Extract vendors in seconds",
    },
    {
      i: Link2,
      t: "Direct Connection",
      d: "Chat, call, or book directly with vendors",
    },
  ];

  return (
    <section className="relative overflow-hidden py-20 bg-gradient-to-br from-[#fff8f8] via-white to-[#fff4f4]">
      <div className="absolute top-0 left-0 h-[400px] w-[400px] rounded-full bg-[#B31B1E]/5 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-[350px] w-[350px] rounded-full bg-[#B31B1E]/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-6 relative z-10">

        <div className="text-center">
          <h2
            className="text-3xl md:text-5xl font-bold tracking-tight"
            style={{ fontFamily: "Libre Baskerville, serif" }}
          >
            Extract Vendors From Any Wedding Video
          </h2>

          <p className="mt-4 text-base text-gray-600 max-w-2xl mx-auto">
            One click and instantly discover the photographers,
            decorators, makeup artists, venues and every vendor
            behind the celebration.
          </p>

          <div className="mt-6 flex justify-center">
            <div className="h-1 w-24 rounded-full bg-gradient-to-r from-[#B31B1E] via-[#d64b4f] to-[#B31B1E]" />
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">

          <div
  onMouseMove={(e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty(
      "--x",
      `${e.clientX - rect.left}px`
    );
    e.currentTarget.style.setProperty(
      "--y",
      `${e.clientY - rect.top}px`
    );
  }}
  className="
    relative
    rounded-[24px]
    bg-white/90
    backdrop-blur-xl
    border
    border-white
    p-3
    shadow-[0_12px_30px_rgba(0,0,0,0.08)]
    overflow-hidden
    flex
    flex-col
    transition-all
    duration-500
    hover:shadow-[0_25px_60px_rgba(179,27,30,0.15)]

    before:absolute
    before:inset-0
    before:pointer-events-none
    before:bg-[radial-gradient(circle_at_var(--x)_var(--y),rgba(179,27,30,0.08),transparent_220px)]
  "
>
<video
  className="
    h-[220px]
    sm:h-[320px]
    lg:h-[420px]
    w-full
    object-cover
    rounded-[28px]
    shadow-[0_20px_60px_rgba(0,0,0,0.12)]
    transition-all
    duration-700
    hover:-translate-y-3
    hover:scale-[1.02]
    hover:shadow-[0_35px_80px_rgba(179,27,30,0.25)]
  "
  autoPlay
  muted
  loop
  playsInline
  preload="auto"
>
  <source src={video2} type="video/mp4" />
</video>

          </div>

<div
  className="
    rounded-[24px]
    bg-white/90
    backdrop-blur-xl
    border
    border-white
    p-3
    shadow-[0_12px_30px_rgba(0,0,0,0.08)]
    h-auto
    lg:h-[430px]
    overflow-hidden
    flex
    flex-col
  "
>

  {vendors.map((vendor) => (
    <div
  key={vendor.n}
  className="
  group
  flex
  items-center
  gap-4
  py-4
  px-2
  rounded-xl
  border-b
  border-gray-100
  last:border-0
  cursor-pointer
  transition-all
  duration-300
  hover:bg-gradient-to-r
  hover:from-[#fff5f5]
  hover:to-white
  hover:shadow-md
  hover:scale-[1.02]
"
>
  <img
    src={vendor.img}
    alt={vendor.n}
 className="
  h-12
  w-12
  rounded-full
  object-cover
  flex-shrink-0
  transition-all
  duration-300
  group-hover:scale-110
  group-hover:ring-4
  group-hover:ring-[#B31B1E]/15
"
  />

  <div className="flex-1 min-w-0">

    <div className="flex items-center justify-between">
      <h4
  className="
    text-[13px]
    font-bold
    transition-colors
    duration-300
    group-hover:text-[#B31B1E]
  "
>
        {vendor.n}
      </h4>

     <span
  className="
    text-[9px]
    px-2
    py-1
    rounded-full
    bg-green-50
    text-green-700
    transition-all
    duration-300
    group-hover:bg-green-100
    group-hover:scale-110
  "
>
  ✓
</span>
    </div>

    <div className="text-[10px] text-gray-500 truncate">
      {vendor.s}
    </div>

    <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-[10px]">
      <span>📍 {vendor.location}</span>
      <span
  className="
    font-semibold
    transition-all
    duration-300
    group-hover:text-[#B31B1E]
  "
>
         {vendor.budget}
      </span>
      <span>📞 {vendor.mobile}</span>
    </div>

  </div>
</div>
  ))}

  <button
    onClick={goToLogin}
    className="
      mt-2
      w-full
      rounded-lg
      bg-[#B31B1E]
      py-2.5
      text-sm
      font-semibold
      text-white
      transition-all
      hover:bg-[#981518]"
  >
    View All Vendors
  </button>

</div>

         <div className="space-y-5">
  {benefits.map((b) => (
    <div
      key={b.t}
      className="
        group
        relative
        overflow-hidden
        flex
        items-start
        gap-4
        rounded-[24px]
        bg-white
        p-5
        border
        border-transparent
        cursor-pointer
        shadow-[0_12px_30px_rgba(0,0,0,0.06)]
        transition-all
        duration-500
        hover:-translate-y-2
        hover:scale-[1.02]
        hover:border-[#B31B1E]/20
        hover:shadow-[0_20px_50px_rgba(179,27,30,0.15)]
      "
    >

      <div
        className="
          absolute
          inset-0
          opacity-0
          bg-gradient-to-r
          from-[#B31B1E]/5
          via-transparent
          to-[#B31B1E]/5
          transition-opacity
          duration-500
          group-hover:opacity-100
        "
      />

      <div
        className="
          relative
          flex
          h-12
          w-12
          shrink-0
          items-center
          justify-center
          rounded-2xl
          bg-[#B31B1E]/10
          text-[#B31B1E]
          transition-all
          duration-500
          group-hover:bg-[#B31B1E]
          group-hover:text-white
          group-hover:rotate-6
          group-hover:scale-110
        "
      >
        <b.i className="h-5 w-5" />
      </div>

      <div className="relative">

        <div
          className="
            text-sm
            font-bold
            transition-colors
            duration-300
            group-hover:text-[#B31B1E]
          "
        >
          {b.t}
        </div>

        <div
          className="
            mt-1
            text-xs
            text-muted-foreground
            transition-all
            duration-300
            group-hover:text-gray-700
          "
        >
          {b.d}
        </div>

      </div>

    </div>
  ))}
</div>

        </div>
      </div>
    </section>
  );
}

function BlogsSection({ goToLogin }: { goToLogin: () => void }) {
  const blogPosts = blogData.blogs.slice(0, 6);

  return (
     <section className="py-12 md:py-16 bg-white overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          <div className="space-y-8 md:space-y-14">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              {blogPosts.map((post, index) => (
                <div key={index} className="space-y-4 md:space-y-5 group">
                  <Link href={`/articles/${post.slug}`}>
                    <div className="relative h-[252px] md:h-[334px] rounded-xl overflow-hidden cursor-pointer shadow-lg group-hover:shadow-2xl group-hover:-translate-y-2 transition-all duration-300 mb-5 md:mb-6">
                      <Image src={post.image} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
                    </div>
                  </Link>
                  <div className="space-y-2 md:space-y-3">
                    <p className="text-xs md:text-sm text-black tracking-wider group-hover:text-[#B31B1E] transition-colors duration-300" style={{ fontFamily: 'Inter, sans-serif' }}>
                      {post.category}
                    </p>
                    <Link href={`/articles/${post.slug}`}>
                      <h3 
                        className="text-lg md:text-xl font-bold leading-6 md:leading-7 text-black cursor-pointer hover:text-[#B31B1E] transition-colors duration-300"
                        style={{ fontFamily: 'Libre Baskerville, serif' }}
                      >
                        {post.title}
                      </h3>
                    </Link>
                    <p className="text-xs md:text-sm leading-relaxed text-black" style={{ fontFamily: 'Inter, sans-serif' }}>
                      {post.excerpt}
                    </p>
                    <p className="text-[10px] md:text-xs font-light text-black" style={{ fontFamily: 'Inter, sans-serif' }}>
                      By {post.author} | {post.date} | {post.readTime}
                    </p>
                  </div>
                  <Link href={`/articles/${post.slug}`}>
                    <button className="inline-flex items-center gap-2 border-2 border-[#B31B1E] text-[#B31B1E] px-4 md:px-6 py-2 md:py-3 rounded text-xs md:text-sm font-bold hover:bg-[#B31B1E] hover:text-white transition-all duration-300 hover:shadow-lg hover:scale-105">
                      Read More
                      <ArrowRight size={12} className="md:w-3.5 md:h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 md:mt-14 bg-[#F2F2F2] rounded-lg md:rounded-xl p-5 md:p-8 flex flex-col md:flex-row items-center justify-between gap-4 shadow-lg mx-auto hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
            <div className="space-y-1 md:space-y-2 text-center md:text-left max-w-full">
              <h3 className="text-sm md:text-xl font-medium text-black leading-snug group-hover:text-[#B31B1E] transition-colors duration-300" style={{ fontFamily: 'Inter, sans-serif' }}>
                Not Sure Where to Begin Your Wedding Planning?
              </h3>
              <p className="text-xs md:text-sm text-black" style={{ fontFamily: 'Inter, sans-serif' }}>
                Wedzat brings ideas, vendors, and inspiration together for you.
              </p>
            </div>
            <button 
              onClick={goToLogin}
              className="bg-[#0C293B] text-white px-6 md:px-8 py-2.5 md:py-4 rounded-md md:rounded-xl font-semibold text-xs md:text-lg hover:bg-[#1a3d52] transition-all duration-300 whitespace-nowrap hover:shadow-lg hover:scale-105"
            >
              Discover Now
            </button>
          </div>
        </div>
      </section>
  );
}

function RealStories({ goToLogin }: { goToLogin: () => void }){
  const trendingScrollRef = React.useRef<HTMLDivElement | null>(null);

  return (
    <section className="py-12 md:py-16 bg-white overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <h2
          className="text-xl md:text-[32px] font-bold text-center md:text-left tracking-wider text-black mb-6 md:mb-10"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          Trending Wedding Stories: Curated by Wedzat
        </h2>

        <div className="relative">
          <div
            ref={trendingScrollRef}
            className="flex gap-2 md:gap-3 overflow-x-auto pb-4 scrollbar-hide scroll-smooth"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {blogs.map((blog, index) => (
              <div
                key={index}
                onClick={goToLogin}
                className="flex-shrink-0 cursor-pointer"
              >
                <div className="relative w-[300px] md:w-[380px] h-[260px] md:h-[340px] rounded-xl md:rounded-2xl overflow-hidden shadow-xl group hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4 md:p-6">
                    <h3
                      className="text-white font-semibold text-base md:text-xl line-clamp-2 leading-tight"
                      style={{ fontFamily: "Inter, sans-serif" }}
                    >
                      {blog.title}
                    </h3>

                    <p
                      className="text-white/80 text-xs md:text-sm mt-1"
                      style={{ fontFamily: "Inter, sans-serif" }}
                    >
                      {blog.category}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-4 md:gap-8 mt-6 md:mt-8">
            <button
              onClick={() =>
                scrollCarousel(trendingScrollRef, "left")
              }
              className="w-8 h-8 md:w-10 md:h-10 bg-[#B31B1E] rounded-full flex items-center justify-center hover:bg-[#9a1719] transition-all"
            >
              <ChevronLeft className="text-white" size={18} />
            </button>

            <button
              onClick={() =>
                scrollCarousel(trendingScrollRef, "right")
              }
              className="w-8 h-8 md:w-10 md:h-10 bg-[#B31B1E] rounded-full flex items-center justify-center hover:bg-[#9a1719] transition-all"
            >
              <ChevronRight className="text-white" size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function MoreThanInspiration() {
  const items = [
    {
      icon: FaHeart,
      title: "Like & Follow",
      description: "Show love with likes and admiration",
      bg: "#fdeaea",
      color: "#ef4444",
    },
    {
      icon: FaPaperPlane,
      title: "Share",
      description: "Share videos with friends & family",
      bg: "#eaf8fa",
      color: "#2563eb",
    },
    {
      icon: FaBookmark,
      title: "Favorites",
      description: "Save your favourites videos & vendors",
      bg: "#fdf6df",
      color: "#d97706",
    },
    {
      icon: FaRegClone,
      title: "Collections",
      description: "Create collections for different events",
      bg: "#f6e9fb",
      color: "#a855f7",
    },
    {
      icon: FaMoneyBillWave,
      title: "Monetization",
      description: "Upload , earn and get rewarded",
      bg: "#e8faec",
      color: "#22c55e",
    },
    {
      icon: FaStore,
      title: "Vendor Store",
      description: "Vendor get their own professional profile",
      bg: "#f1ebff",
      color: "#7c3aed",
    },
  ];

  return (
    <section className="py-20 bg-[#fafafa]">
      <div className="max-w-7xl mx-auto px-6">

        <h2
          className="text-center text-[56px] font-bold text-black"
          style={{ fontFamily: "Georgia, serif" }}
        >
          More Than Just Inspiration
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10 mt-14">

          {items.map((item) => (
            <div key={item.title} className="text-center">

              <div
                className="w-20 h-20 rounded-full flex items-center justify-center mx-auto"
                style={{ backgroundColor: item.bg }}
              >
                <item.icon
                  size={30}
                  color={item.color}
                />
              </div>

              <h3
                className="mt-6 text-[20px] font-bold text-black"
                style={{ fontFamily: "Georgia, serif" }}
              >
                {item.title}
              </h3>

              <p className="mt-3 text-[15px] text-[#7a7a7a] leading-7">
                {item.description}
              </p>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

function Community() {
  const stats = [
    {
      icon: FaUsers,
      value: "100K+",
      label: "Happy Users",
      color: "#d97706",
    },
    {
      icon: FaShieldAlt,
      value: "500 +",
      label: "Trusted Vendors",
      color: "#0f766e",
    },
    {
      icon: FaPlayCircle,
      value: "25K+",
      label: "Wedding Videos",
      color: "#dc2626",
    },
    {
      icon: FaWallet,
      value: "5K+",
      label: "Creators Earning",
      color: "#166534",
    },
    {
      icon: FaBuilding,
      value: "50+",
      label: "Cities Covered",
      color: "#4f46e5",
    },
  ];

  return (
    <section className="pb-20 bg-[#fafafa]">
      <div className="max-w-6xl mx-auto px-6">

        <div className="bg-white rounded-[28px] border border-[#eadede] shadow-[0_10px_30px_rgba(0,0,0,0.08)] p-8">

          <div className="grid md:grid-cols-5">

            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`flex items-center gap-4 px-6 ${
                  index !== stats.length - 1
                    ? "border-r border-gray-200"
                    : ""
                }`}
              >
                <div className="w-14 h-14 rounded-full bg-[#f5f5f5] flex items-center justify-center">
                  <stat.icon
                    size={24}
                    color={stat.color}
                  />
                </div>

                <div>
                  <div className="text-[22px] font-extrabold text-black">
                    {stat.value}
                  </div>

                  <div className="text-[15px] text-[#444]">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}

function CtaBanner({ goToLogin }: { goToLogin: () => void }) {
  return (
    <section className="bg-[#f7dede] py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-8">

        <div className="grid lg:grid-cols-2 items-center gap-16">

          <div>

            <h2
              className="text-[48px] lg:text-[64px] font-bold text-black leading-[1.15]"
              style={{ fontFamily: "Libre Baskerville, serif" }}
            >
              Your Wedding Journey
              <br />
              Starts Here
            </h2>

            <p className="mt-6 text-[20px] text-black font-medium">
              Watch, Plan, Connect, Celebrate, Earn
            </p>

            <div className="mt-10 flex flex-wrap gap-5">

              <button
                onClick={goToLogin}
                className="
                  bg-[#c91f25]
                  text-white
                  px-10
                  py-4
                  rounded-xl
                  text-xl
                  font-semibold
                  flex
                  items-center
                  gap-3
                  hover:bg-[#b51b20]
                  transition
                "
              >
               Sign Up Now for Free
                <ArrowRight className="h-6 w-6" />
              </button>

            </div>

          </div>

          <div className="flex justify-center lg:justify-end">

            <div className="relative w-[260px] h-[300px] sm:w-[320px] sm:h-[370px]">

              <div className="absolute top-0 right-8 sm:right-12 w-[140px] h-[155px] sm:w-[170px] sm:h-[190px] bg-[#c91f25]" />
              <div className="absolute bottom-0 right-0 w-[140px] h-[155px] sm:w-[170px] sm:h-[190px] bg-[#c91f25]" />

              <div className="absolute inset-0 overflow-hidden rounded-[50px] bg-transparent">

                <div className="grid grid-cols-2 gap-3 h-full p-4">

                  <img
                    src={couple1}
                    alt=""
                    className="w-full h-full object-cover rounded-tl-[40px]"
                  />

                  <img
                    src={couple2}
                    alt=""
                    className="w-full h-full object-cover rounded-tr-[40px]"
                  />

                  <img
                    src={planningImg}
                    alt=""
                    className="w-full h-full object-cover rounded-bl-[40px]"
                  />

                  <img
                    src={marriedimg}
                    alt=""
                    className="w-full h-full object-cover rounded-br-[40px]"
                  />

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

function Footer({ goToLogin }: { goToLogin: () => void }) {
  const handleNavClick = () => {
    goToLogin();
  };

  const cols = [
    {
      t: "Quick Links",
      links: [
        { label: "About Us", href: "/home/login" },
        { label: "How it Works", href: "/home/login" },
        { label: "For Couples", href: "/home/login" },
        { label: "For Vendors", href: "/home/login" },
        { label: "Blog", href: "/home/login" },
      ]
    },
    {
      t: "Support",
      links: [
        { label: "Help Center", href: "/home/login" },
        { label: "Contact Us", href: "/home/login" },
        { label: "Privacy Policy", href: "/home/login" },
        { label: "Terms & Conditions", href: "/home/login" },
      ]
    },
    {
      t: "For Businesses",
      links: [
        { label: "Vendor Registration", href: "/home/login" },
        { label: "Advertise with Us", href: "/home/login" },
        { label: "Partnerships", href: "/home/login" },
      ]
    },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-5">
        <div className="md:col-span-2">
          <button onClick={goToLogin} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <img src={wedzatlogo} alt="Wedzat" className="h-12 w-auto" />
          </button>
          <p className="mt-4 max-w-xs text-sm opacity-80">The world's first video-first wedding platform. Watch real weddings, discover real vendors, plan better and earn more.</p>
        </div>
        {cols.map((col) => (
          <div key={col.t}>
            <div className="mb-4 text-sm font-bold">{col.t}</div>
            <ul className="space-y-2 text-sm opacity-80">
              {col.links.map((link) => (
                <li key={link.label}>
                  <button onClick={() => handleNavClick()} className="hover:text-primary cursor-pointer bg-transparent border-none text-left">
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <div className="mb-4 text-sm font-bold">Follow Us</div>
          <div className="flex gap-3">
            {[
              { Icon: Instagram, url: "https://www.instagram.com/wedzat_/" },
              { Icon: Youtube, url: "https://www.youtube.com/@Wedzat_2025" },
              { Icon: Facebook, url: "https://www.facebook.com/p/Wedzat-61573210923295/" },
              { Icon: Linkedin, url:"https://www.linkedin.com/company/wedzat/"},
              { Icon: FaPinterest, url:"https://in.pinterest.com/wedzat_/"}
            ].map(({ Icon, url }, k) => (
              <a key={k} href={url} target="_blank" rel="noopener noreferrer" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-primary transition-colors">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs opacity-70">© 2024 Wedzat. All rights reserved.</div>
    </footer>
  );
}

function Milestone({ goToLogin }: { goToLogin: () => void }) {
  const router = useRouter();

const BadgeIcon = ({
  Icon,
  color,
}: {
  Icon: any;
  color: string;
}) => (
  <div className="flex justify-center">
    <div
      className="w-14 h-14 rounded-full flex items-center justify-center border-2"
      style={{ borderColor: color }}
    >
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center"
        style={{ backgroundColor: color }}
      >
        <Icon
          size={18}
          color="white"
          strokeWidth={2.5}
        />
      </div>
    </div>
  </div>
);
 const MILESTONES = [
  {
    id: 1,
     icon: <BadgeIcon Icon={Award} color="#117A37" />,
    title: "1 Couple",
    reward: "₹250",
    bg: "bg-[#CDECC6]",
    text: "text-[#116530]",
    border: "border-[#7BC47F]",
  },
  {
    id: 2,
     icon: <BadgeIcon Icon={Medal} color="#173F97" />,
    title: "10 Couples",
    reward: "₹2500",
    bg: "bg-[#CFE5FF]",
    text: "text-[#163B8F]",
    border: "border-[#80AFFF]",
  },
  {
    id: 3,
    icon: <BadgeIcon Icon={Trophy} color="#F4B000" />,
    title: "100 Couple",
    reward: "₹25000",
    bg: "bg-[#FFF2BF]",
    text: "text-[#D69B00]",
    border: "border-[#FFD95A]",
  },
  {
    id: 4,
     icon: <BadgeIcon Icon={Gem} color="#6B1E91" />,
    title: "500 Couple",
    reward: "₹1,25,000",
    bg: "bg-[#E8D0F5]",
    text: "text-[#6B1E91]",
    border: "border-[#C68CFF]",
  },
  {
    id: 5,
     icon: <BadgeIcon Icon={Crown} color="#D83C72" />,
    title: "1000 Couple",
    reward: "₹2,50,000",
    bg: "bg-[#FFD8E1]",
    text: "text-[#D83C72]",
    border: "border-[#FF9FB8]",
  },
];

  const [currentStep, setCurrentStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [confetti, setConfetti] = useState<{ id: number; x: number; color: string; delay: number; size: number }[]>([]);

const handleStartJourney = () => {
  if (isAnimating) return;

  setCurrentStep(0);
  setShowCelebration(false);
  setConfetti([]);
  setIsAnimating(true);

  let step = 0;

  const interval = setInterval(() => {
    step++;

    setCurrentStep(step);

    if (step >= 5) {
      clearInterval(interval);
      setIsAnimating(false);

      setShowCelebration(true);

      const colors = [
        "#B31B1E",
        "#D85A7F",
        "#FFD700",
        "#FF6B6A",
        "#8B5CF6",
        "#00C2FF",
        "#00D084",
        "#FFFFFF",
      ];

      const burstOne = Array.from({ length: 250 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        color: colors[Math.floor(Math.random() * colors.length)],
        delay: Math.random() * 2,
        size: 4 + Math.random() * 14,
      }));

      setConfetti(burstOne);

      setTimeout(() => {
        const burstTwo = Array.from({ length: 180 }, (_, i) => ({
          id: i + 300,
          x: Math.random() * 100,
          color: colors[Math.floor(Math.random() * colors.length)],
          delay: Math.random() * 2,
          size: 5 + Math.random() * 12,
        }));

        setConfetti((prev) => [...prev, ...burstTwo]);
      }, 2000);

      setTimeout(() => {
        const burstThree = Array.from({ length: 120 }, (_, i) => ({
          id: i + 600,
          x: Math.random() * 100,
          color: colors[Math.floor(Math.random() * colors.length)],
          delay: Math.random() * 1.5,
          size: 6 + Math.random() * 10,
        }));

        setConfetti((prev) => [...prev, ...burstThree]);
      }, 4500);

      setTimeout(() => {
        setShowCelebration(false);
      }, 12000);

      setTimeout(() => {
        setConfetti([]);
      }, 15000);
    }
  }, 350);
};
  const handleReferNow = () => {
    goToLogin();
  };

  return (
    <section className="relative overflow-hidden bg-[#F8E8EB] py-16 md:py-24">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-gradient-to-br from-[#B31B1E]/30 to-[#D85A7F]/20 blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-gradient-to-br from-[#B31B1E]/20 to-[#8B5CF6]/20 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#B31B1E]/10 blur-3xl" />
      </div>

      {confetti.map((particle) => (
        <div
          key={particle.id}
          className="absolute pointer-events-none animate-confetti-fall"
          style={{
            left: `${particle.x}%`,
            top: '-20px',
            width: particle.size,
            height: particle.size,
            backgroundColor: particle.color,
            borderRadius: '80%',
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}

      <div className="relative z-10 mx-auto max-w-6xl px-4 md:px-6">
        <div className="text-center mb-14">

  <h2
    className="text-4xl md:text-5xl lg:text-6xl font-bold text-black"
    style={{ fontFamily: "Libre Baskerville, serif" }}
  >
    Refer married couples earn
    <br />
    without limits,
  </h2>

  <p className="mt-4 text-lg text-gray-700">
    Invite and onboard couples to unlock rewards.
  </p>

</div>

        <div className="mb-10">

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">

  {MILESTONES.map((milestone, index) => {

    const isAchieved = currentStep > index;
    const isCurrent = currentStep === index + 1 && isAnimating;

    return (
      <div
        key={milestone.id}
        className={`
          relative
          rounded-[24px]
          border
          ${milestone.bg}
          ${milestone.border}
          p-6
          text-center
          transition-all
          duration-500
          hover:-translate-y-2
          hover:shadow-xl
          ${isCurrent ? "animate-pulse scale-105" : ""}
          ${isAchieved ? "ring-4 ring-white" : ""}
          ${index === MILESTONES.length - 1 ? "col-span-2 md:col-span-1 w-1/2 mx-auto md:w-full md:mx-0" : ""}
        `}
      >

        <div className="mb-5 text-4xl">
          {milestone.icon}
        </div>

        <div className="text-base text-gray-700">
          {milestone.title}
        </div>

        <div
          className={`mt-2 text-3xl font-black ${milestone.text}`}
        >
          {milestone.reward}
        </div>

      </div>
    );
  })}
</div>

         <div className="mt-10 relative">

  <div className="h-2 rounded-full bg-gradient-to-r from-red-500 via-pink-500 to-fuchsia-500" />

  <div className="absolute inset-0 flex justify-between items-center px-2">

    {MILESTONES.map((_, index) => (
      <div
        key={index}
        className={`
          h-5 w-5 rounded-full border-2 border-white
          transition-all duration-300
          ${currentStep > index
            ? "bg-white scale-110"
            : "bg-[#F8E8EB]"
          }
        `}
      />
    ))}

  </div>

</div>
        </div>

        <div className="mt-14 flex justify-center">

  <div className="w-full max-w-3xl rounded-[28px] bg-white p-8 shadow-lg">

    <h3 className="text-center text-3xl font-bold text-black">
      Unlimited Earnings
    </h3>

    <p className="mt-2 text-center text-gray-600">
      Help Married Couple to onboard and complete their profile
    </p>

    <div className="mt-8 grid grid-cols-2 gap-4">

      <div className="rounded-xl bg-gray-100 p-5 text-center">
        <div className="text-sm text-gray-500">
          Reward Per Couple
        </div>

        <div className="text-3xl font-bold mt-1">
          ₹250
        </div>
      </div>

      <div className="rounded-xl bg-gray-100 p-5 text-center">
        <div className="text-sm text-gray-500">
          Maximum Rewards
        </div>

        <div className="text-3xl font-bold mt-1">
          ₹2,50,000
        </div>
      </div>

    </div>

  </div>

</div>

        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">

  <button
    onClick={handleStartJourney}
    disabled={isAnimating}
    className="rounded-xl bg-[#C81D25] px-8 py-4 font-bold text-white shadow-lg hover:scale-105 transition-all"
  >
    🚀 {isAnimating ? "Journey Running..." : "See Your Journey"}
  </button>

  <button
    onClick={handleReferNow}
    className="rounded-xl border-2 border-[#C81D25] px-8 py-4 font-bold text-[#C81D25] hover:bg-[#C81D25] hover:text-white transition-all"
  >
    Refer now →
  </button>

</div>
      </div>

      {showCelebration && (
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-50">
<div className="relative z-20 max-w-3xl mx-auto mt-8">

  <div className="rounded-3xl bg-white/95 backdrop-blur-md shadow-2xl border border-yellow-200 px-8 py-8 text-center">

    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-100 border border-yellow-300 text-yellow-800 text-sm font-semibold">
      👑 Highest Milestone Reached
    </div>

    <h2 className="mt-5 text-3xl md:text-5xl font-extrabold text-gray-900">
      Grand Reward Unlocked
    </h2>

    <div className="mt-4 text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500">
      ₹2,50,000
    </div>

    <p className="mt-5 text-gray-600 text-lg">
      Congratulations on reaching
      <span className="font-bold text-amber-600"> 1000 Couples </span>
      and unlocking the highest referral milestone.
    </p>

  </div>

</div>
</div>
      )}

      <style jsx>{`
  @keyframes confetti-fall {
    0% {
      transform: translateY(-50px) rotate(0deg) translateX(0);
      opacity: 1;
    }

    20% {
      transform: translateY(350px) rotate(180deg) translateX(-30px);
    }

    40% {
      transform: translateY(700px) rotate(360deg) translateX(30px);
    }

    60% {
      transform: translateY(1050px) rotate(540deg) translateX(-20px);
    }

    80% {
      transform: translateY(1400px) rotate(720deg) translateX(20px);
    }

    100% {
      transform: translateY(2000px) rotate(1080deg) translateX(-10px);
      opacity: 0;
    }
  }

  .animate-confetti-fall {
    animation: confetti-fall 10s linear forwards;
  }
`}</style>
    </section>
  );
}
