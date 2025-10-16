import svgPaths from "./svg-i63dcxm3jc";
import imgPrimitiveImg from "figma:asset/f49f766e6923e0e11314a7601342aebbab43f76d.png";
import imgPrimitiveImg1 from "figma:asset/f2e0d0183a438e31fe7131ed2173548b7f21aea2.png";

function PrimitiveButton() {
  return (
    <div className="absolute bg-white box-border content-stretch flex gap-[6px] h-[29.352px] items-center justify-center left-[2.99px] px-[9.196px] py-[5.196px] rounded-[14px] top-[3.5px] w-[116.172px]" data-name="Primitive.button">
      <div aria-hidden="true" className="absolute border-[1.196px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <p className="font-['Urbanist:Medium',_sans-serif] font-medium leading-[20px] relative shrink-0 text-[14px] text-neutral-950 text-nowrap whitespace-pre">Overview</p>
    </div>
  );
}

function PrimitiveButton1() {
  return (
    <div className="absolute box-border content-stretch flex gap-[6px] h-[29.352px] items-center justify-center left-[119.16px] px-[9.196px] py-[5.196px] rounded-[14px] top-[3.5px] w-[116.172px]" data-name="Primitive.button">
      <div aria-hidden="true" className="absolute border-[1.196px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <p className="font-['Urbanist:Medium',_sans-serif] font-medium leading-[20px] relative shrink-0 text-[14px] text-neutral-950 text-nowrap whitespace-pre">Streaks</p>
    </div>
  );
}

function PrimitiveButton2() {
  return (
    <div className="absolute box-border content-stretch flex gap-[6px] h-[29.352px] items-center justify-center left-[235.34px] px-[9.196px] py-[5.196px] rounded-[14px] top-[3.5px] w-[116.172px]" data-name="Primitive.button">
      <div aria-hidden="true" className="absolute border-[1.196px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <p className="font-['Urbanist:Medium',_sans-serif] font-medium leading-[20px] relative shrink-0 text-[14px] text-neutral-950 text-nowrap whitespace-pre">{`Share & Earn`}</p>
    </div>
  );
}

function TabList() {
  return (
    <div className="bg-[#ececf0] h-[35.988px] relative rounded-[14px] shrink-0 w-[354.499px]" data-name="Tab List">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[35.988px] relative w-[354.499px]">
        <PrimitiveButton />
        <PrimitiveButton1 />
        <PrimitiveButton2 />
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="h-[28.006px] relative shrink-0 w-full" data-name="Heading 2">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[28px] left-[152.58px] text-[#101828] text-[20px] text-center text-nowrap top-[-0.8px] translate-x-[-50%] whitespace-pre">User #45728</p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[20px] left-[152.35px] text-[#4a5565] text-[14px] text-center text-nowrap top-[-0.8px] translate-x-[-50%] whitespace-pre">Explorer</p>
    </div>
  );
}

function Badge() {
  return (
    <div className="absolute bg-[#eceef2] h-[22.36px] left-[63.28px] rounded-[8px] top-0 w-[81.044px]" data-name="Badge">
      <div className="box-border content-stretch flex gap-[4px] h-[22.36px] items-center justify-center overflow-clip px-[9.196px] py-[3.196px] relative rounded-[inherit] w-[81.044px]">
        <p className="font-['Urbanist:Medium',_sans-serif] font-medium leading-[16px] relative shrink-0 text-[#030213] text-[12px] text-center text-nowrap whitespace-pre">Semi-Public</p>
      </div>
      <div aria-hidden="true" className="absolute border-[1.196px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Badge1() {
  return (
    <div className="absolute bg-green-100 h-[22.36px] left-[152.31px] rounded-[8px] top-0 w-[88.522px]" data-name="Badge">
      <div className="box-border content-stretch flex gap-[4px] h-[22.36px] items-center justify-center overflow-clip px-[9.196px] py-[3.196px] relative rounded-[inherit] w-[88.522px]">
        <p className="font-['Urbanist:Medium',_sans-serif] font-medium leading-[16px] relative shrink-0 text-[#016630] text-[12px] text-center text-nowrap whitespace-pre">7-day streak!</p>
      </div>
      <div aria-hidden="true" className="absolute border-[1.196px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container() {
  return (
    <div className="h-[22.36px] relative shrink-0 w-full" data-name="Container">
      <Badge />
      <Badge1 />
    </div>
  );
}

function Container1() {
  return (
    <div className="h-[74.351px] relative shrink-0 w-[304.134px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[1.717e_-5px] h-[74.351px] items-start relative w-[304.134px]">
        <Heading2 />
        <Paragraph />
        <Container />
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="absolute left-[111.87px] size-[15.984px] top-[8px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_131_2034)" id="Icon">
          <path d={svgPaths.p3b3e5100} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
          <path d={svgPaths.p119a1600} id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
        </g>
        <defs>
          <clipPath id="clip0_131_2034">
            <rect fill="white" height="15.9844" width="15.9844" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-white h-[31.988px] relative rounded-[8px] shrink-0 w-[304.134px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[1.196px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[31.988px] relative w-[304.134px]">
        <Icon />
        <p className="absolute font-['Urbanist:Medium',_sans-serif] font-medium leading-[20px] left-[141.82px] text-[14px] text-neutral-950 text-nowrap top-[5.18px] whitespace-pre">Settings</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col gap-[7.983px] h-[114.321px] items-start relative shrink-0 w-full" data-name="Container">
      <Container1 />
      <Button />
    </div>
  );
}

function Text() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-[94.953px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20.004px] relative w-[94.953px]">
        <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[20px] left-[47.5px] text-[#4a5565] text-[14px] text-center text-nowrap top-[-0.8px] translate-x-[-50%] whitespace-pre">Level 3 Explorer</p>
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-[76.725px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20.004px] relative w-[76.725px]">
        <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[20px] left-[38.5px] text-[#4a5565] text-[14px] text-center text-nowrap top-[-0.8px] translate-x-[-50%] whitespace-pre">750/1000 XP</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex h-[20.004px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Text />
      <Text1 />
    </div>
  );
}

function Container4() {
  return <div className="bg-[#ff6900] h-[7.983px] shrink-0 w-full" data-name="Container" />;
}

function PrimitiveDiv() {
  return (
    <div className="bg-[rgba(255,105,0,0.2)] box-border content-stretch flex flex-col h-[7.983px] items-start overflow-clip pr-[76.034px] py-0 relative rounded-[4.01477e+07px] shrink-0 w-full" data-name="Primitive.div">
      <Container4 />
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-col gap-[7.983px] h-[35.97px] items-start relative shrink-0 w-full" data-name="Container">
      <Container3 />
      <PrimitiveDiv />
    </div>
  );
}

function Container6() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.983px] h-[158.274px] items-start left-0 top-[95.98px] w-[304.134px]" data-name="Container">
      <Container2 />
      <Container5 />
    </div>
  );
}

function PrimitiveImg() {
  return (
    <div className="basis-0 grow h-[79.997px] min-h-px min-w-px relative shrink-0" data-name="Primitive.img">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid box-border inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgPrimitiveImg} />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[79.997px] w-full" />
    </div>
  );
}

function PrimitiveSpan() {
  return (
    <div className="absolute content-stretch flex items-start left-0 overflow-clip rounded-[4.01477e+07px] size-[79.997px] top-0" data-name="Primitive.span">
      <PrimitiveImg />
    </div>
  );
}

function Badge2() {
  return (
    <div className="absolute bg-[#ffedd4] h-[22.36px] left-[29.88px] rounded-[8px] top-[61.62px] w-[54.104px]" data-name="Badge">
      <div className="h-[22.36px] overflow-clip relative rounded-[inherit] w-[54.104px]">
        <p className="absolute font-['Urbanist:Medium',_sans-serif] font-medium leading-[16px] left-[9.18px] text-[#9f2d00] text-[12px] text-nowrap top-[2.18px] whitespace-pre">Level 3</p>
      </div>
      <div aria-hidden="true" className="absolute border-[1.196px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container7() {
  return (
    <div className="absolute left-[112.06px] size-[79.997px] top-0" data-name="Container">
      <PrimitiveSpan />
      <Badge2 />
    </div>
  );
}

function ProfilePage() {
  return (
    <div className="h-[254.255px] relative shrink-0 w-[304.134px]" data-name="ProfilePage">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[254.255px] relative w-[304.134px]">
        <Container6 />
        <Container7 />
      </div>
    </div>
  );
}

function Card() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col h-[304.62px] items-start left-0 pb-[1.196px] pl-[25.182px] pr-[1.196px] pt-[25.182px] rounded-[14px] top-0 w-[354.499px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-[1.196px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <ProfilePage />
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[15.984px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_131_1993)" id="Icon">
          <path d={svgPaths.p39bafa00} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
          <path d={svgPaths.p10112f00} id="Vector_2" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
          <path d={svgPaths.p39e8a880} id="Vector_3" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
          <path d={svgPaths.p33e73880} id="Vector_4" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
        </g>
        <defs>
          <clipPath id="clip0_131_1993">
            <rect fill="white" height="15.9844" width="15.9844" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text2() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-[88.671px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20.004px] relative w-[88.671px]">
        <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[20px] left-0 text-[#364153] text-[14px] text-nowrap top-[-0.8px] whitespace-pre">Profile Visibility</p>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-[320.137px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[7.983px] h-[20.004px] items-center relative w-[320.137px]">
        <Icon1 />
        <Text2 />
      </div>
    </div>
  );
}

function PrimitiveSpan1() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-[72.425px]" data-name="Primitive.span">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[8px] h-[20.004px] items-center overflow-clip relative rounded-[inherit] w-[72.425px]">
        <p className="font-['Urbanist:Regular',_sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-neutral-950 text-nowrap whitespace-pre">Semi-Public</p>
      </div>
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[15.984px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon" opacity="0.5">
          <path d={svgPaths.p24f56f00} id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
        </g>
      </svg>
    </div>
  );
}

function PrimitiveButton3() {
  return (
    <div className="bg-[#f3f3f5] h-[35.988px] relative rounded-[8px] shrink-0 w-[320.137px]" data-name="Primitive.button">
      <div aria-hidden="true" className="absolute border-[1.196px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[35.988px] items-center justify-between px-[13.18px] py-[1.196px] relative w-[320.137px]">
        <PrimitiveSpan1 />
        <Icon2 />
      </div>
    </div>
  );
}

function ProfilePage1() {
  return (
    <div className="content-stretch flex flex-col gap-[11.984px] h-[67.976px] items-start relative shrink-0 w-full" data-name="ProfilePage">
      <Container8 />
      <PrimitiveButton3 />
    </div>
  );
}

function ProfilePage2() {
  return (
    <div className="content-stretch flex h-[16.003px] items-start relative shrink-0 w-full" data-name="ProfilePage">
      <p className="basis-0 font-['Urbanist:Regular',_sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#6a7282] text-[12px]">Public profile but not on leaderboards</p>
    </div>
  );
}

function CardContent() {
  return (
    <div className="h-[131.932px] relative shrink-0 w-[352.106px]" data-name="CardContent">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[7.983px] h-[131.932px] items-start pb-0 pt-[15.984px] px-[15.984px] relative w-[352.106px]">
        <ProfilePage1 />
        <ProfilePage2 />
      </div>
    </div>
  );
}

function Card1() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col h-[134.325px] items-start left-0 p-[1.196px] rounded-[14px] top-[328.61px] w-[354.499px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-[1.196px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardContent />
    </div>
  );
}

function Icon3() {
  return (
    <div className="h-[19.985px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[53.71%_29.17%_8.34%_29.18%]" data-name="Vector">
        <div className="absolute inset-[-10.98%_-10%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 10">
            <path d={svgPaths.p2b61f3c8} id="Vector" stroke="var(--stroke-0, #FF6900)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66543" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[41.67%] left-1/4 right-1/4 top-[8.33%]" data-name="Vector">
        <div className="absolute inset-[-8.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
            <path d={svgPaths.p2361f00} id="Vector" stroke="var(--stroke-0, #FF6900)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66543" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="bg-[rgba(255,105,0,0.1)] relative rounded-[10px] shrink-0 size-[35.951px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-start pb-0 pt-[7.983px] px-[7.983px] relative size-[35.951px]">
        <Icon3 />
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[28.006px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Urbanist:SemiBold',_sans-serif] font-semibold leading-[28px] left-0 text-[#101828] text-[18px] text-nowrap top-[-0.61px] whitespace-pre">127</p>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[20px] left-0 text-[#4a5565] text-[14px] text-nowrap top-[-0.8px] whitespace-pre">Rewards Collected</p>
    </div>
  );
}

function Container10() {
  return (
    <div className="h-[48.009px] relative shrink-0 w-[114.452px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[1.717e_-5px] h-[48.009px] items-start relative w-[114.452px]">
        <Paragraph1 />
        <Paragraph2 />
      </div>
    </div>
  );
}

function ProfilePage3() {
  return (
    <div className="h-[48.009px] relative shrink-0 w-[320.137px]" data-name="ProfilePage">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[11.984px] h-[48.009px] items-center relative w-[320.137px]">
        <Container9 />
        <Container10 />
      </div>
    </div>
  );
}

function Card2() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col h-[90.373px] items-start left-0 pb-[1.196px] pl-[17.181px] pr-[1.196px] pt-[17.181px] rounded-[14px] top-0 w-[354.499px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-[1.196px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <ProfilePage3 />
    </div>
  );
}

function Icon4() {
  return (
    <div className="h-[19.985px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[29.17%_8.33%_45.83%_66.67%]" data-name="Vector">
        <div className="absolute inset-[-16.667%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 7">
            <path d="M1 1H5.9963V5.9963" id="Vector" stroke="var(--stroke-0, #00C950)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66543" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[29.17%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-10%_-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 11">
            <path d={svgPaths.pbaaef00} id="Vector" stroke="var(--stroke-0, #00C950)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66543" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="bg-[rgba(0,201,80,0.1)] relative rounded-[10px] shrink-0 size-[35.951px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-start pb-0 pt-[7.983px] px-[7.983px] relative size-[35.951px]">
        <Icon4 />
      </div>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="h-[28.006px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Urbanist:SemiBold',_sans-serif] font-semibold leading-[28px] left-0 text-[#101828] text-[18px] text-nowrap top-[-0.61px] whitespace-pre">$1,847</p>
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[20px] left-0 text-[#4a5565] text-[14px] text-nowrap top-[-0.8px] whitespace-pre">Total Value Earned</p>
    </div>
  );
}

function Container12() {
  return (
    <div className="h-[48.009px] relative shrink-0 w-[115.462px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[1.717e_-5px] h-[48.009px] items-start relative w-[115.462px]">
        <Paragraph3 />
        <Paragraph4 />
      </div>
    </div>
  );
}

function ProfilePage4() {
  return (
    <div className="h-[48.009px] relative shrink-0 w-[320.137px]" data-name="ProfilePage">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[11.984px] h-[48.009px] items-center relative w-[320.137px]">
        <Container11 />
        <Container12 />
      </div>
    </div>
  );
}

function Card3() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col h-[90.373px] items-start left-0 pb-[1.196px] pl-[17.181px] pr-[1.196px] pt-[17.181px] rounded-[14px] top-[106.36px] w-[354.499px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-[1.196px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <ProfilePage4 />
    </div>
  );
}

function Icon5() {
  return (
    <div className="h-[19.985px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[8.33%_16.67%]" data-name="Vector">
        <div className="absolute inset-[-5%_-6.25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 19">
            <path d={svgPaths.p631e770} id="Vector" stroke="var(--stroke-0, #2B7FFF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66543" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[29.17%_37.5%_45.83%_37.5%]" data-name="Vector">
        <div className="absolute inset-[-16.667%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 7">
            <path d={svgPaths.p87f0600} id="Vector" stroke="var(--stroke-0, #2B7FFF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66543" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="bg-[rgba(43,127,255,0.1)] relative rounded-[10px] shrink-0 size-[35.951px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-start pb-0 pt-[7.983px] px-[7.983px] relative size-[35.951px]">
        <Icon5 />
      </div>
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="h-[28.006px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Urbanist:SemiBold',_sans-serif] font-semibold leading-[28px] left-0 text-[#101828] text-[18px] text-nowrap top-[-0.61px] whitespace-pre">34</p>
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[20px] left-0 text-[#4a5565] text-[14px] text-nowrap top-[-0.8px] whitespace-pre">Locations Visited</p>
    </div>
  );
}

function Container14() {
  return (
    <div className="h-[48.009px] relative shrink-0 w-[101.627px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[1.717e_-5px] h-[48.009px] items-start relative w-[101.627px]">
        <Paragraph5 />
        <Paragraph6 />
      </div>
    </div>
  );
}

function ProfilePage5() {
  return (
    <div className="h-[48.009px] relative shrink-0 w-[320.137px]" data-name="ProfilePage">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[11.984px] h-[48.009px] items-center relative w-[320.137px]">
        <Container13 />
        <Container14 />
      </div>
    </div>
  );
}

function Card4() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col h-[90.373px] items-start left-0 pb-[1.196px] pl-[17.181px] pr-[1.196px] pt-[17.181px] rounded-[14px] top-[212.71px] w-[354.499px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-[1.196px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <ProfilePage5 />
    </div>
  );
}

function Icon6() {
  return (
    <div className="h-[19.985px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute bottom-3/4 left-[33.33%] right-[66.67%] top-[8.33%]" data-name="Vector">
        <div className="absolute inset-[-25%_-0.83px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 6">
            <path d="M1 1V4.33087" id="Vector" stroke="var(--stroke-0, #AD46FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66543" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-3/4 left-[66.67%] right-[33.33%] top-[8.33%]" data-name="Vector">
        <div className="absolute inset-[-25%_-0.83px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 6">
            <path d="M1 1V4.33087" id="Vector" stroke="var(--stroke-0, #AD46FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66543" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[16.67%_12.5%_8.33%_12.5%]" data-name="Vector">
        <div className="absolute inset-[-5.56%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 17">
            <path d={svgPaths.p190c8380} id="Vector" stroke="var(--stroke-0, #AD46FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66543" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[41.67%_12.5%_58.33%_12.5%]" data-name="Vector">
        <div className="absolute inset-[-0.83px_-5.56%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 2">
            <path d="M1 1H15.9889" id="Vector" stroke="var(--stroke-0, #AD46FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66543" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="bg-[rgba(173,70,255,0.1)] relative rounded-[10px] shrink-0 size-[35.951px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-start pb-0 pt-[7.983px] px-[7.983px] relative size-[35.951px]">
        <Icon6 />
      </div>
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="h-[28.006px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Urbanist:SemiBold',_sans-serif] font-semibold leading-[28px] left-0 text-[#101828] text-[18px] text-nowrap top-[-0.61px] whitespace-pre">89</p>
    </div>
  );
}

function Paragraph8() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[20px] left-0 text-[#4a5565] text-[14px] text-nowrap top-[-0.8px] whitespace-pre">Days Active</p>
    </div>
  );
}

function Container16() {
  return (
    <div className="h-[48.009px] relative shrink-0 w-[71.603px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[1.717e_-5px] h-[48.009px] items-start relative w-[71.603px]">
        <Paragraph7 />
        <Paragraph8 />
      </div>
    </div>
  );
}

function ProfilePage6() {
  return (
    <div className="h-[48.009px] relative shrink-0 w-[320.137px]" data-name="ProfilePage">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[11.984px] h-[48.009px] items-center relative w-[320.137px]">
        <Container15 />
        <Container16 />
      </div>
    </div>
  );
}

function Card5() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col h-[90.373px] items-start left-0 pb-[1.196px] pl-[17.181px] pr-[1.196px] pt-[17.181px] rounded-[14px] top-[319.07px] w-[354.499px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-[1.196px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <ProfilePage6 />
    </div>
  );
}

function ProfilePage7() {
  return (
    <div className="absolute h-[409.445px] left-0 top-[486.92px] w-[354.499px]" data-name="ProfilePage">
      <Card2 />
      <Card3 />
      <Card4 />
      <Card5 />
    </div>
  );
}

function Icon7() {
  return (
    <div className="absolute left-0 size-[15.984px] top-0" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p26d43600} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
          <path d="M11.9883 11.3223V5.99416" id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
          <path d="M8.65824 11.3223V3.33009" id="Vector_3" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
          <path d="M5.32814 11.3223V9.32425" id="Vector_4" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
        </g>
      </svg>
    </div>
  );
}

function CardTitle() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-[304.134px]" data-name="CardTitle">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[16.003px] relative w-[304.134px]">
        <Icon7 />
        <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] left-[23.97px] text-[16px] text-neutral-950 text-nowrap top-[-1.39px] whitespace-pre">{`Weekly Activity & Sweet Spots`}</p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="bg-gradient-to-t from-[#ff6900] h-0 relative rounded-tl-[6px] rounded-tr-[6px] shrink-0 to-[#ff8904] w-[36.605px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-0 w-[36.605px]" />
    </div>
  );
}

function Container18() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-[23.22px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16.003px] items-start relative w-[23.22px]">
        <p className="font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-nowrap whitespace-pre">Mon</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.983px] h-[23.986px] items-center left-0 top-[104px] w-[36.605px]" data-name="Container">
      <Container17 />
      <Container18 />
    </div>
  );
}

function Container20() {
  return (
    <div className="bg-gradient-to-t from-[#00c950] h-0 relative rounded-tl-[6px] rounded-tr-[6px] shrink-0 to-[#05df72] w-[36.605px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-0 w-[36.605px]" />
    </div>
  );
}

function Container21() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-[19.537px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16.003px] items-start relative w-[19.537px]">
        <p className="font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-nowrap whitespace-pre">Tue</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="bg-[#00c950] relative rounded-[4.01477e+07px] shrink-0 size-[7.983px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border size-[7.983px]" />
    </div>
  );
}

function Container23() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.983px] h-[35.951px] items-center left-[44.59px] top-[92.04px] w-[36.605px]" data-name="Container">
      <Container20 />
      <Container21 />
      <Container22 />
    </div>
  );
}

function Container24() {
  return (
    <div className="bg-gradient-to-t from-[#ff6900] h-0 relative rounded-tl-[6px] rounded-tr-[6px] shrink-0 to-[#ff8904] w-[36.605px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-0 w-[36.605px]" />
    </div>
  );
}

function Container25() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-[23.332px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16.003px] items-start relative w-[23.332px]">
        <p className="font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-nowrap whitespace-pre">Wed</p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.983px] h-[23.986px] items-center left-[89.18px] top-[104px] w-[36.605px]" data-name="Container">
      <Container24 />
      <Container25 />
    </div>
  );
}

function Container27() {
  return (
    <div className="bg-gradient-to-t from-[#00c950] h-0 relative rounded-tl-[6px] rounded-tr-[6px] shrink-0 to-[#05df72] w-[36.605px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-0 w-[36.605px]" />
    </div>
  );
}

function Container28() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-[20.172px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16.003px] items-start relative w-[20.172px]">
        <p className="font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-nowrap whitespace-pre">Thu</p>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="bg-[#00c950] relative rounded-[4.01477e+07px] shrink-0 size-[7.983px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border size-[7.983px]" />
    </div>
  );
}

function Container30() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.983px] h-[35.951px] items-center left-[133.76px] top-[92.04px] w-[36.605px]" data-name="Container">
      <Container27 />
      <Container28 />
      <Container29 />
    </div>
  );
}

function Container31() {
  return (
    <div className="bg-gradient-to-t from-[#ff6900] h-0 relative rounded-tl-[6px] rounded-tr-[6px] shrink-0 to-[#ff8904] w-[36.605px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-0 w-[36.605px]" />
    </div>
  );
}

function Container32() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-[12.021px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16.003px] items-start relative w-[12.021px]">
        <p className="font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-nowrap whitespace-pre">Fri</p>
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.983px] h-[23.986px] items-center left-[178.35px] top-[104px] w-[36.605px]" data-name="Container">
      <Container31 />
      <Container32 />
    </div>
  );
}

function Container34() {
  return (
    <div className="bg-gradient-to-t from-[#00c950] h-0 relative rounded-tl-[6px] rounded-tr-[6px] shrink-0 to-[#05df72] w-[36.605px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-0 w-[36.605px]" />
    </div>
  );
}

function Container35() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-[18.34px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16.003px] items-start relative w-[18.34px]">
        <p className="font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-nowrap whitespace-pre">Sat</p>
      </div>
    </div>
  );
}

function Container36() {
  return (
    <div className="bg-[#00c950] relative rounded-[4.01477e+07px] shrink-0 size-[7.983px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border size-[7.983px]" />
    </div>
  );
}

function Container37() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.983px] h-[35.951px] items-center left-[222.94px] top-[92.04px] w-[36.605px]" data-name="Container">
      <Container34 />
      <Container35 />
      <Container36 />
    </div>
  );
}

function Container38() {
  return (
    <div className="bg-gradient-to-t from-[#ff6900] h-0 relative rounded-tl-[6px] rounded-tr-[6px] shrink-0 to-[#ff8904] w-[36.605px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-0 w-[36.605px]" />
    </div>
  );
}

function Container39() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-[19.873px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16.003px] items-start relative w-[19.873px]">
        <p className="font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-nowrap whitespace-pre">Sun</p>
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.983px] h-[23.986px] items-center left-[267.53px] top-[104px] w-[36.605px]" data-name="Container">
      <Container38 />
      <Container39 />
    </div>
  );
}

function Container41() {
  return (
    <div className="h-[127.988px] relative shrink-0 w-full" data-name="Container">
      <Container19 />
      <Container23 />
      <Container26 />
      <Container30 />
      <Container33 />
      <Container37 />
      <Container40 />
    </div>
  );
}

function Container42() {
  return (
    <div className="bg-[#ff6900] relative rounded-[4px] shrink-0 size-[11.984px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border size-[11.984px]" />
    </div>
  );
}

function Text3() {
  return (
    <div className="basis-0 grow h-[16.003px] min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16.003px] items-start relative w-full">
        <p className="font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] relative shrink-0 text-[#4a5565] text-[12px] text-nowrap whitespace-pre">Regular Activity</p>
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-[101.104px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[7.983px] h-[16.003px] items-center relative w-[101.104px]">
        <Container42 />
        <Text3 />
      </div>
    </div>
  );
}

function Container44() {
  return (
    <div className="bg-[#00c950] relative rounded-[4px] shrink-0 size-[11.984px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border size-[11.984px]" />
    </div>
  );
}

function Text4() {
  return (
    <div className="basis-0 grow h-[16.003px] min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16.003px] items-start relative w-full">
        <p className="font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] relative shrink-0 text-[#4a5565] text-[12px] text-nowrap whitespace-pre">Sweet Spots</p>
      </div>
    </div>
  );
}

function Container45() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-[86.877px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[7.983px] h-[16.003px] items-center relative w-[86.877px]">
        <Container44 />
        <Text4 />
      </div>
    </div>
  );
}

function Container46() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[15.984px] h-[16.003px] items-center justify-center relative w-full">
          <Container43 />
          <Container45 />
        </div>
      </div>
    </div>
  );
}

function ProfilePage8() {
  return (
    <div className="h-[159.975px] relative shrink-0 w-[304.134px]" data-name="ProfilePage">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[15.985px] h-[159.975px] items-start relative w-[304.134px]">
        <Container41 />
        <Container46 />
      </div>
    </div>
  );
}

function Card6() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col gap-[37.951px] h-[264.295px] items-start left-0 pb-[1.196px] pl-[25.182px] pr-[1.196px] pt-[25.182px] rounded-[14px] top-[920.35px] w-[354.499px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-[1.196px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardTitle />
      <ProfilePage8 />
    </div>
  );
}

function Icon8() {
  return (
    <div className="absolute left-0 size-[19.985px] top-0" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_131_2005)" id="Icon">
          <path d={svgPaths.p1a67a080} id="Vector" stroke="var(--stroke-0, #FF6900)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66543" />
          <path d={svgPaths.p3ef32600} id="Vector_2" stroke="var(--stroke-0, #FF6900)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66543" />
        </g>
        <defs>
          <clipPath id="clip0_131_2005">
            <rect fill="white" height="19.9852" width="19.9852" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function CardTitle1() {
  return (
    <div className="absolute h-[19.985px] left-[25.18px] top-[25.18px] w-[304.134px]" data-name="CardTitle">
      <Icon8 />
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] left-[27.97px] text-[16px] text-neutral-950 text-nowrap top-[0.59px] whitespace-pre">Achievements</p>
    </div>
  );
}

function Icon9() {
  return (
    <div className="relative shrink-0 size-[15.984px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_131_2024)" id="Icon">
          <path d={svgPaths.p6c2c980} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
          <path d={svgPaths.p1cacc300} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
        </g>
        <defs>
          <clipPath id="clip0_131_2024">
            <rect fill="white" height="15.9844" width="15.9844" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container47() {
  return (
    <div className="bg-[#ff6900] relative rounded-[4.01477e+07px] shrink-0 size-[31.988px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[31.988px]">
        <Icon9 />
      </div>
    </div>
  );
}

function Paragraph9() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Medium',_sans-serif] font-medium leading-[20px] left-0 text-[#101828] text-[14px] text-nowrap top-[-0.8px] whitespace-pre">First Collection</p>
    </div>
  );
}

function Paragraph10() {
  return (
    <div className="content-stretch flex h-[16.003px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="basis-0 font-['Urbanist:Regular',_sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#4a5565] text-[12px]">Collected your first reward</p>
    </div>
  );
}

function Container48() {
  return (
    <div className="basis-0 grow h-[36.007px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-0 h-[36.007px] items-start relative w-full">
        <Paragraph9 />
        <Paragraph10 />
      </div>
    </div>
  );
}

function Container49() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-[10.488px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20.004px] relative w-[10.488px]">
        <p className="absolute font-['Urbanist:Regular',_'Noto_Sans:Regular',_sans-serif] font-normal leading-[20px] left-0 text-[#ff6900] text-[14px] text-nowrap top-[-0.8px] whitespace-pre">✓</p>
      </div>
    </div>
  );
}

function ProfilePage9() {
  return (
    <div className="bg-orange-50 h-[59.974px] relative rounded-[10px] shrink-0 w-full" data-name="ProfilePage">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[11.984px] h-[59.974px] items-center px-[11.984px] py-0 relative w-full">
          <Container47 />
          <Container48 />
          <Container49 />
        </div>
      </div>
    </div>
  );
}

function Icon10() {
  return (
    <div className="relative shrink-0 size-[15.984px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_131_2024)" id="Icon">
          <path d={svgPaths.p6c2c980} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
          <path d={svgPaths.p1cacc300} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
        </g>
        <defs>
          <clipPath id="clip0_131_2024">
            <rect fill="white" height="15.9844" width="15.9844" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container50() {
  return (
    <div className="bg-[#ff6900] relative rounded-[4.01477e+07px] shrink-0 size-[31.988px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[31.988px]">
        <Icon10 />
      </div>
    </div>
  );
}

function Paragraph11() {
  return (
    <div className="absolute h-[20.004px] left-0 top-0 w-[213.724px]" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Medium',_sans-serif] font-medium leading-[20px] left-0 text-[#101828] text-[14px] text-nowrap top-[-0.8px] whitespace-pre">Brand Explorer</p>
    </div>
  );
}

function Paragraph12() {
  return (
    <div className="absolute content-stretch flex h-[16.003px] items-start left-0 top-[20px] w-[213.724px]" data-name="Paragraph">
      <p className="basis-0 font-['Urbanist:Regular',_sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#4a5565] text-[12px]">Collected from 10 different brands</p>
    </div>
  );
}

function Container51() {
  return (
    <div className="basis-0 grow h-[36.007px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[36.007px] relative w-full">
        <Paragraph11 />
        <Paragraph12 />
      </div>
    </div>
  );
}

function Container52() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-[10.488px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20.004px] relative w-[10.488px]">
        <p className="absolute font-['Urbanist:Regular',_'Noto_Sans:Regular',_sans-serif] font-normal leading-[20px] left-0 text-[#ff6900] text-[14px] text-nowrap top-[-0.8px] whitespace-pre">✓</p>
      </div>
    </div>
  );
}

function ProfilePage10() {
  return (
    <div className="bg-orange-50 h-[59.974px] relative rounded-[10px] shrink-0 w-full" data-name="ProfilePage">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[11.984px] h-[59.974px] items-center px-[11.984px] py-0 relative w-full">
          <Container50 />
          <Container51 />
          <Container52 />
        </div>
      </div>
    </div>
  );
}

function Icon11() {
  return (
    <div className="relative shrink-0 size-[15.984px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_131_2024)" id="Icon">
          <path d={svgPaths.p6c2c980} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
          <path d={svgPaths.p1cacc300} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
        </g>
        <defs>
          <clipPath id="clip0_131_2024">
            <rect fill="white" height="15.9844" width="15.9844" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container53() {
  return (
    <div className="bg-[#ff6900] relative rounded-[4.01477e+07px] shrink-0 size-[31.988px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[31.988px]">
        <Icon11 />
      </div>
    </div>
  );
}

function Paragraph13() {
  return (
    <div className="absolute h-[20.004px] left-0 top-0 w-[213.724px]" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Medium',_sans-serif] font-medium leading-[20px] left-0 text-[#101828] text-[14px] text-nowrap top-[-0.8px] whitespace-pre">Distance Walker</p>
    </div>
  );
}

function Paragraph14() {
  return (
    <div className="absolute content-stretch flex h-[16.003px] items-start left-0 top-[20px] w-[213.724px]" data-name="Paragraph">
      <p className="basis-0 font-['Urbanist:Regular',_sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#4a5565] text-[12px]">Walked 25km for rewards</p>
    </div>
  );
}

function Container54() {
  return (
    <div className="basis-0 grow h-[36.007px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[36.007px] relative w-full">
        <Paragraph13 />
        <Paragraph14 />
      </div>
    </div>
  );
}

function Container55() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-[10.488px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20.004px] relative w-[10.488px]">
        <p className="absolute font-['Urbanist:Regular',_'Noto_Sans:Regular',_sans-serif] font-normal leading-[20px] left-0 text-[#ff6900] text-[14px] text-nowrap top-[-0.8px] whitespace-pre">✓</p>
      </div>
    </div>
  );
}

function ProfilePage11() {
  return (
    <div className="bg-orange-50 h-[59.974px] relative rounded-[10px] shrink-0 w-full" data-name="ProfilePage">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[11.984px] h-[59.974px] items-center px-[11.984px] py-0 relative w-full">
          <Container53 />
          <Container54 />
          <Container55 />
        </div>
      </div>
    </div>
  );
}

function Icon12() {
  return (
    <div className="relative shrink-0 size-[15.984px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_131_2001)" id="Icon">
          <path d={svgPaths.p6c2c980} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
          <path d={svgPaths.p1cacc300} id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
        </g>
        <defs>
          <clipPath id="clip0_131_2001">
            <rect fill="white" height="15.9844" width="15.9844" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container56() {
  return (
    <div className="bg-[#d1d5dc] relative rounded-[4.01477e+07px] shrink-0 size-[31.988px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[31.988px]">
        <Icon12 />
      </div>
    </div>
  );
}

function Paragraph15() {
  return (
    <div className="absolute h-[20.004px] left-0 top-0 w-[236.196px]" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Medium',_sans-serif] font-medium leading-[20px] left-0 text-[#6a7282] text-[14px] text-nowrap top-[-0.8px] whitespace-pre">Early Bird</p>
    </div>
  );
}

function Paragraph16() {
  return (
    <div className="absolute content-stretch flex h-[16.003px] items-start left-0 top-[20px] w-[236.196px]" data-name="Paragraph">
      <p className="basis-0 font-['Urbanist:Regular',_sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#4a5565] text-[12px]">Collect 5 rewards before 8 AM</p>
    </div>
  );
}

function Container57() {
  return (
    <div className="basis-0 grow h-[36.007px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[36.007px] relative w-full">
        <Paragraph15 />
        <Paragraph16 />
      </div>
    </div>
  );
}

function ProfilePage12() {
  return (
    <div className="bg-gray-50 h-[59.974px] relative rounded-[10px] shrink-0 w-full" data-name="ProfilePage">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[11.984px] h-[59.974px] items-center px-[11.984px] py-0 relative w-full">
          <Container56 />
          <Container57 />
        </div>
      </div>
    </div>
  );
}

function Icon13() {
  return (
    <div className="relative shrink-0 size-[15.984px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_131_2001)" id="Icon">
          <path d={svgPaths.p6c2c980} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
          <path d={svgPaths.p1cacc300} id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
        </g>
        <defs>
          <clipPath id="clip0_131_2001">
            <rect fill="white" height="15.9844" width="15.9844" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container58() {
  return (
    <div className="bg-[#d1d5dc] relative rounded-[4.01477e+07px] shrink-0 size-[31.988px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[31.988px]">
        <Icon13 />
      </div>
    </div>
  );
}

function Paragraph17() {
  return (
    <div className="absolute h-[20.004px] left-0 top-0 w-[236.196px]" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Medium',_sans-serif] font-medium leading-[20px] left-0 text-[#6a7282] text-[14px] text-nowrap top-[-0.8px] whitespace-pre">Streak Master</p>
    </div>
  );
}

function Paragraph18() {
  return (
    <div className="absolute content-stretch flex h-[16.003px] items-start left-0 top-[20px] w-[236.196px]" data-name="Paragraph">
      <p className="basis-0 font-['Urbanist:Regular',_sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#4a5565] text-[12px]">Collect rewards for 7 consecutive days</p>
    </div>
  );
}

function Container59() {
  return (
    <div className="basis-0 grow h-[36.007px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[36.007px] relative w-full">
        <Paragraph17 />
        <Paragraph18 />
      </div>
    </div>
  );
}

function ProfilePage13() {
  return (
    <div className="bg-gray-50 h-[59.974px] relative rounded-[10px] shrink-0 w-full" data-name="ProfilePage">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[11.984px] h-[59.974px] items-center px-[11.984px] py-0 relative w-full">
          <Container58 />
          <Container59 />
        </div>
      </div>
    </div>
  );
}

function CardContent1() {
  return (
    <div className="absolute box-border content-stretch flex flex-col gap-[11.984px] h-[371.792px] items-start left-[1.2px] px-[23.986px] py-0 top-[87.12px] w-[352.106px]" data-name="CardContent">
      <ProfilePage9 />
      <ProfilePage10 />
      <ProfilePage11 />
      <ProfilePage12 />
      <ProfilePage13 />
    </div>
  );
}

function Card7() {
  return (
    <div className="absolute bg-white h-[460.109px] left-0 rounded-[14px] top-[1208.63px] w-[354.499px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-[1.196px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardTitle1 />
      <CardContent1 />
    </div>
  );
}

function CardTitle2() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-[103.609px]" data-name="CardTitle">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[16.003px] relative w-[103.609px]">
        <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] left-0 text-[16px] text-neutral-950 text-nowrap top-[-1.39px] whitespace-pre">Recent Activity</p>
      </div>
    </div>
  );
}

function Icon14() {
  return (
    <div className="relative shrink-0 size-[15.984px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_131_2013)" id="Icon">
          <path d="M7.99222 1.33204V9.99027" id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
          <path d={svgPaths.p1425d200} id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
          <path d={svgPaths.p3392d500} id="Vector_3" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
        </g>
        <defs>
          <clipPath id="clip0_131_2013">
            <rect fill="white" height="15.9844" width="15.9844" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="h-[31.988px] relative rounded-[8px] shrink-0 w-[35.951px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[31.988px] items-center justify-center relative w-[35.951px]">
        <Icon14 />
      </div>
    </div>
  );
}

function ProfilePage14() {
  return (
    <div className="absolute content-stretch flex h-[31.988px] items-center justify-between left-[25.18px] top-[25.18px] w-[304.134px]" data-name="ProfilePage">
      <CardTitle2 />
      <Button1 />
    </div>
  );
}

function Paragraph19() {
  return (
    <div className="absolute h-[20.004px] left-0 top-0 w-[235.691px]" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[20px] left-0 text-[#101828] text-[14px] text-nowrap top-[-0.8px] whitespace-pre">Collected West Ham Reward</p>
    </div>
  );
}

function Paragraph20() {
  return (
    <div className="absolute h-[16.003px] left-0 top-[20px] w-[235.691px]" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] left-0 text-[#4a5565] text-[12px] top-[-1px] w-[156px]">London Stadium • 2 hours ago</p>
    </div>
  );
}

function Container60() {
  return (
    <div className="basis-0 grow h-[36.007px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[36.007px] relative w-full">
        <Paragraph19 />
        <Paragraph20 />
      </div>
    </div>
  );
}

function Paragraph21() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Medium',_sans-serif] font-medium leading-[20px] left-[56.7px] text-[#101828] text-[14px] text-nowrap text-right top-[-0.8px] translate-x-[-100%] whitespace-pre">£10.00</p>
    </div>
  );
}

function Badge3() {
  return (
    <div className="h-[22.36px] relative rounded-[8px] shrink-0 w-full" data-name="Badge">
      <div className="h-[22.36px] overflow-clip relative rounded-[inherit] w-full">
        <p className="absolute font-['Urbanist:Medium',_sans-serif] font-medium leading-[16px] left-[48.18px] text-[12px] text-neutral-950 text-nowrap text-right top-[2.18px] translate-x-[-100%] whitespace-pre">reward</p>
      </div>
      <div aria-hidden="true" className="absolute border-[1.196px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container61() {
  return (
    <div className="h-[46.346px] relative shrink-0 w-[56.46px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[3.982px] h-[46.346px] items-start relative w-[56.46px]">
        <Paragraph21 />
        <Badge3 />
      </div>
    </div>
  );
}

function ProfilePage15() {
  return (
    <div className="h-[63.508px] relative shrink-0 w-full" data-name="ProfilePage">
      <div aria-hidden="true" className="absolute border-[0px_0px_1.196px] border-gray-100 border-solid inset-0 pointer-events-none" />
      <div className="size-full">
        <div className="box-border content-stretch flex h-[63.508px] items-start justify-between pb-[1.196px] pt-[7.983px] px-0 relative w-full">
          <Container60 />
          <Container61 />
        </div>
      </div>
    </div>
  );
}

function Paragraph22() {
  return (
    <div className="absolute h-[20.004px] left-0 top-0 w-[231.615px]" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[20px] left-0 text-[#101828] text-[14px] text-nowrap top-[-0.8px] whitespace-pre">Redeemed Nero Voucher</p>
    </div>
  );
}

function Paragraph23() {
  return (
    <div className="absolute h-[16.003px] left-0 top-[20px] w-[231.615px]" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] left-0 text-[#4a5565] text-[12px] top-[-1px] w-[131px]">Oxford Street • 1 day ago</p>
    </div>
  );
}

function Container62() {
  return (
    <div className="basis-0 grow h-[36.007px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[36.007px] relative w-full">
        <Paragraph22 />
        <Paragraph23 />
      </div>
    </div>
  );
}

function Paragraph24() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Medium',_sans-serif] font-medium leading-[20px] left-[61.41px] text-[#101828] text-[14px] text-nowrap text-right top-[-0.8px] translate-x-[-100%] whitespace-pre">15% off</p>
    </div>
  );
}

function Badge4() {
  return (
    <div className="h-[22.36px] relative rounded-[8px] shrink-0 w-full" data-name="Badge">
      <div className="h-[22.36px] overflow-clip relative rounded-[inherit] w-full">
        <p className="absolute font-['Urbanist:Medium',_sans-serif] font-medium leading-[16px] left-[52.18px] text-[12px] text-neutral-950 text-nowrap text-right top-[2.18px] translate-x-[-100%] whitespace-pre">voucher</p>
      </div>
      <div aria-hidden="true" className="absolute border-[1.196px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container63() {
  return (
    <div className="h-[46.346px] relative shrink-0 w-[60.535px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[3.982px] h-[46.346px] items-start relative w-[60.535px]">
        <Paragraph24 />
        <Badge4 />
      </div>
    </div>
  );
}

function ProfilePage16() {
  return (
    <div className="h-[63.508px] relative shrink-0 w-full" data-name="ProfilePage">
      <div aria-hidden="true" className="absolute border-[0px_0px_1.196px] border-gray-100 border-solid inset-0 pointer-events-none" />
      <div className="size-full">
        <div className="box-border content-stretch flex h-[63.508px] items-start justify-between pb-[1.196px] pt-[7.983px] px-0 relative w-full">
          <Container62 />
          <Container63 />
        </div>
      </div>
    </div>
  );
}

function Paragraph25() {
  return (
    <div className="absolute h-[20.004px] left-0 top-0 w-[231.597px]" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[20px] left-0 text-[#101828] text-[14px] text-nowrap top-[-0.8px] whitespace-pre">Collected EmberX Token</p>
    </div>
  );
}

function Paragraph26() {
  return (
    <div className="absolute h-[16.003px] left-0 top-[20px] w-[231.597px]" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] left-0 text-[#4a5565] text-[12px] top-[-1px] w-[131px]">Central Park • 2 days ago</p>
    </div>
  );
}

function Container64() {
  return (
    <div className="basis-0 grow h-[36.007px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[36.007px] relative w-full">
        <Paragraph25 />
        <Paragraph26 />
      </div>
    </div>
  );
}

function Paragraph27() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Medium',_sans-serif] font-medium leading-[20px] left-[61.38px] text-[#101828] text-[14px] text-nowrap text-right top-[-0.8px] translate-x-[-100%] whitespace-pre">50 EX</p>
    </div>
  );
}

function Badge5() {
  return (
    <div className="h-[22.36px] relative rounded-[8px] shrink-0 w-full" data-name="Badge">
      <div className="h-[22.36px] overflow-clip relative rounded-[inherit] w-full">
        <p className="absolute font-['Urbanist:Medium',_sans-serif] font-medium leading-[16px] left-[52.18px] text-[12px] text-neutral-950 text-nowrap text-right top-[2.18px] translate-x-[-100%] whitespace-pre">emberx</p>
      </div>
      <div aria-hidden="true" className="absolute border-[1.196px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container65() {
  return (
    <div className="h-[46.346px] relative shrink-0 w-[60.554px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[3.982px] h-[46.346px] items-start relative w-[60.554px]">
        <Paragraph27 />
        <Badge5 />
      </div>
    </div>
  );
}

function ProfilePage17() {
  return (
    <div className="box-border content-stretch flex h-[62.311px] items-start justify-between pb-0 pt-[7.983px] px-0 relative shrink-0 w-full" data-name="ProfilePage">
      <Container64 />
      <Container65 />
    </div>
  );
}

function CardContent2() {
  return (
    <div className="absolute box-border content-stretch flex flex-col gap-[11.984px] h-[237.28px] items-start left-[1.2px] px-[23.986px] py-0 top-[99.12px] w-[352.106px]" data-name="CardContent">
      <ProfilePage15 />
      <ProfilePage16 />
      <ProfilePage17 />
    </div>
  );
}

function Card8() {
  return (
    <div className="absolute bg-white h-[337.599px] left-0 rounded-[14px] top-[1692.72px] w-[354.499px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-[1.196px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <ProfilePage14 />
      <CardContent2 />
    </div>
  );
}

function TabPanel() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[354.499px]" data-name="Tab Panel">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-full relative w-[354.499px]">
        <Card />
        <Card1 />
        <ProfilePage7 />
        <Card6 />
        <Card7 />
        <Card8 />
      </div>
    </div>
  );
}

function PrimitiveDiv1() {
  return (
    <div className="bg-gray-50 content-stretch flex flex-col gap-[31.969px] h-[2098.28px] items-start relative shrink-0 w-full" data-name="Primitive.div">
      <TabList />
      <TabPanel />
    </div>
  );
}

function MainApp() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col h-[851.905px] items-start left-0 overflow-clip pb-0 pl-[15.984px] pr-[33.932px] pt-[95.981px] top-0 w-[404.416px]" data-name="MainApp">
      <PrimitiveDiv1 />
    </div>
  );
}

function Heading1() {
  return (
    <div className="h-[28.006px] relative shrink-0 w-full" data-name="Heading 1">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[28px] left-0 text-[#101828] text-[18px] text-nowrap top-[-0.61px] whitespace-pre">Profile</p>
    </div>
  );
}

function Paragraph28() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[20px] left-0 text-[#4a5565] text-[14px] text-nowrap top-[-0.8px] whitespace-pre">Level 3 Explorer</p>
    </div>
  );
}

function Container66() {
  return (
    <div className="h-[48.009px] relative shrink-0 w-[158.18px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col h-[48.009px] items-start relative w-[158.18px]">
        <Heading1 />
        <Paragraph28 />
      </div>
    </div>
  );
}

function Icon15() {
  return (
    <div className="h-[19.985px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[87.5%_42.78%_8.33%_42.78%]" data-name="Vector">
        <div className="absolute inset-[-100.03%_-28.87%_-100.01%_-28.87%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 3">
            <path d={svgPaths.p264f7e00} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66543" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[8.33%_12.5%_29.17%_12.5%]" data-name="Vector">
        <div className="absolute inset-[-6.67%_-5.56%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 15">
            <path d={svgPaths.p39339b40} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66543" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="relative rounded-[4.01477e+07px] shrink-0 size-[35.951px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-start pb-0 pt-[7.983px] px-[7.983px] relative size-[35.951px]">
        <Icon15 />
      </div>
    </div>
  );
}

function Icon16() {
  return (
    <div className="absolute left-[43.95px] size-[15.984px] top-[11.98px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p24f56f00} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
        </g>
      </svg>
    </div>
  );
}

function PrimitiveImg1() {
  return (
    <div className="basis-0 grow h-[31.988px] min-h-px min-w-px relative shrink-0" data-name="Primitive.img">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid box-border inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgPrimitiveImg1} />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[31.988px] w-full" />
    </div>
  );
}

function PrimitiveSpan2() {
  return (
    <div className="absolute content-stretch flex items-start left-[3.98px] overflow-clip rounded-[4.01477e+07px] size-[31.988px] top-[3.98px]" data-name="Primitive.span">
      <PrimitiveImg1 />
    </div>
  );
}

function Container67() {
  return (
    <div className="h-[39.952px] relative rounded-[10px] shrink-0 w-[63.919px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[39.952px] relative w-[63.919px]">
        <Icon16 />
        <PrimitiveSpan2 />
      </div>
    </div>
  );
}

function Container68() {
  return (
    <div className="h-[39.952px] relative shrink-0 w-[111.854px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[11.984px] h-[39.952px] items-center relative w-[111.854px]">
        <Button2 />
        <Container67 />
      </div>
    </div>
  );
}

function Container69() {
  return (
    <div className="h-[48.009px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex h-[48.009px] items-center justify-between relative w-full">
          <Container66 />
          <Container68 />
        </div>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.9)] box-border content-stretch flex flex-col h-[81.175px] items-start left-0 pb-[1.196px] pt-[15.984px] px-[15.984px] top-0 w-[392.451px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[0px_0px_1.196px] border-gray-200 border-solid inset-0 pointer-events-none" />
      <Container69 />
    </div>
  );
}

function Icon17() {
  return (
    <div className="relative shrink-0 size-[19.985px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_131_2009)" id="Icon">
          <path d={svgPaths.p14800f40} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66543" />
          <path d={svgPaths.pfdc1f00} id="Vector_2" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66543" />
        </g>
        <defs>
          <clipPath id="clip0_131_2009">
            <rect fill="white" height="19.9852" width="19.9852" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text5() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-[24.304px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16.003px] items-start relative w-[24.304px]">
        <p className="font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-nowrap whitespace-pre">Map</p>
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3.982px] h-[55.936px] items-center justify-center left-[10.43px] top-[7.98px] w-[59.993px]" data-name="Button">
      <Icon17 />
      <Text5 />
    </div>
  );
}

function Icon18() {
  return (
    <div className="relative shrink-0 size-[19.985px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_86_811)" id="Icon">
          <path d={svgPaths.p3a2589b0} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66543" />
          <path d={svgPaths.p20b90e00} id="Vector_2" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66543" />
        </g>
        <defs>
          <clipPath id="clip0_86_811">
            <rect fill="white" height="19.9852" width="19.9852" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text6() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-[31.782px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16.003px] items-start relative w-[31.782px]">
        <p className="font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-nowrap whitespace-pre">Wallet</p>
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3.982px] h-[55.936px] items-center justify-center left-[91.31px] top-[7.98px] w-[59.993px]" data-name="Button">
      <Icon18 />
      <Text6 />
    </div>
  );
}

function Icon19() {
  return (
    <div className="relative shrink-0 size-[19.985px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_86_789)" id="Icon">
          <path d={svgPaths.p241c5fc0} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66543" />
          <path d="M2.58392 5.02461H17.4013" id="Vector_2" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66543" />
          <path d={svgPaths.p1e9e1c40} id="Vector_3" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66543" />
        </g>
        <defs>
          <clipPath id="clip0_86_789">
            <rect fill="white" height="19.9852" width="19.9852" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text7() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-[27.557px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16.003px] items-start relative w-[27.557px]">
        <p className="font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-nowrap whitespace-pre">Shop</p>
      </div>
    </div>
  );
}

function Button5() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3.982px] h-[55.936px] items-center justify-center left-[172.18px] top-[7.98px] w-[59.993px]" data-name="Button">
      <Icon19 />
      <Text7 />
    </div>
  );
}

function Icon20() {
  return (
    <div className="relative shrink-0 size-[21.984px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Icon">
          <path d={svgPaths.p13364380} id="Vector" stroke="var(--stroke-0, #FF6900)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.83198" />
          <path d={svgPaths.p8f12700} id="Vector_2" stroke="var(--stroke-0, #FF6900)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.83198" />
        </g>
      </svg>
    </div>
  );
}

function Text8() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-[31.969px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16.003px] items-start relative w-[31.969px]">
        <p className="font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] relative shrink-0 text-[#ff6900] text-[12px] text-nowrap whitespace-pre">Profile</p>
      </div>
    </div>
  );
}

function Button6() {
  return (
    <div className="absolute box-border content-stretch flex flex-col gap-[2.983px] h-[55.936px] items-center justify-center left-[253.06px] pb-[0.999px] pt-0 px-0 top-[7.98px] w-[59.993px]" data-name="Button">
      <Icon20 />
      <Text8 />
    </div>
  );
}

function Icon21() {
  return (
    <div className="relative shrink-0 size-[19.985px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_131_1985)" id="Icon">
          <path d={svgPaths.p22d5ae00} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66543" />
          <path d={svgPaths.p368b2d80} id="Vector_2" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66543" />
        </g>
        <defs>
          <clipPath id="clip0_131_1985">
            <rect fill="white" height="19.9852" width="19.9852" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text9() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-[42.775px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16.003px] items-start relative w-[42.775px]">
        <p className="font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-nowrap whitespace-pre">Settings</p>
      </div>
    </div>
  );
}

function Button7() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3.982px] h-[55.936px] items-center justify-center left-[333.93px] top-[7.98px] w-[59.993px]" data-name="Button">
      <Icon21 />
      <Text9 />
    </div>
  );
}

function Container70() {
  return (
    <div className="h-[71.902px] relative shrink-0 w-full" data-name="Container">
      <Button3 />
      <Button4 />
      <Button5 />
      <Button6 />
      <Button7 />
    </div>
  );
}

function BottomNavigation() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col h-[73.098px] items-start left-0 pb-0 pt-[1.196px] px-0 top-[778.81px] w-[404.416px]" data-name="BottomNavigation">
      <div aria-hidden="true" className="absolute border-[1.196px_0px_0px] border-gray-200 border-solid inset-0 pointer-events-none" />
      <Container70 />
    </div>
  );
}

export default function InitialPageSetup() {
  return (
    <div className="bg-white relative size-full" data-name="Initial Page Setup">
      <MainApp />
      <Header />
      <BottomNavigation />
    </div>
  );
}