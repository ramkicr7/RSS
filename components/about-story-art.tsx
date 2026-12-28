type Scene = 'family' | 'table';

const descriptions = {
  family: 'A woman standing beside a milk can',
  table: 'Milk pouring into a glass beside a bowl of curd and cubes of paneer',
};

export function AboutStoryArt({ scene }: { scene: Scene }) {
  return (
    <svg className={`about-art about-art-${scene}`} viewBox="0 0 480 400" role="img" aria-label={descriptions[scene]}>
      <rect width="480" height="400" fill="var(--scene-paper)" />
      <path d="M53 333V192a187 187 0 0 1 374 0v141Z" fill="var(--scene-wall)" />
      <path d="M37 333V192a203 203 0 0 1 406 0v141" fill="none" stroke="var(--scene-line)" />
      <circle className="about-art-sun" cx="364" cy="104" r="31" fill="#f5cb75" />
      <path d="M0 328H480V400H0Z" fill="var(--scene-counter)" />
      <path d="M0 330H480M0 378H480" stroke="var(--scene-line)" fill="none" />

      {scene === 'family' && (
        <>
          <path d="M55 264q27-38 68-21 25-41 69-15v100H55Zm253 11q45-67 117-19v72H308Z" fill="#91abad" opacity=".45" />
          <g className="about-art-enter about-art-delay">
            <path d="M88 320q0-76 33-104l34-21 47 1q43 15 61 124Z" fill="#234f67" />
            <path d="m121 216 39-21 58 125h-51Z" fill="#63858b" />
            <path d="m127 218 48 102m25 0-52-112" stroke="#e2bd72" strokeWidth="3" />
            <path d="M144 179v28q17 18 40 0l-1-28Z" fill="#a96c52" />
            <circle cx="124" cy="158" r="21" fill="#677278" />
            <path d="M126 134q3-45 39-44 39 1 46 48l-5 22q-15 33-42 34-28-4-37-42Z" fill="#bd805e" />
            <path d="M127 156q-17-37 10-58 25-22 54-3 17 11 20 41-21-10-35-28-16 24-43 25Z" fill="#627379" />
            <path d="M136 117q20-22 39-16m-44 26q29-11 43-26m10 4 17 17" stroke="#afbab4" strokeWidth="2" fill="none" />
            <circle cx="171" cy="127" r="3" fill="#8b3e35" />
            <path d="M150 139h7m24 0h7m-28 23q10 9 21-1" fill="none" stroke="#663e36" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="133" cy="156" r="4" fill="#f2c573" />
            <circle cx="203" cy="158" r="4" fill="#f2c573" />
          </g>
          <path d="M0 304H480V351H0Z" fill="#946951" />
          <path d="M0 308H480M0 335H480" stroke="#c18f68" fill="none" />
          <g className="about-art-enter about-art-last">
            <path d="M317 272q-27-8-24 12 2 13 22 12m64-25q24-8 23 11-1 14-23 14" stroke="#78989b" strokeWidth="5" fill="none" />
            <path d="M333 250h37v18l14 15v47q-35 11-71 0v-47l20-15Z" fill="#b4c9c3" stroke="#5c848a" strokeWidth="3" />
            <path d="M324 283v42m48-42v43m-60-13q38 8 73 0" fill="none" stroke="#eaf0d9" strokeWidth="3" />
            <ellipse cx="351" cy="251" rx="23" ry="7" fill="#e8ead4" stroke="#5c848a" strokeWidth="3" />
          </g>
        </>
      )}

      {scene === 'table' && (
        <>
          <path d="M77 328q17-40 17-130m-2 57q-40-13-39-40 37 5 39 40m2-23q26-37 45-25-6 29-45 25" fill="#93aa82" stroke="#718a69" strokeWidth="2" />
          <ellipse cx="248" cy="349" rx="171" ry="21" fill="#846e63" opacity=".2" />
          <g className="about-art-enter">
            <path d="M227 175q45 0 68-7l-12 119q-23 11-44 0Z" fill="#d2e4d8" stroke="#648b89" strokeWidth="3" />
            <path d="M234 215q30 7 54-1l-9 69q-20 7-36 0Z" fill="#fff8df" />
            <ellipse cx="261" cy="214" rx="27" ry="5" fill="#fffdf1" />
            <ellipse cx="261" cy="173" rx="34" ry="7" fill="none" stroke="#648b89" strokeWidth="3" />
          </g>
          <g className="about-art-enter about-art-delay">
            <path d="M289 95q5-41 38-37 20 4 20 26-1 17-12 27" fill="none" stroke="#698f8b" strokeWidth="10" />
            <path d="m246 112 23-11 14-35q35 7 58 34l-15 54q-38 10-77-17Z" fill="#92b5a6" stroke="#527a7a" strokeWidth="3" />
            <path d="M256 120q43-2 69 27m-44-77q31 9 55 34" fill="none" stroke="#dce9ce" strokeWidth="3" />
          </g>
          <path className="about-art-pour" d="M249 128q-14 17-7 43l9 40" stroke="#fff9e5" strokeWidth="8" strokeLinecap="round" fill="none" pathLength="1" />
          <g className="about-art-enter about-art-last">
            <path d="M83 285h130q-13 60-64 62-52-2-66-62Z" fill="#30566a" />
            <ellipse cx="148" cy="285" rx="66" ry="17" fill="#fdf4d7" stroke="#30566a" strokeWidth="4" />
            <path d="M118 286q25-12 57-1m-37 5q13-4 27-3" fill="none" stroke="#dacba5" strokeWidth="2" />
            <path d="M99 311q54 23 100 0" fill="none" stroke="#a6c1b0" strokeWidth="3" />
            <ellipse cx="340" cy="337" rx="61" ry="14" fill="#6e9690" />
            <path d="m296 313 24-12 26 11v17l-26 8-24-7Zm46-13 22-12 25 12v17l-25 8-22-8Z" fill="#fff1c7" stroke="#c5a576" strokeWidth="2" />
            <path d="m296 313 24 9 26-10m-26 10v15m22-37 22 9 25-9m-25 9v16" fill="none" stroke="#c5a576" strokeWidth="2" />
          </g>
        </>
      )}
    </svg>
  );
}
