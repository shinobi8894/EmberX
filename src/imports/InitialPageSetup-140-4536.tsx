import svgPaths from "./svg-mgbawqpb87";

function PrimitiveButton() {
  return (
    <div className="absolute box-border content-stretch flex gap-[6px] h-[29.352px] items-center justify-center left-[2.99px] px-[9.196px] py-[5.196px] rounded-[14px] top-[3.5px] w-[116.172px]" data-name="Primitive.button">
      <div aria-hidden="true" className="absolute border-[1.196px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <p className="font-['Urbanist:Medium',_sans-serif] font-medium leading-[20px] relative shrink-0 text-[14px] text-neutral-950 text-nowrap whitespace-pre">Overview</p>
    </div>
  );
}

function PrimitiveButton1() {
  return (
    <div className="absolute bg-white box-border content-stretch flex gap-[6px] h-[29.352px] items-center justify-center left-[119.16px] px-[9.196px] py-[5.196px] rounded-[14px] top-[3.5px] w-[116.172px]" data-name="Primitive.button">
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

function Icon() {
  return (
    <div className="absolute left-0 size-[19.985px] top-0" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_140_4540)" id="Icon">
          <path d={svgPaths.p355f5680} id="Vector" stroke="var(--stroke-0, #FF6900)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66543" />
        </g>
        <defs>
          <clipPath id="clip0_140_4540">
            <rect fill="white" height="19.9852" width="19.9852" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function CardTitle() {
  return (
    <div className="absolute h-[19.985px] left-[25.18px] top-[25.18px] w-[304.134px]" data-name="CardTitle">
      <Icon />
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] left-[27.97px] text-[16px] text-neutral-950 text-nowrap top-[0.59px] whitespace-pre">Streaks In Progress</p>
    </div>
  );
}

function Container() {
  return (
    <div className="bg-[#fe9a00] relative rounded-[4.01477e+07px] shrink-0 size-[47.991px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[47.991px]">
        <p className="font-['Urbanist:Regular',_sans-serif] font-normal leading-[28px] relative shrink-0 text-[20px] text-nowrap text-white whitespace-pre">☕</p>
      </div>
    </div>
  );
}

function Heading4() {
  return (
    <div className="absolute h-[24.005px] left-0 top-0 w-[88.615px]" data-name="Heading 4">
      <p className="absolute font-['Urbanist:Medium',_sans-serif] font-medium leading-[24px] left-0 text-[#101828] text-[16px] text-nowrap top-[-0.61px] whitespace-pre">Nero Caffè</p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="absolute h-[20.004px] left-0 top-[24px] w-[88.615px]" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[20px] left-0 text-[#6a7282] text-[14px] text-nowrap top-[-0.8px] whitespace-pre">{`Coffee & Food`}</p>
    </div>
  );
}

function Container1() {
  return (
    <div className="h-[44.009px] relative shrink-0 w-[88.615px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[44.009px] relative w-[88.615px]">
        <Heading4 />
        <Paragraph />
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="h-[47.991px] relative shrink-0 w-[148.59px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[11.984px] h-[47.991px] items-center relative w-[148.59px]">
        <Container />
        <Container1 />
      </div>
    </div>
  );
}

function Badge() {
  return (
    <div className="bg-[#ffedd4] h-[22.36px] relative rounded-[8px] shrink-0 w-[73.678px]" data-name="Badge">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[4px] h-[22.36px] items-center justify-center overflow-clip px-[9.196px] py-[3.196px] relative rounded-[inherit] w-[73.678px]">
        <p className="font-['Urbanist:Medium',_sans-serif] font-medium leading-[16px] relative shrink-0 text-[#9f2d00] text-[12px] text-nowrap whitespace-pre">2 days left</p>
      </div>
      <div aria-hidden="true" className="absolute border-[1.196px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex h-[47.991px] items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container2 />
      <Badge />
    </div>
  );
}

function Text() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-[51.992px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20.004px] relative w-[51.992px]">
        <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[20px] left-0 text-[#4a5565] text-[14px] text-nowrap top-[-0.8px] whitespace-pre">Progress</p>
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-[53.525px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20.004px] relative w-[53.525px]">
        <p className="absolute font-['Urbanist:Medium',_sans-serif] font-medium leading-[20px] left-0 text-[14px] text-neutral-950 top-[-0.8px] w-[54px]">5/7 days</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex h-[20.004px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Text />
      <Text1 />
    </div>
  );
}

function Container5() {
  return <div className="bg-[#ff6900] h-[7.983px] shrink-0 w-full" data-name="Container" />;
}

function PrimitiveDiv() {
  return (
    <div className="bg-[rgba(255,105,0,0.2)] box-border content-stretch flex flex-col h-[7.983px] items-start overflow-clip pr-[77.078px] py-0 relative rounded-[4.01477e+07px] shrink-0 w-full" data-name="Primitive.div">
      <Container5 />
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col gap-[7.983px] h-[35.97px] items-start relative shrink-0 w-full" data-name="Container">
      <Container4 />
      <PrimitiveDiv />
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[15.984px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_140_4547)" id="Icon">
          <path d={svgPaths.p7bda000} id="Vector" stroke="var(--stroke-0, #00A63E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
          <path d={svgPaths.peb99900} id="Vector_2" stroke="var(--stroke-0, #00A63E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
          <path d={svgPaths.p3b486880} id="Vector_3" stroke="var(--stroke-0, #00A63E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
        </g>
        <defs>
          <clipPath id="clip0_140_4547">
            <rect fill="white" height="15.9844" width="15.9844" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text2() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-[50.197px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20.004px] relative w-[50.197px]">
        <p className="absolute font-['Urbanist:Medium',_sans-serif] font-medium leading-[20px] left-0 text-[#016630] text-[14px] text-nowrap top-[-0.8px] whitespace-pre">Reward:</p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex gap-[7.983px] h-[20.004px] items-center relative shrink-0 w-full" data-name="Container">
      <Icon1 />
      <Text2 />
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[20px] left-0 text-[#008236] text-[14px] text-nowrap top-[-0.8px] whitespace-pre">Free Premium Blend for a Week</p>
    </div>
  );
}

function Container8() {
  return (
    <div className="bg-green-50 h-[67.957px] relative rounded-[10px] shrink-0 w-full" data-name="Container">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[3.982px] h-[67.957px] items-start pb-0 pt-[11.984px] px-[11.984px] relative w-full">
          <Container7 />
          <Paragraph1 />
        </div>
      </div>
    </div>
  );
}

function ProfilePage() {
  return (
    <div className="h-[210.247px] relative rounded-[10px] shrink-0 w-full" data-name="ProfilePage">
      <div aria-hidden="true" className="absolute border-[1.196px] border-gray-200 border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[11.984px] h-[210.247px] items-start pb-[1.196px] pt-[17.181px] px-[17.181px] relative w-full">
          <Container3 />
          <Container6 />
          <Container8 />
        </div>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="bg-[#155dfc] relative rounded-[4.01477e+07px] shrink-0 size-[47.991px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[47.991px]">
        <p className="font-['Urbanist:Regular',_sans-serif] font-normal leading-[28px] relative shrink-0 text-[20px] text-nowrap text-white whitespace-pre">⚽</p>
      </div>
    </div>
  );
}

function Heading5() {
  return (
    <div className="h-[24.005px] relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute font-['Urbanist:Medium',_sans-serif] font-medium leading-[24px] left-0 text-[#101828] text-[16px] text-nowrap top-[-0.61px] whitespace-pre">West Ham United</p>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[20px] left-0 text-[#6a7282] text-[14px] text-nowrap top-[-0.8px] whitespace-pre">Sports</p>
    </div>
  );
}

function Container10() {
  return (
    <div className="h-[44.009px] relative shrink-0 w-[121.968px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[5.722e_-6px] h-[44.009px] items-start relative w-[121.968px]">
        <Heading5 />
        <Paragraph2 />
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="h-[47.991px] relative shrink-0 w-[181.942px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[11.984px] h-[47.991px] items-center relative w-[181.942px]">
        <Container9 />
        <Container10 />
      </div>
    </div>
  );
}

function Badge1() {
  return (
    <div className="bg-[#ffedd4] h-[22.36px] relative rounded-[8px] shrink-0 w-[73.678px]" data-name="Badge">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[4px] h-[22.36px] items-center justify-center overflow-clip px-[9.196px] py-[3.196px] relative rounded-[inherit] w-[73.678px]">
        <p className="font-['Urbanist:Medium',_sans-serif] font-medium leading-[16px] relative shrink-0 text-[#9f2d00] text-[12px] text-nowrap whitespace-pre">2 days left</p>
      </div>
      <div aria-hidden="true" className="absolute border-[1.196px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex h-[47.991px] items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container11 />
      <Badge1 />
    </div>
  );
}

function Text3() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-[51.992px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20.004px] relative w-[51.992px]">
        <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[20px] left-0 text-[#4a5565] text-[14px] text-nowrap top-[-0.8px] whitespace-pre">Progress</p>
      </div>
    </div>
  );
}

function Text4() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-[52.945px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20.004px] relative w-[52.945px]">
        <p className="absolute font-['Urbanist:Medium',_sans-serif] font-medium leading-[20px] left-0 text-[14px] text-neutral-950 top-[-0.8px] w-[53px]">3/5 days</p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex h-[20.004px] items-center justify-between relative w-full">
          <Text3 />
          <Text4 />
        </div>
      </div>
    </div>
  );
}

function Container14() {
  return <div className="bg-[#ff6900] h-[7.983px] shrink-0 w-full" data-name="Container" />;
}

function PrimitiveDiv1() {
  return (
    <div className="bg-[rgba(255,105,0,0.2)] box-border content-stretch flex flex-col h-[7.983px] items-start overflow-clip pr-[107.909px] py-0 relative rounded-[4.01477e+07px] shrink-0 w-full" data-name="Primitive.div">
      <Container14 />
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex flex-col gap-[7.983px] h-[35.97px] items-start relative shrink-0 w-full" data-name="Container">
      <Container13 />
      <PrimitiveDiv1 />
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[15.984px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_140_4547)" id="Icon">
          <path d={svgPaths.p7bda000} id="Vector" stroke="var(--stroke-0, #00A63E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
          <path d={svgPaths.peb99900} id="Vector_2" stroke="var(--stroke-0, #00A63E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
          <path d={svgPaths.p3b486880} id="Vector_3" stroke="var(--stroke-0, #00A63E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
        </g>
        <defs>
          <clipPath id="clip0_140_4547">
            <rect fill="white" height="15.9844" width="15.9844" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text5() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-[50.197px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20.004px] relative w-[50.197px]">
        <p className="absolute font-['Urbanist:Medium',_sans-serif] font-medium leading-[20px] left-0 text-[#016630] text-[14px] text-nowrap top-[-0.8px] whitespace-pre">Reward:</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex gap-[7.983px] h-[20.004px] items-center relative shrink-0 w-full" data-name="Container">
      <Icon2 />
      <Text5 />
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[20px] left-0 text-[#008236] text-[14px] text-nowrap top-[-0.8px] whitespace-pre">VIP Match Experience</p>
    </div>
  );
}

function Container17() {
  return (
    <div className="bg-green-50 h-[67.957px] relative rounded-[10px] shrink-0 w-full" data-name="Container">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[3.982px] h-[67.957px] items-start pb-0 pt-[11.984px] px-[11.984px] relative w-full">
          <Container16 />
          <Paragraph3 />
        </div>
      </div>
    </div>
  );
}

function ProfilePage1() {
  return (
    <div className="h-[210.247px] relative rounded-[10px] shrink-0 w-full" data-name="ProfilePage">
      <div aria-hidden="true" className="absolute border-[1.196px] border-gray-200 border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[11.984px] h-[210.247px] items-start pb-[1.196px] pt-[17.181px] px-[17.181px] relative w-full">
          <Container12 />
          <Container15 />
          <Container17 />
        </div>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="bg-[#e7000b] relative rounded-[4.01477e+07px] shrink-0 size-[47.991px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[47.991px]">
        <p className="font-['Urbanist:Regular',_sans-serif] font-normal leading-[28px] relative shrink-0 text-[20px] text-nowrap text-white whitespace-pre">🌯</p>
      </div>
    </div>
  );
}

function Heading6() {
  return (
    <div className="h-[24.005px] relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute font-['Urbanist:Medium',_sans-serif] font-medium leading-[24px] left-0 text-[#101828] text-[16px] text-nowrap top-[-0.61px] whitespace-pre">Chipotle</p>
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[20px] left-0 text-[#6a7282] text-[14px] text-nowrap top-[-0.8px] whitespace-pre">{`Coffee & Food`}</p>
    </div>
  );
}

function Container19() {
  return (
    <div className="h-[44.009px] relative shrink-0 w-[88.615px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[5.722e_-6px] h-[44.009px] items-start relative w-[88.615px]">
        <Heading6 />
        <Paragraph4 />
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="h-[47.991px] relative shrink-0 w-[148.59px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[11.984px] h-[47.991px] items-center relative w-[148.59px]">
        <Container18 />
        <Container19 />
      </div>
    </div>
  );
}

function Badge2() {
  return (
    <div className="bg-[#ffedd4] h-[22.36px] relative rounded-[8px] shrink-0 w-[73.454px]" data-name="Badge">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[4px] h-[22.36px] items-center justify-center overflow-clip px-[9.196px] py-[3.196px] relative rounded-[inherit] w-[73.454px]">
        <p className="font-['Urbanist:Medium',_sans-serif] font-medium leading-[16px] relative shrink-0 text-[#9f2d00] text-[12px] text-nowrap whitespace-pre">9 days left</p>
      </div>
      <div aria-hidden="true" className="absolute border-[1.196px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex h-[47.991px] items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container20 />
      <Badge2 />
    </div>
  );
}

function Text6() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-[51.992px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20.004px] relative w-[51.992px]">
        <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[20px] left-0 text-[#4a5565] text-[14px] text-nowrap top-[-0.8px] whitespace-pre">Progress</p>
      </div>
    </div>
  );
}

function Text7() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-[54.441px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20.004px] relative w-[54.441px]">
        <p className="absolute font-['Urbanist:Medium',_sans-serif] font-medium leading-[20px] left-0 text-[14px] text-neutral-950 top-[-0.8px] w-[55px]">1/10 days</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex h-[20.004px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Text6 />
      <Text7 />
    </div>
  );
}

function Container23() {
  return <div className="bg-[#ff6900] h-[7.983px] shrink-0 w-full" data-name="Container" />;
}

function PrimitiveDiv2() {
  return (
    <div className="bg-[rgba(255,105,0,0.2)] box-border content-stretch flex flex-col h-[7.983px] items-start overflow-clip pr-[242.795px] py-0 relative rounded-[4.01477e+07px] shrink-0 w-full" data-name="Primitive.div">
      <Container23 />
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex flex-col gap-[7.983px] h-[35.97px] items-start relative shrink-0 w-full" data-name="Container">
      <Container22 />
      <PrimitiveDiv2 />
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[15.984px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_140_4547)" id="Icon">
          <path d={svgPaths.p7bda000} id="Vector" stroke="var(--stroke-0, #00A63E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
          <path d={svgPaths.peb99900} id="Vector_2" stroke="var(--stroke-0, #00A63E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
          <path d={svgPaths.p3b486880} id="Vector_3" stroke="var(--stroke-0, #00A63E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33204" />
        </g>
        <defs>
          <clipPath id="clip0_140_4547">
            <rect fill="white" height="15.9844" width="15.9844" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text8() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-[50.197px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20.004px] relative w-[50.197px]">
        <p className="absolute font-['Urbanist:Medium',_sans-serif] font-medium leading-[20px] left-0 text-[#016630] text-[14px] text-nowrap top-[-0.8px] whitespace-pre">Reward:</p>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex gap-[7.983px] h-[20.004px] items-center relative shrink-0 w-full" data-name="Container">
      <Icon3 />
      <Text8 />
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[20px] left-0 text-[#008236] text-[14px] text-nowrap top-[-0.8px] whitespace-pre">Free Burrito Bowl Weekly</p>
    </div>
  );
}

function Container26() {
  return (
    <div className="bg-green-50 h-[67.957px] relative rounded-[10px] shrink-0 w-full" data-name="Container">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[3.982px] h-[67.957px] items-start pb-0 pt-[11.984px] px-[11.984px] relative w-full">
          <Container25 />
          <Paragraph5 />
        </div>
      </div>
    </div>
  );
}

function ProfilePage2() {
  return (
    <div className="h-[210.247px] relative rounded-[10px] shrink-0 w-full" data-name="ProfilePage">
      <div aria-hidden="true" className="absolute border-[1.196px] border-gray-200 border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[11.984px] h-[210.247px] items-start pb-[1.196px] pt-[17.181px] px-[17.181px] relative w-full">
          <Container21 />
          <Container24 />
          <Container26 />
        </div>
      </div>
    </div>
  );
}

function CardContent() {
  return (
    <div className="absolute box-border content-stretch flex flex-col gap-[15.984px] h-[686.695px] items-start left-[1.2px] px-[23.986px] py-0 top-[75.14px] w-[352.106px]" data-name="CardContent">
      <ProfilePage />
      <ProfilePage1 />
      <ProfilePage2 />
    </div>
  );
}

function Card() {
  return (
    <div className="bg-white h-[763.028px] relative rounded-[14px] shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[1.196px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardTitle />
      <CardContent />
    </div>
  );
}

function Icon4() {
  return (
    <div className="absolute left-0 size-[19.985px] top-0" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_140_4543)" id="Icon">
          <path d={svgPaths.p1a67a080} id="Vector" stroke="var(--stroke-0, #00C950)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66543" />
          <path d={svgPaths.p3ef32600} id="Vector_2" stroke="var(--stroke-0, #00C950)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66543" />
        </g>
        <defs>
          <clipPath id="clip0_140_4543">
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
      <Icon4 />
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] left-[27.97px] text-[16px] text-neutral-950 text-nowrap top-[0.59px] whitespace-pre">Completed Campaigns</p>
    </div>
  );
}

function Container27() {
  return (
    <div className="bg-black h-[39.989px] relative rounded-[4.01477e+07px] shrink-0 w-[36.961px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[39.989px] items-center justify-center relative w-[36.961px]">
        <p className="font-['Urbanist:Regular',_sans-serif] font-normal leading-[24px] relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre">👟</p>
      </div>
    </div>
  );
}

function Heading7() {
  return (
    <div className="h-[24.005px] relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute font-['Urbanist:Medium',_sans-serif] font-medium leading-[24px] left-0 text-[#101828] text-[16px] text-nowrap top-[-0.61px] whitespace-pre">Nike</p>
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="h-[40.008px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[20px] left-0 text-[#00a63e] text-[14px] top-[-0.8px] w-[79px]">7-day streak completed</p>
    </div>
  );
}

function Container28() {
  return (
    <div className="h-[64.013px] relative shrink-0 w-[137.242px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[6.676e_-5px] h-[64.013px] items-start relative w-[137.242px]">
        <Heading7 />
        <Paragraph6 />
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="absolute content-stretch flex gap-[11.984px] h-[64.013px] items-center left-0 top-0 w-[186.186px]" data-name="Container">
      <Container27 />
      <Container28 />
    </div>
  );
}

function Badge3() {
  return (
    <div className="absolute bg-[#00a63e] h-[22.36px] left-[20.6px] rounded-[8px] top-[2.8px] w-[62.984px]" data-name="Badge">
      <div className="h-[22.36px] overflow-clip relative rounded-[inherit] w-[62.984px]">
        <p className="absolute font-['Urbanist:Medium',_sans-serif] font-medium leading-[16px] left-[54.18px] text-[12px] text-nowrap text-right text-white top-[2.18px] translate-x-[-100%] whitespace-pre">Claimed</p>
      </div>
      <div aria-hidden="true" className="absolute border-[1.196px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="absolute h-[32.006px] left-0 top-[29.15px] w-[83.586px]" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] left-[83.81px] text-[#00a63e] text-[12px] text-right top-[-1px] translate-x-[-100%] w-[47px]">Reward unlocked</p>
    </div>
  );
}

function Container30() {
  return (
    <div className="absolute h-[61.152px] left-[186.19px] top-[1.42px] w-[83.586px]" data-name="Container">
      <Badge3 />
      <Paragraph7 />
    </div>
  );
}

function Container31() {
  return (
    <div className="h-[64.013px] relative shrink-0 w-full" data-name="Container">
      <Container29 />
      <Container30 />
    </div>
  );
}

function Paragraph8() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Medium',_sans-serif] font-medium leading-[20px] left-0 text-[#016630] text-[14px] text-nowrap top-[-0.8px] whitespace-pre">25% Off Next Purchase</p>
    </div>
  );
}

function Container32() {
  return (
    <div className="bg-green-100 h-[43.971px] relative rounded-[10px] shrink-0 w-full" data-name="Container">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col h-[43.971px] items-start pb-0 pt-[11.984px] px-[11.984px] relative w-full">
          <Paragraph8 />
        </div>
      </div>
    </div>
  );
}

function ProfilePage3() {
  return (
    <div className="bg-green-50 h-[154.329px] relative rounded-[10px] shrink-0 w-full" data-name="ProfilePage">
      <div aria-hidden="true" className="absolute border-[#b9f8cf] border-[1.196px] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[11.984px] h-[154.329px] items-start pb-[1.196px] pt-[17.181px] px-[17.181px] relative w-full">
          <Container31 />
          <Container32 />
        </div>
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="bg-[#00a63e] h-[39.989px] relative rounded-[4.01477e+07px] shrink-0 w-[36.418px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[39.989px] items-center justify-center relative w-[36.418px]">
        <p className="font-['Urbanist:Regular',_sans-serif] font-normal leading-[24px] relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre">🌟</p>
      </div>
    </div>
  );
}

function Heading8() {
  return (
    <div className="absolute h-[24.005px] left-0 top-0 w-[138.924px]" data-name="Heading 4">
      <p className="absolute font-['Urbanist:Medium',_sans-serif] font-medium leading-[24px] left-0 text-[#101828] text-[16px] text-nowrap top-[-0.61px] whitespace-pre">Starbucks</p>
    </div>
  );
}

function Paragraph9() {
  return (
    <div className="absolute h-[40.008px] left-0 top-[24px] w-[138.924px]" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[20px] left-0 text-[#00a63e] text-[14px] top-[-0.8px] w-[83px]">14-day streak completed</p>
    </div>
  );
}

function Container34() {
  return (
    <div className="h-[64.013px] relative shrink-0 w-[138.924px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[64.013px] relative w-[138.924px]">
        <Heading8 />
        <Paragraph9 />
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="absolute content-stretch flex gap-[11.984px] h-[64.013px] items-center left-0 top-0 w-[187.326px]" data-name="Container">
      <Container33 />
      <Container34 />
    </div>
  );
}

function Badge4() {
  return (
    <div className="absolute bg-[#00a63e] h-[22.36px] left-[19.46px] rounded-[8px] top-[2.8px] w-[62.984px]" data-name="Badge">
      <div className="h-[22.36px] overflow-clip relative rounded-[inherit] w-[62.984px]">
        <p className="absolute font-['Urbanist:Medium',_sans-serif] font-medium leading-[16px] left-[54.18px] text-[12px] text-nowrap text-right text-white top-[2.18px] translate-x-[-100%] whitespace-pre">Claimed</p>
      </div>
      <div aria-hidden="true" className="absolute border-[1.196px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Paragraph10() {
  return (
    <div className="absolute h-[32.006px] left-0 top-[29.15px] w-[82.446px]" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] left-[82.67px] text-[#00a63e] text-[12px] text-right top-[-1px] translate-x-[-100%] w-[47px]">Reward unlocked</p>
    </div>
  );
}

function Container36() {
  return (
    <div className="absolute h-[61.152px] left-[187.33px] top-[1.42px] w-[82.446px]" data-name="Container">
      <Badge4 />
      <Paragraph10 />
    </div>
  );
}

function Container37() {
  return (
    <div className="h-[64.013px] relative shrink-0 w-full" data-name="Container">
      <Container35 />
      <Container36 />
    </div>
  );
}

function Paragraph11() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Medium',_sans-serif] font-medium leading-[20px] left-0 text-[#016630] text-[14px] text-nowrap top-[-0.8px] whitespace-pre">Gold Status Upgrade</p>
    </div>
  );
}

function Container38() {
  return (
    <div className="bg-green-100 h-[43.971px] relative rounded-[10px] shrink-0 w-full" data-name="Container">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col h-[43.971px] items-start pb-0 pt-[11.984px] px-[11.984px] relative w-full">
          <Paragraph11 />
        </div>
      </div>
    </div>
  );
}

function ProfilePage4() {
  return (
    <div className="bg-green-50 h-[154.329px] relative rounded-[10px] shrink-0 w-full" data-name="ProfilePage">
      <div aria-hidden="true" className="absolute border-[#b9f8cf] border-[1.196px] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[11.984px] h-[154.329px] items-start pb-[1.196px] pt-[17.181px] px-[17.181px] relative w-full">
          <Container37 />
          <Container38 />
        </div>
      </div>
    </div>
  );
}

function CardContent1() {
  return (
    <div className="absolute box-border content-stretch flex flex-col gap-[15.985px] h-[348.629px] items-start left-[1.2px] px-[23.986px] py-0 top-[75.14px] w-[352.106px]" data-name="CardContent">
      <ProfilePage3 />
      <ProfilePage4 />
    </div>
  );
}

function Card1() {
  return (
    <div className="bg-white h-[424.962px] relative rounded-[14px] shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[1.196px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardTitle1 />
      <CardContent1 />
    </div>
  );
}

function TabPanel() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[354.499px]" data-name="Tab Panel">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[23.986px] h-full items-start relative w-[354.499px]">
        <Card />
        <Card1 />
      </div>
    </div>
  );
}

function PrimitiveDiv3() {
  return (
    <div className="bg-gray-50 content-stretch flex flex-col gap-[31.969px] h-[1279.93px] items-start relative shrink-0 w-full" data-name="Primitive.div">
      <TabList />
      <TabPanel />
    </div>
  );
}

function MainApp() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col h-[851.905px] items-start left-0 overflow-clip pb-0 pl-[15.984px] pr-[33.932px] pt-[95.981px] top-0 w-[404.416px]" data-name="MainApp">
      <PrimitiveDiv3 />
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

function Paragraph12() {
  return (
    <div className="h-[20.004px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Urbanist:Regular',_sans-serif] font-normal leading-[20px] left-0 text-[#4a5565] text-[14px] text-nowrap top-[-0.8px] whitespace-pre">Level 3 Explorer</p>
    </div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex flex-col h-[48.009px] items-start relative shrink-0 w-full" data-name="Container">
      <Heading1 />
      <Paragraph12 />
    </div>
  );
}

function Header() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.9)] box-border content-stretch flex flex-col h-[81.175px] items-start left-0 pb-[1.196px] pl-[15.984px] pr-[293.478px] pt-[15.984px] top-0 w-[404.416px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[0px_0px_1.196px] border-gray-200 border-solid inset-0 pointer-events-none" />
      <Container39 />
    </div>
  );
}

function Icon5() {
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

function Text9() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-[24.304px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16.003px] items-start relative w-[24.304px]">
        <p className="font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-nowrap whitespace-pre">Map</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3.982px] h-[55.936px] items-center justify-center left-[10.43px] top-[7.98px] w-[59.993px]" data-name="Button">
      <Icon5 />
      <Text9 />
    </div>
  );
}

function Icon6() {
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

function Text10() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-[31.782px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16.003px] items-start relative w-[31.782px]">
        <p className="font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-nowrap whitespace-pre">Wallet</p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3.982px] h-[55.936px] items-center justify-center left-[91.31px] top-[7.98px] w-[59.993px]" data-name="Button">
      <Icon6 />
      <Text10 />
    </div>
  );
}

function Icon7() {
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

function Text11() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-[27.557px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16.003px] items-start relative w-[27.557px]">
        <p className="font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-nowrap whitespace-pre">Shop</p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3.982px] h-[55.936px] items-center justify-center left-[172.18px] top-[7.98px] w-[59.993px]" data-name="Button">
      <Icon7 />
      <Text11 />
    </div>
  );
}

function Icon8() {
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

function Text12() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-[31.969px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16.003px] items-start relative w-[31.969px]">
        <p className="font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] relative shrink-0 text-[#ff6900] text-[12px] text-nowrap whitespace-pre">Profile</p>
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div className="absolute box-border content-stretch flex flex-col gap-[2.983px] h-[55.936px] items-center justify-center left-[253.06px] pb-[0.999px] pt-0 px-0 top-[7.98px] w-[59.993px]" data-name="Button">
      <Icon8 />
      <Text12 />
    </div>
  );
}

function Icon9() {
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

function Text13() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-[42.775px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16.003px] items-start relative w-[42.775px]">
        <p className="font-['Urbanist:Regular',_sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-nowrap whitespace-pre">Settings</p>
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3.982px] h-[55.936px] items-center justify-center left-[333.93px] top-[7.98px] w-[59.993px]" data-name="Button">
      <Icon9 />
      <Text13 />
    </div>
  );
}

function Container40() {
  return (
    <div className="h-[71.902px] relative shrink-0 w-full" data-name="Container">
      <Button />
      <Button1 />
      <Button2 />
      <Button3 />
      <Button4 />
    </div>
  );
}

function BottomNavigation() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col h-[73.098px] items-start left-0 pb-0 pt-[1.196px] px-0 top-[778.81px] w-[404.416px]" data-name="BottomNavigation">
      <div aria-hidden="true" className="absolute border-[1.196px_0px_0px] border-gray-200 border-solid inset-0 pointer-events-none" />
      <Container40 />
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