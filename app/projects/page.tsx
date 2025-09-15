import './projects.css'

// Array of Grid Item
const gridItems = [
  {
    className:"pre-purchase-2",
    footerText:"BardsBallad",
    backgroundPhoto:"https://tlcheah2.github.io/works/nintendo-switch-game-store/images/712x400_Gamestore_DoubleGold_PKMNMysteryDungeon_alt.png"
  }, 
  {
    className: "pre-purchase-1",
    footerText: "Pre-purchase ddddd",
    backgroundPhoto: "https://tlcheah2.github.io/works/nintendo-switch-game-store/images/712x400_ACNH_GameStoreHalf_v01.jpg"
  },
  {
    className: "featured-1",
    footerText: "DLC available now",
    backgroundPhoto:"https://tlcheah2.github.io/works/nintendo-switch-game-store/images/354x198_PSword_GameStoreQuarter_v01.jpg"
  },
  {
    className:"featured-2",
    footerText: "DLC available now",
    backgroundPhoto:"https://tlcheah2.github.io/works/nintendo-switch-game-store/images/354x198_PShield_GameStoreQuarter_v01.jpg"
  },
  {
    className: "featured-3",
    footerText: "Available now",
    backgroundPhoto: "https://tlcheah2.github.io/works/nintendo-switch-game-store/images/354x198_GameStoreQuarter_SnackWorld_v01.jpg"
  },
  {
    className:"featured-4",
    footerText:"DLC available now",
    backgroundPhoto: "https://tlcheah2.github.io/works/nintendo-switch-game-store/images/354x198_LM3_GameStoreQuarter_v02.jpg"
  },
  {
    className: "featured-5",
    footerText:"Available now", 
    backgroundPhoto:"https://tlcheah2.github.io/works/nintendo-switch-game-store/images/354x198_FTN2_GameStoreQuarter_v02.jpg"
  },
  {
    className: "featured-6",
    footerText: "Available now",
    backgroundPhoto:"https://tlcheah2.github.io/works/nintendo-switch-game-store/images/354x198_TMS_GameStoreQuarter_v02.jpg"
  },
  {
    className:"featured-7",
    footerText:"DLC Available now",
    backgroundPhoto:"https://tlcheah2.github.io/works/nintendo-switch-game-store/images/354x198_Smash_GameStoreQuarter_v02.jpg"
  },
  {
    className:"featured-8",
    footerText:"Available now",
    backgroundPhoto:"https://tlcheah2.github.io/works/nintendo-switch-game-store/images/354x198_MarioSonic2020_GameStoreQuarter_v01.jpg" 
  }
];

// Array of Category
const gameCategories = [
  {
    className: "new-release",
    title: "New",
    boldTitleSpan: 'Releases',
    subtitle: "See the newest games for Nintendo Switch.",
    backgroundPhoto: "https://tlcheah2.github.io/works/nintendo-switch-game-store/images/1180x500_NewReleases_Switch_2_2020_v01.jpg"
  },
  {
    className: "bestseller",
    title: "Best Selling",
    boldTitleSpan: "Games",
    subtitle: "Find out which games are most popular with fans",
    backgroundPhoto: "https://tlcheah2.github.io/works/nintendo-switch-game-store/images/585x420_BestSellers_12_2019_CuratedListPromo_v02.jpg"
  },
  {
    className: "indie",
    title: "Indie",
    boldTitleSpan: "Games",
    subtitle: "Spotlight on some of the hottest indie games",
    backgroundPhoto: "https://tlcheah2.github.io/works/nintendo-switch-game-store/images/585x420_indie_CuratedListPromo_v02.jpg",
  },
  {
    className: "core-game",
    title: "Games for",
    boldTitleSpan: "Core Gamers",
    subtitle: "Up for a challenge? Try out these intense titles for experienced",
    backgroundPhoto: "https://tlcheah2.github.io/works/nintendo-switch-game-store/images/585x420_AC_CuratedListPromo_v01.jpg"
  },
  {
    className: "budget",
    title: "Nintendo and Switch Games",
    boldTitleSpan: "$9.99 and under",
    subtitle: "Got a Nintendo eShop Card? Make the most of it.",
    backgroundPhoto: "https://tlcheah2.github.io/works/nintendo-switch-game-store/images/585x420_999games2020_CuratedListPromo_v01.jpg"
  },
  {
    className: "racing",
    title: "Gotta go fast with",
    boldTitleSpan: "Sonic",
    subtitle: "Celebrate Sonic with the blue speedster's greatest hits!",
    backgroundPhoto:"https://tlcheah2.github.io/works/nintendo-switch-game-store/images/585x420_Template_CuratedListPromo_v02.jpg"
  },
  {
    className: "rpg",
    title:"Great Role-playing",
    boldTitleSpan:"Games",
    subtitle: "Epic quests await in these RPGs.",
    backgroundPhoto: "https://tlcheah2.github.io/works/nintendo-switch-game-store/images/585x420_RPGs_7_2019_CuratedListPromo_v01.jpg"
  },
  {
    className: "mario",
    title: "Jump for joy with",
    boldTitleSpan: "Super Mario",
    subtitle: "Speedrun through video game history with Mario's greatest hits!",
    backgroundPhoto: "https://tlcheah2.github.io/works/nintendo-switch-game-store/images/dspWLLXJS0vaqXej69iGZFORlSAGwYF1.jpg"
  },
  {
    className: "dlc",
    title: "Games with",
    boldTitleSpan: "DLC",
    subtitle: "Shop for games that have downloadable content (DLC).",
    backgroundPhoto: "https://tlcheah2.github.io/works/nintendo-switch-game-store/images/585x420_DLC_7_2019_CuratedListPromo_v01.jpg"
  },
  {
    className: "demo" ,
    title: "Games with",
    boldTitleSpan: "Demos",
    subtitle: "Try before you buy with games that offer free demos.",
    backgroundPhoto: "https://tlcheah2.github.io/works/nintendo-switch-game-store/images/585x420_Demos_7_2019_CuratedListPromo_v01.jpg"
  },
  {
    className: "creative" ,
    title: "Games to Spark",
    boldTitleSpan: "Creativity",
    subtitle: "Build worlds and break new ground at your own pace.",
    backgroundPhoto: "https://tlcheah2.github.io/works/nintendo-switch-game-store/images/585x420_CreativeGames_CuratedListPromo_v01.jpg"
  },
  {
    className: "all" ,
    title: "Nintendo Switch",
    boldTitleSpan: "Games",
    subtitle: "See the entire catalog of games available for Nintendo Switch.",
    backgroundPhoto: "https://tlcheah2.github.io/works/nintendo-switch-game-store/images/1440x420_MK8_CuratedLanding_v01.jpg"
  }
];

function GameCategory(props: any) {
  const { backgroundPhoto, className, title, boldTitleSpan, subtitle } = props;
    return (
      <div className={`grid-item-container game-category ${className}`}>
        <div className="grid-item" style={{backgroundImage: `url("${backgroundPhoto}")`}}>
        </div>
        <div className="content">
          <h2>{title}<br /><strong>{boldTitleSpan}</strong></h2>
          <p>{subtitle}</p>
        </div>
        
      </div>
    )
} 

function GridItem(props: any) {
  const { backgroundPhoto, className, footerText } = props;
  return (
    <div className={`grid-item-container ${className}`}>
      <div className="grid-item" style={{backgroundImage: `url("${backgroundPhoto}")`}}>
      </div>
      <p className="grid-item-footer-text">{footerText}</p>
   </div>
  )
} 

export default function ProjectsPage() {
  return (
    <div className="gallery-container w-full h-full overflow-y-auto">
      { gridItems.map((item, index) => <GridItem key={index} {...item} /> )}

      { gameCategories.map((category, index) => <GameCategory key={index} {...category} /> )}
    </div>
  )
}