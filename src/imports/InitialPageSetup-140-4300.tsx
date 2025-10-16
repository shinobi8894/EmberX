import svgPaths from "./svg-4mzzy11cgm";
import imgPrimitiveImg from "figma:asset/f49f766e6923e0e11314a7601342aebbab43f76d.png";
import imgPrimitiveImg1 from "figma:asset/f2e0d0183a438e31fe7131ed2173548b7f21aea2.png";

function Heading2() {
  return (
    <div className="h-[28.006px] relative shrink-0 w-full" data-name="Heading 2">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[28px] left-[158.29px] text-[#101828] text-[18px] text-center text-nowrap top-[-0.61px] translate-x-[-50%] whitespace-pre">User #45728</p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[20px] left-[158.37px] text-[#4a5565] text-[14px] text-center text-nowrap top-[-0.8px] translate-x-[-50%] whitespace-pre">Explorer</p>
    </div>
  );
}

function Badge() {
  return (
    <div className="absolute bg-[#eceef2] h-[22.36px] left-[69.3px] rounded-[8px] top-0 w-[81.044px]" data-name="Badge">
      <div className="box-border content-stretch flex gap-[4px] h-[22.36px] items-center justify-center overflow-clip px-[9.196px] py-[3.196px] relative rounded-[inherit] w-[81.044px]">
        <p className="font-['Urbanist:Medium',_sans-serif] font-medium leading-[16px] relative shrink-0 text-[#030213] text-[12px] text-center text-nowrap whitespace-pre">Semi-Public</p>
      </div>
      <div aria-hidden="true" className="absolute border-[1.196px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Badge1() {
  return (
    <div className="absolute bg-green-100 h-[22.36px] left-[158.33px] rounded-[8px] top-0 w-[88.522px]" data-name="Badge">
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
    <div className="h-[74.351px] relative shrink-0 w-[316.174px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[1.717e_-5px] h-[74.351px] items-start relative w-[316.174px]">
        <Heading2 />
        <Paragraph />
        <Container />
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="absolute left-[117.89px] size-[15.984px] top-[8px]" data-name="Icon">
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
    <div className="bg-white h-[31.988px] relative rounded-[8px] shrink-0 w-[316.174px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[1.196px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[31.988px] relative w-[316.174px]">
        <Icon />
        <p className="absolute font-['Urbanist:Medium',_sans-serif] font-medium leading-[20px] left-[147.84px] text-[14px] text-neutral-950 text-nowrap top-[5.18px] whitespace-pre">Settings</p>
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
  return <div className="bg-[#030213] h-[7.983px] shrink-0 w-full" data-name="Container" />;
}

function PrimitiveDiv() {
  return (
    <div className="bg-[rgba(3,2,19,0.2)] box-border content-stretch flex flex-col h-[7.983px] items-start overflow-clip pr-[79.043px] py-0 relative rounded-[4.01477e+07px] shrink-0 w-full" data-name="Primitive.div">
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
    <div className="absolute content-stretch flex flex-col gap-[7.983px] h-[158.274px] items-start left-0 top-[79.98px] w-[316.174px]" data-name="Container">
      <Container2 />
      <Container5 />
    </div>
  );
}

function PrimitiveImg() {
  return (
    <div className="basis-0 grow h-[63.994px] min-h-px min-w-px relative shrink-0" data-name="Primitive.img">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid box-border inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgPrimitiveImg} />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[63.994px] w-full" />
    </div>
  );
}

function PrimitiveSpan() {
  return (
    <div className="absolute content-stretch flex items-start left-0 overflow-clip rounded-[4.01477e+07px] size-[63.994px] top-0" data-name="Primitive.span">
      <PrimitiveImg />
    </div>
  );
}

function Badge2() {
  return (
    <div className="absolute bg-[#ffedd4] h-[22.36px] left-[13.87px] rounded-[8px] top-[45.62px] w-[54.104px]" data-name="Badge">
      <div className="h-[22.36px] overflow-clip relative rounded-[inherit] w-[54.104px]">
        <p className="absolute font-['Urbanist:Medium',_sans-serif] font-medium leading-[16px] left-[9.18px] text-[#9f2d00] text-[12px] text-nowrap top-[2.18px] whitespace-pre">Level 3</p>
      </div>
      <div aria-hidden="true" className="absolute border-[1.196px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container7() {
  return (
    <div className="absolute left-[126.08px] size-[63.994px] top-0" data-name="Container">
      <PrimitiveSpan />
      <Badge2 />
    </div>
  );
}

function ProfilePage() {
  return (
    <div className="h-[238.252px] relative shrink-0 w-[316.174px]" data-name="ProfilePage">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[238.252px] relative w-[316.174px]">
        <Container6 />
        <Container7 />
      </div>
    </div>
  );
}

function Card() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col h-[280.616px] items-start left-[11.98px] pb-[1.196px] pl-[17.181px] pr-[1.196px] pt-[17.181px] rounded-[14px] top-[15.98px] w-[350.536px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-[1.196px] border-gray-200 border-solid inset-0 pointer-events-none rounded-[14px]" />
      <ProfilePage />
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[15.984px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_140_4326)" id="Icon">
          <path d={svgPaths.p2ec84a00} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
          <path d={svgPaths.p3d500400} id="Vector_2" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
          <path d={svgPaths.pe905e00} id="Vector_3" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
          <path d={svgPaths.p3b957600} id="Vector_4" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
        </g>
        <defs>
          <clipPath id="clip0_140_4326">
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
    <div className="h-[20.004px] relative shrink-0 w-[316.174px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[7.983px] h-[20.004px] items-center relative w-[316.174px]">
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

function PrimitiveButton() {
  return (
    <div className="bg-[#f3f3f5] h-[35.988px] relative rounded-[8px] shrink-0 w-[316.174px]" data-name="Primitive.button">
      <div aria-hidden="true" className="absolute border-[1.196px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[35.988px] items-center justify-between px-[13.18px] py-[1.196px] relative w-[316.174px]">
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
      <PrimitiveButton />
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
    <div className="h-[131.932px] relative shrink-0 w-[348.143px]" data-name="CardContent">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[7.983px] h-[131.932px] items-start pb-0 pt-[15.984px] px-[15.984px] relative w-[348.143px]">
        <ProfilePage1 />
        <ProfilePage2 />
      </div>
    </div>
  );
}

function Card1() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col h-[134.325px] items-start left-[11.98px] pb-[1.196px] pt-[1.197px] px-[1.196px] rounded-[14px] top-[312.58px] w-[350.536px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-[1.196px] border-gray-200 border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardContent />
    </div>
  );
}

function Heading3() {
  return (
    <div className="h-[24.005px] relative shrink-0 w-[316.174px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[24.005px] relative w-[316.174px]">
        <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[24px] left-0 text-[#101828] text-[16px] text-nowrap top-[-0.61px] whitespace-pre">Activity Overview</p>
      </div>
    </div>
  );
}

function PrimitiveSpan2() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-[43.074px]" data-name="Primitive.span">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[8px] h-[20.004px] items-center overflow-clip relative rounded-[inherit] w-[43.074px]">
        <p className="font-['Urbanist:Regular',_sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-neutral-950 text-nowrap whitespace-pre">Weekly</p>
      </div>
    </div>
  );
}

function Icon3() {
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

function PrimitiveButton1() {
  return (
    <div className="bg-[#f3f3f5] h-[35.988px] relative rounded-[8px] shrink-0 w-[316.174px]" data-name="Primitive.button">
      <div aria-hidden="true" className="absolute border-[1.196px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[35.988px] items-center justify-between px-[13.18px] py-[1.196px] relative w-[316.174px]">
        <PrimitiveSpan2 />
        <Icon3 />
      </div>
    </div>
  );
}

function ProfilePage3() {
  return (
    <div className="h-[71.977px] relative shrink-0 w-[316.174px]" data-name="ProfilePage">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[11.984px] h-[71.977px] items-start relative w-[316.174px]">
        <Heading3 />
        <PrimitiveButton1 />
      </div>
    </div>
  );
}

function Card2() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col h-[114.34px] items-start left-[11.98px] pb-[1.196px] pl-[17.181px] pr-[1.196px] pt-[17.181px] rounded-[14px] top-[462.89px] w-[350.536px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-[1.196px] border-gray-200 border-solid inset-0 pointer-events-none rounded-[14px]" />
      <ProfilePage3 />
    </div>
  );
}

function Icon4() {
  return (
    <div className="h-[15.984px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[53.71%_29.17%_8.34%_29.18%]" data-name="Vector">
        <div className="absolute inset-[-10.98%_-10%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 8">
            <path d={svgPaths.p285ff0c0} id="Vector" stroke="var(--stroke-0, #FF6900)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[41.67%] left-1/4 right-1/4 top-[8.33%]" data-name="Vector">
        <div className="absolute inset-[-8.333%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
            <path d={svgPaths.p1e99700} id="Vector" stroke="var(--stroke-0, #FF6900)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="bg-[rgba(255,105,0,0.1)] relative rounded-[10px] shrink-0 size-[31.95px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-start pb-0 pt-[7.983px] px-[7.983px] relative size-[31.95px]">
        <Icon4 />
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="absolute h-[24.005px] left-0 overflow-clip top-0 w-[280.242px]" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[24px] left-0 text-[#101828] text-[16px] text-nowrap top-[-0.61px] whitespace-pre">127</p>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="absolute content-stretch flex h-[16.003px] items-start left-0 overflow-clip top-[24px] w-[280.242px]" data-name="Paragraph">
      <p className="basis-0 font-['Urbanist:Regular',_sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#4a5565] text-[12px]">Streaks Earned</p>
    </div>
  );
}

function Container10() {
  return (
    <div className="basis-0 grow h-[40.008px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[40.008px] relative w-full">
        <Paragraph1 />
        <Paragraph2 />
      </div>
    </div>
  );
}

function ProfilePage4() {
  return (
    <div className="h-[40.008px] relative shrink-0 w-[324.176px]" data-name="ProfilePage">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[11.984px] h-[40.008px] items-center relative w-[324.176px]">
        <Container9 />
        <Container10 />
      </div>
    </div>
  );
}

function Card3() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col h-[78.371px] items-start left-0 pb-[1.196px] pl-[13.18px] pr-[1.196px] pt-[13.18px] rounded-[14px] top-0 w-[350.536px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-[1.196px] border-gray-200 border-solid inset-0 pointer-events-none rounded-[14px]" />
      <ProfilePage4 />
    </div>
  );
}

function Icon5() {
  return (
    <div className="h-[15.984px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[29.17%_8.33%_45.83%_66.67%]" data-name="Vector">
        <div className="absolute inset-[-16.667%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
            <path d="M1 1H4.99611V4.99611" id="Vector" stroke="var(--stroke-0, #00C950)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[29.17%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-10%_-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 9">
            <path d={svgPaths.p25040f50} id="Vector" stroke="var(--stroke-0, #00C950)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="bg-[rgba(0,201,80,0.1)] relative rounded-[10px] shrink-0 size-[31.95px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-start pb-0 pt-[7.983px] px-[7.983px] relative size-[31.95px]">
        <Icon5 />
      </div>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="h-[24.005px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[24px] left-0 text-[#101828] text-[16px] text-nowrap top-[-0.61px] whitespace-pre">$1,847</p>
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="content-stretch flex h-[16.003px] items-start overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="basis-0 font-['Urbanist:Regular',_sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#4a5565] text-[12px]">Streaks in Progress</p>
    </div>
  );
}

function Container12() {
  return (
    <div className="basis-0 grow h-[40.008px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[5.722e_-6px] h-[40.008px] items-start relative w-full">
        <Paragraph3 />
        <Paragraph4 />
      </div>
    </div>
  );
}

function ProfilePage5() {
  return (
    <div className="h-[40.008px] relative shrink-0 w-[324.176px]" data-name="ProfilePage">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[11.984px] h-[40.008px] items-center relative w-[324.176px]">
        <Container11 />
        <Container12 />
      </div>
    </div>
  );
}

function Card4() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col h-[78.371px] items-start left-0 pb-[1.196px] pl-[13.18px] pr-[1.196px] pt-[13.18px] rounded-[14px] top-[90.35px] w-[350.536px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-[1.196px] border-gray-200 border-solid inset-0 pointer-events-none rounded-[14px]" />
      <ProfilePage5 />
    </div>
  );
}

function Icon6() {
  return (
    <div className="h-[15.984px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[8.33%_16.67%]" data-name="Vector">
        <div className="absolute inset-[-5%_-6.25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 15">
            <path d={svgPaths.p3a23cd00} id="Vector" stroke="var(--stroke-0, #2B7FFF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[29.17%_37.5%_45.83%_37.5%]" data-name="Vector">
        <div className="absolute inset-[-16.667%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
            <path d={svgPaths.p10279680} id="Vector" stroke="var(--stroke-0, #2B7FFF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="bg-[rgba(43,127,255,0.1)] relative rounded-[10px] shrink-0 size-[31.95px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-start pb-0 pt-[7.983px] px-[7.983px] relative size-[31.95px]">
        <Icon6 />
      </div>
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="h-[24.005px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[24px] left-0 text-[#101828] text-[16px] text-nowrap top-[-0.61px] whitespace-pre">34</p>
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="content-stretch flex h-[16.003px] items-start overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="basis-0 font-['Urbanist:Regular',_sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#4a5565] text-[12px]">Locations Visited</p>
    </div>
  );
}

function Container14() {
  return (
    <div className="basis-0 grow h-[40.008px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[5.722e_-6px] h-[40.008px] items-start relative w-full">
        <Paragraph5 />
        <Paragraph6 />
      </div>
    </div>
  );
}

function ProfilePage6() {
  return (
    <div className="h-[40.008px] relative shrink-0 w-[324.176px]" data-name="ProfilePage">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[11.984px] h-[40.008px] items-center relative w-[324.176px]">
        <Container13 />
        <Container14 />
      </div>
    </div>
  );
}

function Card5() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col h-[78.371px] items-start left-0 pb-[1.196px] pl-[13.18px] pr-[1.196px] pt-[13.18px] rounded-[14px] top-[180.71px] w-[350.536px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-[1.196px] border-gray-200 border-solid inset-0 pointer-events-none rounded-[14px]" />
      <ProfilePage6 />
    </div>
  );
}

function Icon7() {
  return (
    <div className="h-[15.984px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute bottom-3/4 left-[33.33%] right-[66.67%] top-[8.33%]" data-name="Vector">
        <div className="absolute inset-[-25%_-0.67px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 5">
            <path d="M1 1V3.66407" id="Vector" stroke="var(--stroke-0, #AD46FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-3/4 left-[66.67%] right-[33.33%] top-[8.33%]" data-name="Vector">
        <div className="absolute inset-[-25%_-0.67px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 5">
            <path d="M1 1V3.66407" id="Vector" stroke="var(--stroke-0, #AD46FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[16.67%_12.5%_8.33%_12.5%]" data-name="Vector">
        <div className="absolute inset-[-5.556%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
            <path d={svgPaths.p24c8f30} id="Vector" stroke="var(--stroke-0, #AD46FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[41.67%_12.5%_58.33%_12.5%]" data-name="Vector">
        <div className="absolute inset-[-0.67px_-5.56%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 2">
            <path d="M1 1H12.9883" id="Vector" stroke="var(--stroke-0, #AD46FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="bg-[rgba(173,70,255,0.1)] relative rounded-[10px] shrink-0 size-[31.95px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-start pb-0 pt-[7.983px] px-[7.983px] relative size-[31.95px]">
        <Icon7 />
      </div>
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="h-[24.005px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[24px] left-0 text-[#101828] text-[16px] text-nowrap top-[-0.61px] whitespace-pre">89</p>
    </div>
  );
}

function Paragraph8() {
  return (
    <div className="content-stretch flex h-[16.003px] items-start overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="basis-0 font-['Urbanist:Regular',_sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#4a5565] text-[12px]">Days Active</p>
    </div>
  );
}

function Container16() {
  return (
    <div className="basis-0 grow h-[40.008px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[5.722e_-6px] h-[40.008px] items-start relative w-full">
        <Paragraph7 />
        <Paragraph8 />
      </div>
    </div>
  );
}

function ProfilePage7() {
  return (
    <div className="h-[40.008px] relative shrink-0 w-[324.176px]" data-name="ProfilePage">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[11.984px] h-[40.008px] items-center relative w-[324.176px]">
        <Container15 />
        <Container16 />
      </div>
    </div>
  );
}

function Card6() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col h-[78.371px] items-start left-0 pb-[1.196px] pl-[13.18px] pr-[1.196px] pt-[13.18px] rounded-[14px] top-[271.06px] w-[350.536px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-[1.196px] border-gray-200 border-solid inset-0 pointer-events-none rounded-[14px]" />
      <ProfilePage7 />
    </div>
  );
}

function Container17() {
  return (
    <div className="absolute h-[349.433px] left-[11.98px] top-[593.22px] w-[350.536px]" data-name="Container">
      <Card3 />
      <Card4 />
      <Card5 />
      <Card6 />
    </div>
  );
}

function Icon8() {
  return (
    <div className="absolute left-0 size-[15.984px] top-[4px]" data-name="Icon">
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
    <div className="absolute h-[24.005px] left-[25.18px] top-[25.18px] w-[300.171px]" data-name="CardTitle">
      <Icon8 />
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[24px] left-[23.97px] text-[16px] text-neutral-950 top-[-0.61px] w-[105px]">Weekly Activity</p>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents inset-[84.13%_78.72%_8.06%_14.28%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',_sans-serif] font-normal inset-[84.13%_78.72%_8.06%_14.28%] leading-[normal] not-italic text-[11.999px] text-center text-gray-500 text-nowrap whitespace-pre">Tue</p>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents inset-[84.13%_61.78%_8.06%_29.56%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',_sans-serif] font-normal inset-[84.13%_61.78%_8.06%_29.56%] leading-[normal] not-italic text-[11.999px] text-center text-gray-500 text-nowrap whitespace-pre">Wed</p>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents inset-[84.13%_46.33%_8.06%_46.33%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',_sans-serif] font-normal inset-[84.13%_46.33%_8.06%_46.33%] leading-[normal] not-italic text-[11.999px] text-center text-gray-500 text-nowrap whitespace-pre">Thu</p>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents inset-[84.13%_31.39%_8.06%_63.61%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',_sans-serif] font-normal inset-[84.13%_31.39%_8.06%_63.61%] leading-[normal] not-italic text-[11.999px] text-center text-gray-500 text-nowrap whitespace-pre">Fri</p>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute contents inset-[84.13%_14.61%_8.06%_79.06%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',_sans-serif] font-normal inset-[84.13%_14.61%_8.06%_79.06%] leading-[normal] not-italic text-[11.999px] text-center text-gray-500 text-nowrap whitespace-pre">Sat</p>
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute contents inset-[84.13%_-0.35%_8.06%_93.02%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',_sans-serif] font-normal inset-[84.13%_-0.35%_8.06%_93.02%] leading-[normal] not-italic text-[11.999px] text-center text-gray-500 text-nowrap whitespace-pre">Sun</p>
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute contents inset-[84.13%_-0.35%_8.06%_14.28%]" data-name="Group">
      <Group />
      <Group1 />
      <Group2 />
      <Group3 />
      <Group4 />
      <Group5 />
    </div>
  );
}

function Group7() {
  return (
    <div className="absolute contents inset-[84.13%_-0.35%_8.06%_14.28%]" data-name="Group">
      <Group6 />
    </div>
  );
}

function Group8() {
  return (
    <div className="absolute inset-[7.55%_1.67%_18.23%_1.67%]" data-name="Group">
      <div className="absolute bottom-0 left-[-0.23%] right-[-0.3%] top-[-0.7%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 292 144">
          <g id="Group">
            <path d={svgPaths.p34f2d170} fill="url(#paint0_linear_140_4304)" fillOpacity="0.6" id="recharts-area-:rk:" />
            <path d={svgPaths.p3c64a5e0} id="Vector" stroke="var(--stroke-0, #F97316)" strokeWidth="1.99989" />
          </g>
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_140_4304" x1="1" x2="1" y1="1" y2="143.492">
              <stop offset="0.05" stopColor="#F97316" stopOpacity="0.3" />
              <stop offset="0.95" stopColor="#F97316" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Group9() {
  return (
    <div className="absolute contents inset-[7.55%_1.67%_18.23%_1.67%]" data-name="Group">
      <Group8 />
    </div>
  );
}

function Icon9() {
  return (
    <div className="absolute h-[191.99px] left-0 overflow-clip top-0 w-[299.984px]" data-name="Icon">
      <Group7 />
      <Group9 />
    </div>
  );
}

function ProfilePage8() {
  return (
    <div className="h-[191.981px] relative shrink-0 w-full" data-name="ProfilePage">
      <Icon9 />
    </div>
  );
}

function Container18() {
  return (
    <div className="bg-[#00c950] relative rounded-[4.01477e+07px] shrink-0 size-[11.984px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border size-[11.984px]" />
    </div>
  );
}

function Text3() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-[170.931px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16.003px] items-start relative w-[170.931px]">
        <p className="font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] relative shrink-0 text-[#4a5565] text-[12px] text-nowrap whitespace-pre">Sweet Spots (High Activity Days)</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex gap-[7.983px] h-[16.003px] items-center relative shrink-0 w-full" data-name="Container">
      <Container18 />
      <Text3 />
    </div>
  );
}

function Container20() {
  return (
    <div className="bg-gray-200 h-[7.983px] relative rounded-[4.01477e+07px] shrink-0 w-[39.466px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[7.983px] w-[39.466px]" />
    </div>
  );
}

function Container21() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-[23.22px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16.003px] items-start relative w-[23.22px]">
        <p className="font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-center text-nowrap whitespace-pre">Mon</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3.982px] h-[27.968px] items-center left-0 top-0 w-[39.466px]" data-name="Container">
      <Container20 />
      <Container21 />
    </div>
  );
}

function Container23() {
  return (
    <div className="bg-[#00c950] h-[7.983px] relative rounded-[4.01477e+07px] shrink-0 w-[39.466px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[7.983px] w-[39.466px]" />
    </div>
  );
}

function Container24() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-[19.537px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16.003px] items-start relative w-[19.537px]">
        <p className="font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-center text-nowrap whitespace-pre">Tue</p>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3.982px] h-[27.968px] items-center left-[43.45px] top-0 w-[39.466px]" data-name="Container">
      <Container23 />
      <Container24 />
    </div>
  );
}

function Container26() {
  return (
    <div className="bg-gray-200 h-[7.983px] relative rounded-[4.01477e+07px] shrink-0 w-[39.466px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[7.983px] w-[39.466px]" />
    </div>
  );
}

function Container27() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-[23.332px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16.003px] items-start relative w-[23.332px]">
        <p className="font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-center text-nowrap whitespace-pre">Wed</p>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3.982px] h-[27.968px] items-center left-[86.9px] top-0 w-[39.466px]" data-name="Container">
      <Container26 />
      <Container27 />
    </div>
  );
}

function Container29() {
  return (
    <div className="bg-[#00c950] h-[7.983px] relative rounded-[4.01477e+07px] shrink-0 w-[39.466px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[7.983px] w-[39.466px]" />
    </div>
  );
}

function Container30() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-[20.172px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16.003px] items-start relative w-[20.172px]">
        <p className="font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-center text-nowrap whitespace-pre">Thu</p>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3.982px] h-[27.968px] items-center left-[130.34px] top-0 w-[39.466px]" data-name="Container">
      <Container29 />
      <Container30 />
    </div>
  );
}

function Container32() {
  return (
    <div className="bg-gray-200 h-[7.983px] relative rounded-[4.01477e+07px] shrink-0 w-[39.466px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[7.983px] w-[39.466px]" />
    </div>
  );
}

function Container33() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-[12.021px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16.003px] items-start relative w-[12.021px]">
        <p className="font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-center text-nowrap whitespace-pre">Fri</p>
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3.982px] h-[27.968px] items-center left-[173.79px] top-0 w-[39.466px]" data-name="Container">
      <Container32 />
      <Container33 />
    </div>
  );
}

function Container35() {
  return (
    <div className="bg-[#00c950] h-[7.983px] relative rounded-[4.01477e+07px] shrink-0 w-[39.466px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[7.983px] w-[39.466px]" />
    </div>
  );
}

function Container36() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-[18.34px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16.003px] items-start relative w-[18.34px]">
        <p className="font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-center text-nowrap whitespace-pre">Sat</p>
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3.982px] h-[27.968px] items-center left-[217.24px] top-0 w-[39.466px]" data-name="Container">
      <Container35 />
      <Container36 />
    </div>
  );
}

function Container38() {
  return (
    <div className="bg-gray-200 h-[7.983px] relative rounded-[4.01477e+07px] shrink-0 w-[39.466px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[7.983px] w-[39.466px]" />
    </div>
  );
}

function Container39() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-[19.873px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16.003px] items-start relative w-[19.873px]">
        <p className="font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-center text-nowrap whitespace-pre">Sun</p>
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3.982px] h-[27.968px] items-center left-[260.69px] top-0 w-[39.466px]" data-name="Container">
      <Container38 />
      <Container39 />
    </div>
  );
}

function Container41() {
  return (
    <div className="h-[27.968px] relative shrink-0 w-full" data-name="Container">
      <Container22 />
      <Container25 />
      <Container28 />
      <Container31 />
      <Container34 />
      <Container37 />
      <Container40 />
    </div>
  );
}

function ProfilePage9() {
  return (
    <div className="content-stretch flex flex-col gap-[7.983px] h-[51.954px] items-start relative shrink-0 w-full" data-name="ProfilePage">
      <Container19 />
      <Container41 />
    </div>
  );
}

function CardContent1() {
  return (
    <div className="absolute box-border content-stretch flex flex-col gap-[15.985px] h-[283.906px] items-start left-[1.2px] pl-[23.986px] pr-[24.173px] py-0 top-[87.14px] w-[348.143px]" data-name="CardContent">
      <ProfilePage8 />
      <ProfilePage9 />
    </div>
  );
}

function Card7() {
  return (
    <div className="absolute bg-white h-[372.241px] left-[11.98px] rounded-[14px] top-[958.64px] w-[350.536px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-[1.196px] border-gray-200 border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardTitle />
      <CardContent1 />
    </div>
  );
}

function Icon10() {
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
    <div className="absolute h-[19.985px] left-[25.18px] top-[25.18px] w-[300.171px]" data-name="CardTitle">
      <Icon10 />
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] left-[27.97px] text-[16px] text-neutral-950 text-nowrap top-[0.59px] whitespace-pre">Achievements</p>
    </div>
  );
}

function Icon11() {
  return (
    <div className="relative shrink-0 size-[11.984px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g clipPath="url(#clip0_140_4336)" id="Icon">
          <path d={svgPaths.p1d65dd00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.998638" />
          <path d={svgPaths.p28c7f580} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.998638" />
        </g>
        <defs>
          <clipPath id="clip0_140_4336">
            <rect fill="white" height="11.9837" width="11.9837" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container42() {
  return (
    <div className="bg-[#ff6900] relative rounded-[4.01477e+07px] shrink-0 size-[23.986px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[23.986px]">
        <Icon11 />
      </div>
    </div>
  );
}

function Paragraph9() {
  return (
    <div className="absolute content-stretch flex h-[16.003px] items-start left-0 overflow-clip top-0 w-[227.259px]" data-name="Paragraph">
      <p className="basis-0 font-['Urbanist:Regular',_sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#101828] text-[12px]">First Collection</p>
    </div>
  );
}

function Paragraph10() {
  return (
    <div className="absolute content-stretch flex h-[16.003px] items-start left-0 overflow-clip top-[16px] w-[227.259px]" data-name="Paragraph">
      <p className="basis-0 font-['Urbanist:Regular',_sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#4a5565] text-[12px]">Collected your first reward</p>
    </div>
  );
}

function Container43() {
  return (
    <div className="basis-0 grow h-[32.006px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[32.006px] relative w-full">
        <Paragraph9 />
        <Paragraph10 />
      </div>
    </div>
  );
}

function Container44() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-[8.992px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16.003px] items-start relative w-[8.992px]">
        <p className="font-['Urbanist:Regular',_'Noto_Sans_Symbols2:Regular',_sans-serif] font-normal leading-[16px] relative shrink-0 text-[#ff6900] text-[12px] text-nowrap whitespace-pre">✓</p>
      </div>
    </div>
  );
}

function ProfilePage10() {
  return (
    <div className="absolute bg-orange-50 box-border content-stretch flex gap-[11.984px] h-[47.972px] items-center left-[23.99px] px-[7.983px] py-0 rounded-[10px] top-0 w-[300.171px]" data-name="ProfilePage">
      <Container42 />
      <Container43 />
      <Container44 />
    </div>
  );
}

function Icon12() {
  return (
    <div className="relative shrink-0 size-[11.984px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g clipPath="url(#clip0_140_4340)" id="Icon">
          <path d={svgPaths.p32e42c80} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.998638" />
          <path d={svgPaths.p28c7f580} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.998638" />
        </g>
        <defs>
          <clipPath id="clip0_140_4340">
            <rect fill="white" height="11.9837" width="11.9837" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container45() {
  return (
    <div className="bg-[#ff6900] relative rounded-[4.01477e+07px] shrink-0 size-[23.986px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[23.986px]">
        <Icon12 />
      </div>
    </div>
  );
}

function Paragraph11() {
  return (
    <div className="absolute content-stretch flex h-[16.003px] items-start left-0 overflow-clip top-0 w-[227.259px]" data-name="Paragraph">
      <p className="basis-0 font-['Urbanist:Regular',_sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#101828] text-[12px]">Brand Explorer</p>
    </div>
  );
}

function Paragraph12() {
  return (
    <div className="absolute content-stretch flex h-[16.003px] items-start left-0 overflow-clip top-[16px] w-[227.259px]" data-name="Paragraph">
      <p className="basis-0 font-['Urbanist:Regular',_sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#4a5565] text-[12px]">Collected from 10 different brands</p>
    </div>
  );
}

function Container46() {
  return (
    <div className="basis-0 grow h-[32.006px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[32.006px] relative w-full">
        <Paragraph11 />
        <Paragraph12 />
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-[8.992px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16.003px] items-start relative w-[8.992px]">
        <p className="font-['Urbanist:Regular',_'Noto_Sans_Symbols2:Regular',_sans-serif] font-normal leading-[16px] relative shrink-0 text-[#ff6900] text-[12px] text-nowrap whitespace-pre">✓</p>
      </div>
    </div>
  );
}

function ProfilePage11() {
  return (
    <div className="absolute bg-orange-50 box-border content-stretch flex gap-[11.984px] h-[47.972px] items-center left-[23.99px] px-[7.983px] py-0 rounded-[10px] top-[59.96px] w-[300.171px]" data-name="ProfilePage">
      <Container45 />
      <Container46 />
      <Container47 />
    </div>
  );
}

function Icon13() {
  return (
    <div className="relative shrink-0 size-[11.984px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g clipPath="url(#clip0_140_4336)" id="Icon">
          <path d={svgPaths.p1d65dd00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.998638" />
          <path d={svgPaths.p28c7f580} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.998638" />
        </g>
        <defs>
          <clipPath id="clip0_140_4336">
            <rect fill="white" height="11.9837" width="11.9837" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container48() {
  return (
    <div className="bg-[#ff6900] relative rounded-[4.01477e+07px] shrink-0 size-[23.986px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[23.986px]">
        <Icon13 />
      </div>
    </div>
  );
}

function Paragraph13() {
  return (
    <div className="content-stretch flex h-[16.003px] items-start overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="basis-0 font-['Urbanist:Regular',_sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#101828] text-[12px]">Distance Walker</p>
    </div>
  );
}

function Paragraph14() {
  return (
    <div className="content-stretch flex h-[16.003px] items-start overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="basis-0 font-['Urbanist:Regular',_sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#4a5565] text-[12px]">Walked 25km for rewards</p>
    </div>
  );
}

function Container49() {
  return (
    <div className="basis-0 grow h-[32.006px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[4.387e_-5px] h-[32.006px] items-start relative w-full">
        <Paragraph13 />
        <Paragraph14 />
      </div>
    </div>
  );
}

function Container50() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-[8.992px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16.003px] items-start relative w-[8.992px]">
        <p className="font-['Urbanist:Regular',_'Noto_Sans_Symbols2:Regular',_sans-serif] font-normal leading-[16px] relative shrink-0 text-[#ff6900] text-[12px] text-nowrap whitespace-pre">✓</p>
      </div>
    </div>
  );
}

function ProfilePage12() {
  return (
    <div className="absolute bg-orange-50 box-border content-stretch flex gap-[11.984px] h-[47.972px] items-center left-[23.99px] px-[7.983px] py-0 rounded-[10px] top-[119.91px] w-[300.171px]" data-name="ProfilePage">
      <Container48 />
      <Container49 />
      <Container50 />
    </div>
  );
}

function Icon14() {
  return (
    <div className="relative shrink-0 size-[11.984px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g clipPath="url(#clip0_140_4310)" id="Icon">
          <path d={svgPaths.p1d65dd00} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.998638" />
          <path d={svgPaths.p28c7f580} id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.998638" />
        </g>
        <defs>
          <clipPath id="clip0_140_4310">
            <rect fill="white" height="11.9837" width="11.9837" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container51() {
  return (
    <div className="bg-[#d1d5dc] relative rounded-[4.01477e+07px] shrink-0 size-[23.986px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[23.986px]">
        <Icon14 />
      </div>
    </div>
  );
}

function Paragraph15() {
  return (
    <div className="absolute content-stretch flex h-[16.003px] items-start left-0 overflow-clip top-0 w-[248.235px]" data-name="Paragraph">
      <p className="basis-0 font-['Urbanist:Regular',_sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#6a7282] text-[12px]">Early Bird</p>
    </div>
  );
}

function Paragraph16() {
  return (
    <div className="absolute content-stretch flex h-[16.003px] items-start left-0 overflow-clip top-[16px] w-[248.235px]" data-name="Paragraph">
      <p className="basis-0 font-['Urbanist:Regular',_sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#4a5565] text-[12px]">Collect 5 rewards before 8 AM</p>
    </div>
  );
}

function Container52() {
  return (
    <div className="basis-0 grow h-[32.006px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[32.006px] relative w-full">
        <Paragraph15 />
        <Paragraph16 />
      </div>
    </div>
  );
}

function ProfilePage13() {
  return (
    <div className="absolute bg-gray-50 box-border content-stretch flex gap-[11.984px] h-[47.972px] items-center left-[23.99px] px-[7.983px] py-0 rounded-[10px] top-[179.87px] w-[300.171px]" data-name="ProfilePage">
      <Container51 />
      <Container52 />
    </div>
  );
}

function Icon15() {
  return (
    <div className="relative shrink-0 size-[11.984px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g clipPath="url(#clip0_140_4310)" id="Icon">
          <path d={svgPaths.p1d65dd00} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.998638" />
          <path d={svgPaths.p28c7f580} id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.998638" />
        </g>
        <defs>
          <clipPath id="clip0_140_4310">
            <rect fill="white" height="11.9837" width="11.9837" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container53() {
  return (
    <div className="bg-[#d1d5dc] relative rounded-[4.01477e+07px] shrink-0 size-[23.986px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[23.986px]">
        <Icon15 />
      </div>
    </div>
  );
}

function Paragraph17() {
  return (
    <div className="content-stretch flex h-[16.003px] items-start overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="basis-0 font-['Urbanist:Regular',_sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#6a7282] text-[12px]">Streak Master</p>
    </div>
  );
}

function Paragraph18() {
  return (
    <div className="content-stretch flex h-[16.003px] items-start overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="basis-0 font-['Urbanist:Regular',_sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#4a5565] text-[12px]">Collect rewards for 7 consecutive days</p>
    </div>
  );
}

function Container54() {
  return (
    <div className="basis-0 grow h-[32.006px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[4.387e_-5px] h-[32.006px] items-start relative w-full">
        <Paragraph17 />
        <Paragraph18 />
      </div>
    </div>
  );
}

function ProfilePage14() {
  return (
    <div className="absolute bg-gray-50 box-border content-stretch flex gap-[11.984px] h-[47.972px] items-center left-[23.99px] px-[7.983px] py-0 rounded-[10px] top-[239.82px] w-[300.171px]" data-name="ProfilePage">
      <Container53 />
      <Container54 />
    </div>
  );
}

function CardContent2() {
  return (
    <div className="absolute h-[311.781px] left-[1.2px] top-[87.12px] w-[348.143px]" data-name="CardContent">
      <ProfilePage10 />
      <ProfilePage11 />
      <ProfilePage12 />
      <ProfilePage13 />
      <ProfilePage14 />
    </div>
  );
}

function Card8() {
  return (
    <div className="absolute bg-white h-[400.097px] left-[11.98px] rounded-[14px] top-[1346.86px] w-[350.536px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-[1.196px] border-gray-200 border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardTitle1 />
      <CardContent2 />
    </div>
  );
}

function Container55() {
  return (
    <div className="absolute h-[1758.94px] left-0 top-0 w-[374.503px]" data-name="Container">
      <Card />
      <Card1 />
      <Card2 />
      <Container17 />
      <Card7 />
      <Card8 />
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

function Icon16() {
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
        <Icon16 />
      </div>
    </div>
  );
}

function ProfilePage15() {
  return (
    <div className="absolute content-stretch flex h-[31.988px] items-center justify-between left-[25.18px] top-[25.18px] w-[300.171px]" data-name="ProfilePage">
      <CardTitle2 />
      <Button1 />
    </div>
  );
}

function Paragraph19() {
  return (
    <div className="content-stretch flex h-[16.003px] items-start overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="basis-0 font-['Urbanist:Regular',_sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#101828] text-[12px]">Collected West Ham Reward</p>
    </div>
  );
}

function Paragraph20() {
  return (
    <div className="h-[16.003px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] left-0 text-[#4a5565] text-[12px] top-[-1px] w-[156px]">London Stadium • 2 hours ago</p>
    </div>
  );
}

function Container56() {
  return (
    <div className="basis-0 grow h-[32.006px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[4.387e_-5px] h-[32.006px] items-start relative w-full">
        <Paragraph19 />
        <Paragraph20 />
      </div>
    </div>
  );
}

function Paragraph21() {
  return (
    <div className="content-stretch flex h-[16.003px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="basis-0 font-['Urbanist:Regular',_sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#101828] text-[12px] text-right">£10.00</p>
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

function Container57() {
  return (
    <div className="h-[42.345px] relative shrink-0 w-[56.46px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[3.982px] h-[42.345px] items-start relative w-[56.46px]">
        <Paragraph21 />
        <Badge3 />
      </div>
    </div>
  );
}

function ProfilePage16() {
  return (
    <div className="box-border content-stretch flex h-[59.507px] items-start justify-between pb-[1.196px] pt-[7.983px] px-0 relative shrink-0 w-full" data-name="ProfilePage">
      <div aria-hidden="true" className="absolute border-[0px_0px_1.196px] border-gray-100 border-solid inset-0 pointer-events-none" />
      <Container56 />
      <Container57 />
    </div>
  );
}

function Paragraph22() {
  return (
    <div className="content-stretch flex h-[16.003px] items-start overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="basis-0 font-['Urbanist:Regular',_sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#101828] text-[12px]">Redeemed Nero Voucher</p>
    </div>
  );
}

function Paragraph23() {
  return (
    <div className="h-[16.003px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] left-0 text-[#4a5565] text-[12px] top-[-1px] w-[131px]">Oxford Street • 1 day ago</p>
    </div>
  );
}

function Container58() {
  return (
    <div className="basis-0 grow h-[32.006px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[4.387e_-5px] h-[32.006px] items-start relative w-full">
        <Paragraph22 />
        <Paragraph23 />
      </div>
    </div>
  );
}

function Paragraph24() {
  return (
    <div className="content-stretch flex h-[16.003px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="basis-0 font-['Urbanist:Regular',_sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#101828] text-[12px] text-right">15% off</p>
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

function Container59() {
  return (
    <div className="h-[42.345px] relative shrink-0 w-[60.535px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[3.982px] h-[42.345px] items-start relative w-[60.535px]">
        <Paragraph24 />
        <Badge4 />
      </div>
    </div>
  );
}

function ProfilePage17() {
  return (
    <div className="box-border content-stretch flex h-[59.507px] items-start justify-between pb-[1.196px] pt-[7.983px] px-0 relative shrink-0 w-full" data-name="ProfilePage">
      <div aria-hidden="true" className="absolute border-[0px_0px_1.196px] border-gray-100 border-solid inset-0 pointer-events-none" />
      <Container58 />
      <Container59 />
    </div>
  );
}

function Paragraph25() {
  return (
    <div className="content-stretch flex h-[16.003px] items-start overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="basis-0 font-['Urbanist:Regular',_sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#101828] text-[12px]">Collected EmberX Token</p>
    </div>
  );
}

function Paragraph26() {
  return (
    <div className="h-[16.003px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] left-0 text-[#4a5565] text-[12px] top-[-1px] w-[131px]">Central Park • 2 days ago</p>
    </div>
  );
}

function Container60() {
  return (
    <div className="basis-0 grow h-[32.006px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[4.387e_-5px] h-[32.006px] items-start relative w-full">
        <Paragraph25 />
        <Paragraph26 />
      </div>
    </div>
  );
}

function Paragraph27() {
  return (
    <div className="content-stretch flex h-[16.003px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="basis-0 font-['Urbanist:Regular',_sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#101828] text-[12px] text-right">50 EX</p>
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

function Container61() {
  return (
    <div className="h-[42.345px] relative shrink-0 w-[60.554px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[3.982px] h-[42.345px] items-start relative w-[60.554px]">
        <Paragraph27 />
        <Badge5 />
      </div>
    </div>
  );
}

function ProfilePage18() {
  return (
    <div className="h-[58.31px] relative shrink-0 w-full" data-name="ProfilePage">
      <div className="size-full">
        <div className="box-border content-stretch flex h-[58.31px] items-start justify-between pb-0 pt-[7.983px] px-0 relative w-full">
          <Container60 />
          <Container61 />
        </div>
      </div>
    </div>
  );
}

function CardContent3() {
  return (
    <div className="absolute box-border content-stretch flex flex-col gap-[11.984px] h-[225.278px] items-start left-[1.2px] px-[23.986px] py-0 top-[99.12px] w-[348.143px]" data-name="CardContent">
      <ProfilePage16 />
      <ProfilePage17 />
      <ProfilePage18 />
    </div>
  );
}

function Card9() {
  return (
    <div className="absolute bg-white h-[325.596px] left-[11.98px] rounded-[14px] top-[1758.94px] w-[350.536px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-[1.196px] border-gray-200 border-solid inset-0 pointer-events-none rounded-[14px]" />
      <ProfilePage15 />
      <CardContent3 />
    </div>
  );
}

function ProfilePage19() {
  return (
    <div className="bg-gray-50 h-[707.914px] relative shrink-0 w-full" data-name="ProfilePage">
      <Container55 />
      <Card9 />
    </div>
  );
}

function App() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col h-[851.905px] items-start left-0 overflow-clip pb-0 pl-0 pr-[17.947px] top-0 w-[392.451px]" data-name="App">
      <ProfilePage19 />
    </div>
  );
}

function Text4() {
  return (
    <div className="absolute h-[18.003px] left-0 top-[-20000px] w-[23.22px]" data-name="Text">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[18px] left-0 text-[12px] text-neutral-950 text-nowrap top-[-0.8px] whitespace-pre">Mon</p>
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

function Container62() {
  return (
    <div className="h-[48.009px] relative shrink-0 w-[158.18px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col h-[48.009px] items-start relative w-[158.18px]">
        <Heading1 />
        <Paragraph28 />
      </div>
    </div>
  );
}

function Icon17() {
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
        <Icon17 />
      </div>
    </div>
  );
}

function Icon18() {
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

function PrimitiveSpan3() {
  return (
    <div className="absolute content-stretch flex items-start left-[3.98px] overflow-clip rounded-[4.01477e+07px] size-[31.988px] top-[3.98px]" data-name="Primitive.span">
      <PrimitiveImg1 />
    </div>
  );
}

function Container63() {
  return (
    <div className="h-[39.952px] relative rounded-[10px] shrink-0 w-[63.919px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[39.952px] relative w-[63.919px]">
        <Icon18 />
        <PrimitiveSpan3 />
      </div>
    </div>
  );
}

function Container64() {
  return (
    <div className="h-[39.952px] relative shrink-0 w-[111.854px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[11.984px] h-[39.952px] items-center relative w-[111.854px]">
        <Button2 />
        <Container63 />
      </div>
    </div>
  );
}

function Container65() {
  return (
    <div className="h-[48.009px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex h-[48.009px] items-center justify-between relative w-full">
          <Container62 />
          <Container64 />
        </div>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.9)] box-border content-stretch flex flex-col h-[81.175px] items-start left-0 pb-[1.196px] pt-[15.984px] px-[15.984px] top-0 w-[392.451px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[0px_0px_1.196px] border-gray-200 border-solid inset-0 pointer-events-none" />
      <Container65 />
    </div>
  );
}

function Icon19() {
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
    <div className="absolute content-stretch flex flex-col gap-[3.982px] h-[55.936px] items-center justify-center left-[9.23px] top-[7.98px] w-[59.993px]" data-name="Button">
      <Icon19 />
      <Text5 />
    </div>
  );
}

function Icon20() {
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
    <div className="absolute content-stretch flex flex-col gap-[3.982px] h-[55.936px] items-center justify-center left-[87.72px] top-[7.98px] w-[59.993px]" data-name="Button">
      <Icon20 />
      <Text6 />
    </div>
  );
}

function Icon21() {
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
    <div className="absolute content-stretch flex flex-col gap-[3.982px] h-[55.936px] items-center justify-center left-[166.2px] top-[7.98px] w-[59.993px]" data-name="Button">
      <Icon21 />
      <Text7 />
    </div>
  );
}

function Icon22() {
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
    <div className="absolute box-border content-stretch flex flex-col gap-[2.983px] h-[55.936px] items-center justify-center left-[244.68px] pb-[0.999px] pt-0 px-0 top-[7.98px] w-[59.993px]" data-name="Button">
      <Icon22 />
      <Text8 />
    </div>
  );
}

function Icon23() {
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
    <div className="absolute content-stretch flex flex-col gap-[3.982px] h-[55.936px] items-center justify-center left-[323.17px] top-[7.98px] w-[59.993px]" data-name="Button">
      <Icon23 />
      <Text9 />
    </div>
  );
}

function Container66() {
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
    <div className="absolute bg-white box-border content-stretch flex flex-col h-[73.098px] items-start left-0 pb-0 pt-[1.196px] px-0 top-[778.81px] w-[392.451px]" data-name="BottomNavigation">
      <div aria-hidden="true" className="absolute border-[1.196px_0px_0px] border-gray-200 border-solid inset-0 pointer-events-none" />
      <Container66 />
    </div>
  );
}

export default function InitialPageSetup() {
  return (
    <div className="bg-white relative size-full" data-name="Initial Page Setup">
      <App />
      <Text4 />
      <Header />
      <BottomNavigation />
    </div>
  );
}