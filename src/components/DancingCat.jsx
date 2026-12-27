export default function DancingCat({ playing, dance, beat, onToggle }) {
  return (
    <button
      type="button"
      className="stage"
      data-playing={playing}
      style={{ '--beat': `${beat}s` }}
      onClick={onToggle}
      aria-label={playing ? '고양이 멈추기' : '고양이 춤추게 하기'}
    >
      <span className="shadow" />
      {/* key: 춤을 바꾸면 모든 동작이 첫 박자부터 함께 시작한다 */}
      <svg key={dance} className={`cat dance-${dance}`} viewBox="0 0 300 360" aria-hidden="true">
        <path className="tail" d="M196 296c60 10 78-34 56-68-12-18-2-36 14-34" />

        <g className="fur">
          <ellipse cx="116" cy="334" rx="30" ry="16" />
          <ellipse cx="184" cy="334" rx="30" ry="16" />
          <path d="M150 180c50 0 72 62 66 112-4 32-30 46-66 46s-62-14-66-46c-6-50 16-112 66-112z" />
        </g>
        <ellipse className="cream" cx="150" cy="278" rx="38" ry="46" />

        <g className="arm arm-left">
          <path d="M104 226C76 222 58 204 50 178" />
          <circle cx="49" cy="174" r="17" />
        </g>
        <g className="arm arm-right">
          <path d="M196 226c28-4 46-22 54-48" />
          <circle cx="251" cy="174" r="17" />
        </g>

        <g className="head">
          <g className="fur">
            <path d="M72 98 76 22c1-8 8-10 14-5l46 37z" />
            <path d="M228 98l-4-76c-1-8-8-10-14-5l-46 37z" />
            <ellipse cx="150" cy="118" rx="88" ry="76" />
          </g>
          <path className="pink" d="M86 72l3-36 25 20z" />
          <path className="pink" d="M214 72l-3-36-25 20z" />
          <path className="stripe" d="M150 48v26M128 52l4 20M172 52l-4 20M66 112l20 4M66 134l20-2M234 112l-20 4M234 134l-20-2" />
          <ellipse className="cream" cx="150" cy="150" rx="38" ry="27" />
          <g className="eyes">
            <ellipse cx="114" cy="114" rx="13" ry="16" />
            <ellipse cx="186" cy="114" rx="13" ry="16" />
            <circle className="glint" cx="119" cy="108" r="5" />
            <circle className="glint" cx="191" cy="108" r="5" />
          </g>
          <path className="pink" d="M141 134h18c3 0 4 3 2 5l-8 8c-2 2-4 2-6 0l-8-8c-2-2-1-5 2-5z" />
          <path className="mouth" d="M150 148c0 12-16 14-20 5M150 148c0 12 16 14 20 5" />
          <path className="whisker" d="M100 146l-46-6M100 156l-44 8M200 146l46-6M200 156l44 8" />
        </g>

        <path className="scarf" d="M100 186c30 20 70 20 100 0l4 18c-34 22-74 22-108 0z" />
        <circle className="bell" cx="150" cy="214" r="11" />
      </svg>
    </button>
  )
}
