import type { ComponentProps } from "react";
import styled from "styled-components";

const TitleWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 85px;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 5;
`;

const Title = styled.div`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  font-size: 32px;
  letter-spacing: 6px;
  color: rgba(255, 255, 255, 0.87);
  font-weight: 700;
  text-align: center;
  white-space: nowrap;
  pointer-events: none;
  z-index: 1;
`;

const Github = styled.a.attrs({
  children: (
    <svg width="1em" height="1em" viewBox="0 0 22 22" version="1.1">
      <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
        <g transform="translate(-262.000000, -2480.000000)" fill="#ffffff">
          <g transform="translate(252.000000, 2470.000000)">
            <path d="M29.9006449,27.904446 C28.5016932,29.8668872 26.6944882,31.2248797 24.4790301,31.9784237 C24.2211218,32.0272886 24.0325745,31.9931534 23.9133882,31.876018 C23.7942019,31.7588827 23.7346171,31.6119968 23.7346338,31.4353603 L23.7346338,28.3376019 C23.7346338,27.3880159 23.4865017,26.6930482 22.9902375,26.2526987 C23.5347812,26.1938141 24.024319,26.1058042 24.458851,25.9886688 C24.893383,25.8715335 25.3422785,25.680801 25.8055376,25.4164714 C26.2687966,25.1521418 26.6556591,24.8267354 26.9661251,24.4402521 C27.276591,24.0537688 27.5296112,23.5398222 27.7251857,22.8984123 C27.9207602,22.2570024 28.0185475,21.5203805 28.0185475,20.6885464 C28.0185475,19.504056 27.6414612,18.4959023 26.8872886,17.6640854 C27.240536,16.7733669 27.2023419,15.7752328 26.7727063,14.6696833 C26.5050218,14.5813565 26.1181593,14.6352226 25.6121189,14.8312818 C25.1060784,15.0273409 24.6669591,15.2428141 24.2947609,15.4777015 L23.7502256,15.8300324 C22.8622108,15.5757225 21.9454689,15.4485675 21,15.4485675 C20.0545311,15.4485675 19.1377892,15.5757225 18.2497744,15.8300324 C18.0969813,15.7223001 17.8940788,15.5901353 17.641067,15.433538 C17.3880551,15.2769408 16.9892689,15.0884007 16.4447085,14.8679176 C15.9001481,14.6474346 15.4894467,14.5813479 15.2126043,14.6696576 C14.7921266,15.7758408 14.7588206,16.7739749 15.1126863,17.6640597 C14.3585137,18.4958938 13.9814275,19.5040475 13.9814275,20.6885208 C13.9814275,21.5203548 14.0792147,22.2544676 14.2747892,22.8908591 C14.4703637,23.5272505 14.720944,24.0411971 15.0265302,24.4326988 C15.3321164,24.8242005 15.7165391,25.1521076 16.1797981,25.41642 C16.6430571,25.6807325 17.0919527,25.871465 17.5264847,25.9886174 C17.9610167,26.1057699 18.4505545,26.1937799 18.9950982,26.2526473 C18.6131238,26.60467 18.3790461,27.1085884 18.292865,27.7644025 C18.0924107,27.8621152 17.8775846,27.935404 17.6483866,27.984269 C17.4191886,28.0331339 17.1469167,28.0575663 16.831571,28.0575663 C16.5162253,28.0575663 16.203612,27.9523346 15.8937309,27.7418702 C15.5838498,27.5314059 15.3209149,27.2653183 15.1049261,26.9436075 C15.0409082,26.8453183 14.9828981,26.7435589 14.9308959,26.6383293 L14.9308959,26.6383293 L14.9308959,26.6383293" />
          </g>
        </g>
      </g>
    </svg>
  ),
})`
  position: absolute;
  right: 32px;
  top: 22px;
  width: 36px;
  height: 36px;
  font-size: 36px;
  pointer-events: auto;

  svg {
    display: block;
  }
`;

const SvgBackground = () => (
  <svg
    fill="none"
    viewBox="0 0 1920 85"
    width="100%"
    height="100%"
    preserveAspectRatio="none"
    style={{ position: "absolute", inset: 0, zIndex: 0 }}>
    <g clipPath="url(#a)">
      <path
        fill="#3061DB"
        fillOpacity={0.3}
        d="M22 83h344.5v2H22zM378.999 83h345v2h-345zM736.499 83h346v2h-346z"
      />
      <path fill="#3061DB" d="M1 2h76.5v2H1zM81.5 2H89v2h-7.5z" />
      <path fill="#3061DB" fillOpacity={0.3} d="M92.999 2h527v2h-527z" />
      <path fill="#3061DB" d="M625 2h11.5v2H625z" />
      <path fill="#789EFF" fillOpacity={0.28} d="M1223.001 19.5h134V67h-134z" />
      <path
        fill="#3061DB"
        fillRule="evenodd"
        d="M1218.25 55.5v16.25H1236v-2.5h-15.25V55.5h-2.5Zm1.25 15h1.25v-1.25h-1.25v1.25ZM1358 69.25v1.25h1.25v-1.25H1358Zm1.25 2.5h1.25V55.5h-2.5v13.75h-15.25v2.5h16.5ZM1219.5 15.5h-1.25v16.25h2.5V18H1236v-2.5h-16.5Zm0 1.25h1.25V18h-1.25v-1.25ZM1342.75 18v-2.5h17.75v16.25h-2.5V18h1.25v-1.25H1358V18h-15.25Z"
      />
      <g fill="#3061DB" opacity={0.8}>
        <path
          fillOpacity={0.9}
          d="M691.851 19.469h3.44L680.939 29h-3.44l14.352-9.531Z"
        />
        <path
          fillOpacity={0.7}
          d="M698.206 19.469h3.44L687.294 29h-3.44l14.352-9.531Z"
        />
        <path
          fillOpacity={0.5}
          d="M704.56 19.469H708L693.648 29h-3.44l14.352-9.531Z"
        />
      </g>
      <path fill="url(#b)" d="M708 27h400v2H708z" />
    </g>
    <defs>
      <linearGradient
        id="b"
        x1={708}
        x2={1108}
        y1={29}
        y2={29}
        gradientUnits="userSpaceOnUse">
        <stop offset={0} stopColor="#789EFF" stopOpacity={0.302} />
        <stop offset={1} stopColor="#789EFF" stopOpacity={0} />
      </linearGradient>
      <clipPath id="a">
        <path fill="#fff" d="M0 85h1920V0H0v85Z" />
      </clipPath>
    </defs>
  </svg>
);

export default function Headder(props: ComponentProps<typeof TitleWrapper>) {
  return (
    <TitleWrapper {...props}>
      <SvgBackground />
      <Title>云南电力全景感知平台</Title>
      <Github href="https://github.com/knight-L/datav" target="_blank" />
    </TitleWrapper>
  );
}
