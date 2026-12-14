import type { ReactNode } from "react"

import type { Tone } from "@/lib/projects"

// A drawn picture of each project's product: a browser window with the
// kind of screen it has. Shown when the CMS has no screenshot, so every
// card and project page has a picture. The data in it is made up.

const ink = "#eeebe4"
const soft = "#a9a59b"
const muted = "#8c887e"
const panel = "#141412"
const panel2 = "#1b1a17"
const line = "#33312c"
const mono = "var(--font-mono)"
const sans = "var(--font-sans)"

export const toneAccent: Record<Tone, string> = {
  amber: "#FFA552",
  blue: "#8CC8FF",
  sand: "#E9D8A6",
  green: "#9FE0B4",
}

type TextProps = {
  x: number
  y: number
  size?: number
  fill?: string
  font?: string
  weight?: number
  anchor?: "start" | "middle" | "end"
  children: ReactNode
}

function T({ x, y, size = 12, fill = soft, font = mono, weight = 400, anchor = "start", children }: TextProps) {
  return (
    <text x={x} y={y} fontSize={size} fill={fill} fontFamily={font} fontWeight={weight} textAnchor={anchor}>
      {children}
    </text>
  )
}

// The browser window every picture is drawn in
function Window({ id, url, accent, children }: { id: string; url: string; accent: string; children: ReactNode }) {
  return (
    <g>
      <defs>
        <filter id={`shadow-${id}`} x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#000" floodOpacity="0.55" />
        </filter>
        <clipPath id={`clip-${id}`}>
          <rect x="96" y="44" width="768" height="412" rx="14" />
        </clipPath>
      </defs>
      <rect x="96" y="44" width="768" height="412" rx="14" fill={panel} stroke={line} filter={`url(#shadow-${id})`} />
      <g clipPath={`url(#clip-${id})`}>
        <rect x="96" y="44" width="768" height="36" fill={panel2} />
        <line x1="96" y1="80" x2="864" y2="80" stroke={line} />
        <circle cx="118" cy="62" r="5" fill="#4a4740" />
        <circle cx="136" cy="62" r="5" fill="#4a4740" />
        <circle cx="154" cy="62" r="5" fill="#4a4740" />
        <rect x="360" y="52" width="240" height="20" rx="10" fill={panel} stroke={line} />
        <circle cx="374" cy="62" r="3" fill={accent} />
        <T x={386} y={66} size={10.5} fill={muted}>
          {url}
        </T>
        {children}
      </g>
    </g>
  )
}

function Chip({ x, y, text, color, fill = false }: { x: number; y: number; text: string; color: string; fill?: boolean }) {
  const width = text.length * 6.6 + 16
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={18}
        rx={9}
        fill={fill ? color : `${color}1f`}
        stroke={fill ? "none" : `${color}66`}
      />
      <T x={x + width / 2} y={y + 12.5} size={9.5} fill={fill ? "#121210" : color} anchor="middle">
        {text}
      </T>
    </g>
  )
}

// finik.pay: the payments admin panel and a QR payment on a phone
function Finik({ accent }: { accent: string }) {
  const bars = [38, 52, 44, 66, 58, 74, 62, 80, 70, 92, 84, 100, 88, 96]
  const rows = [
    ["QR · Kassa 04", "+1 250", "PAID", accent],
    ["Web SDK · Shop", "+8 900", "PAID", accent],
    ["Payout · Bank", "−42 000", "PENDING", soft],
  ] as const
  // A fixed pattern, so the QR code looks the same on every render
  const qr = "1110111100101110110111001011101100101101011110011010111011110010111"
  return (
    <>
      <Window id="finik" url="finik.pay / admin" accent={accent}>
        <rect x="96" y="80" width="160" height="376" fill={panel2} />
        <line x1="256" y1="80" x2="256" y2="456" stroke={line} />
        <T x={116} y={112} size={15} fill={accent} weight={600}>
          finik.pay
        </T>
        {["Dashboard", "Transactions", "Accounts", "Fees", "Docs"].map((item, i) => (
          <g key={item}>
            {i === 1 && <rect x="106" y={130 + i * 34} width="140" height="26" rx="7" fill={`${accent}1f`} />}
            <rect x="118" y={139 + i * 34} width="8" height="8" rx="2" fill={i === 1 ? accent : "#4a4740"} />
            <T x={134} y={147 + i * 34} size={11.5} fill={i === 1 ? ink : muted}>
              {item}
            </T>
          </g>
        ))}

        <T x={280} y={116} size={18} fill={ink} font={sans} weight={600}>
          Transactions
        </T>
        <Chip x={566} y={102} text="TODAY" color={accent} />
        {[
          ["TURNOVER", "1 284 500"],
          ["PAYMENTS", "3 412"],
          ["SUCCESS", "99.2%"],
        ].map(([label, value], i) => (
          <g key={label}>
            <rect x={280 + i * 152} y="132" width="140" height="64" rx="10" fill={panel2} stroke={line} />
            <T x={294 + i * 152} y={154} size={9.5} fill={muted}>
              {label}
            </T>
            <T x={294 + i * 152} y={182} size={19} fill={i === 0 ? accent : ink} font={sans} weight={600}>
              {value}
            </T>
          </g>
        ))}

        <rect x="280" y="210" width="444" height="104" rx="10" fill={panel2} stroke={line} />
        {bars.map((height, i) => (
          <rect
            key={i}
            x={296 + i * 30}
            y={300 - height * 0.72}
            width="18"
            height={height * 0.72}
            rx="4"
            fill={accent}
            opacity={0.35 + (i / bars.length) * 0.65}
          />
        ))}

        {rows.map(([name, amount, status, color], i) => (
          <g key={name}>
            <line x1="280" y1={340 + i * 36} x2="724" y2={340 + i * 36} stroke={line} />
            <T x={280} y={362 + i * 36} size={11.5} fill={ink}>
              {name}
            </T>
            <T x={520} y={362 + i * 36} size={11.5} fill={amount.startsWith("+") ? ink : soft} anchor="end">
              {amount}
            </T>
            <Chip x={560} y={349 + i * 36} text={status} color={color} />
          </g>
        ))}
      </Window>

      <g filter="url(#shadow-finik)">
        <rect x="742" y="150" width="168" height="282" rx="22" fill={panel2} stroke={`${accent}80`} />
        <rect x="806" y="160" width="40" height="5" rx="2.5" fill="#4a4740" />
        <T x={826} y={192} size={9.5} fill={muted} anchor="middle">
          PAY TO SHOP
        </T>
        <T x={826} y={220} size={20} fill={ink} font={sans} weight={600} anchor="middle">
          1 250 KGS
        </T>
        <rect x="770" y="234" width="112" height="112" rx="10" fill={ink} />
        {qr.split("").map((bit, i) =>
          bit === "1" ? (
            <rect
              key={i}
              x={778 + (i % 8) * 12}
              y={242 + Math.floor(i / 8) * 12}
              width="10"
              height="10"
              rx="1.5"
              fill="#121210"
            />
          ) : null
        )}
        <rect x="764" y="364" width="124" height="34" rx="17" fill={accent} />
        <T x={826} y={385} size={12} fill="#121210" weight={600} anchor="middle">
          Pay
        </T>
      </g>
    </>
  )
}

// SlonExpress: a parcel on its way from China to Bishkek
function Slon({ accent }: { accent: string }) {
  const dots = []
  for (let row = 0; row < 12; row++) {
    for (let col = 0; col < 30; col++) {
      const x = 112 + col * 18
      const y = 96 + row * 30
      // A rough blob of "land" so the map is not an even grid
      const land = Math.sin(col * 0.45 + row * 0.3) + Math.cos(row * 0.6 - col * 0.2) > -0.2
      if (land) dots.push(<circle key={`${row}-${col}`} cx={x} cy={y} r="1.6" fill="#4a4740" />)
    }
  }
  const steps = [
    ["Warehouse · Guangzhou", "done"],
    ["Customs", "done"],
    ["On the way", "now"],
    ["Delivered · Bishkek", "next"],
  ] as const
  return (
    <Window id="slon" url="slonexpress / tracking" accent={accent}>
      {dots}
      <path
        d="M 520 380 C 470 300, 330 300, 210 172"
        fill="none"
        stroke={accent}
        strokeWidth="2.5"
        strokeDasharray="7 7"
        strokeLinecap="round"
      />
      <circle cx="520" cy="380" r="7" fill={panel} stroke={accent} strokeWidth="2.5" />
      <T x={538} y={384} size={11.5} fill={soft}>
        Guangzhou
      </T>
      <circle cx="210" cy="172" r="12" fill={`${accent}33`} />
      <circle cx="210" cy="172" r="6" fill={accent} />
      <T x={228} y={168} size={12.5} fill={ink} weight={600}>
        Bishkek
      </T>
      <T x={228} y={184} size={10} fill={muted}>
        ETA 3 days
      </T>
      <g>
        <circle cx="388" cy="291" r="17" fill={accent} />
        <rect x="379" y="284" width="12" height="11" rx="1.5" fill="#121210" />
        <path d="M 391 287 h 5 l 3 4 v 4 h -8 z" fill="#121210" />
        <circle cx="383" cy="297" r="2.2" fill={accent} stroke="#121210" strokeWidth="1.4" />
        <circle cx="395" cy="297" r="2.2" fill={accent} stroke="#121210" strokeWidth="1.4" />
      </g>

      <rect x="626" y="100" width="218" height="336" rx="14" fill={panel2} stroke={line} />
      <T x={644} y={128} size={10} fill={muted}>
        PARCEL
      </T>
      <T x={644} y={152} size={18} fill={ink} font={sans} weight={600}>
        SX-48213
      </T>
      <Chip x={644} y={164} text="IN TRANSIT" color={accent} />
      <line x1="644" y1="200" x2="826" y2="200" stroke={line} />
      {steps.map(([label, state], i) => {
        const y = 226 + i * 44
        return (
          <g key={label}>
            {i < steps.length - 1 && (
              <line x1="654" y1={y + 8} x2="654" y2={y + 36} stroke={state === "done" ? accent : line} strokeWidth="2" />
            )}
            <circle
              cx="654"
              cy={y}
              r="7"
              fill={state === "next" ? panel2 : accent}
              stroke={state === "next" ? "#4a4740" : accent}
              strokeWidth="2"
            />
            {state === "now" && <circle cx="654" cy={y} r="12" fill="none" stroke={`${accent}66`} strokeWidth="2" />}
            <T x={674} y={y + 4} size={11.5} fill={state === "next" ? muted : ink}>
              {label}
            </T>
          </g>
        )
      })}
      <line x1="644" y1="394" x2="826" y2="394" stroke={line} />
      <T x={644} y={420} size={11} fill={muted}>
        12.4 kg
      </T>
      <T x={826} y={420} size={11} fill={soft} anchor="end">
        3 boxes
      </T>
    </Window>
  )
}

// umrahhajj: pilgrim group applications and their deposits
function Umrah({ accent }: { accent: string }) {
  const rows = [
    ["AK", "Group 12 · Umrah", "14 pilgrims", 100],
    ["BS", "Group 07 · Hajj", "22 pilgrims", 72],
    ["NT", "Group 15 · Umrah", "9 pilgrims", 45],
    ["ZA", "Group 03 · Hajj", "18 pilgrims", 88],
    ["MR", "Group 21 · Umrah", "11 pilgrims", 20],
  ] as const
  const ring = 2 * Math.PI * 38
  return (
    <>
      <Window id="umrah" url="umrahhajj / applications" accent={accent}>
        <T x={124} y={120} size={18} fill={ink} font={sans} weight={600}>
          Applications
        </T>
        <Chip x={124} y={134} text="ALL 128" color={accent} fill />
        <Chip x={196} y={134} text="UMRAH" color={accent} />
        <Chip x={262} y={134} text="HAJJ" color={accent} />
        <Chip x={321} y={134} text="PAID" color={accent} />
        <rect x="600" y="104" width="160" height="26" rx="8" fill={panel2} stroke={line} />
        <T x={614} y={121} size={10.5} fill={muted}>
          Sort: deposit ↓
        </T>
        {rows.map(([initials, group, people, deposit], i) => {
          const y = 172 + i * 54
          return (
            <g key={group}>
              <rect x="116" y={y} width="644" height="46" rx="10" fill={i === 1 ? `${accent}14` : panel2} stroke={i === 1 ? `${accent}66` : line} />
              <circle cx="142" cy={y + 23} r="14" fill={`${accent}2e`} />
              <T x={142} y={y + 27} size={10} fill={accent} anchor="middle" weight={600}>
                {initials}
              </T>
              <T x={166} y={y + 21} size={12} fill={ink}>
                {group}
              </T>
              <T x={166} y={y + 36} size={10} fill={muted}>
                {people}
              </T>
              <rect x="430" y={y + 19} width="220" height="8" rx="4" fill="#2a2925" />
              <rect x="430" y={y + 19} width={2.2 * deposit} height="8" rx="4" fill={accent} opacity={deposit === 100 ? 1 : 0.75} />
              <T x={744} y={y + 27} size={11} fill={deposit === 100 ? accent : soft} anchor="end">
                {deposit}%
              </T>
            </g>
          )
        })}
      </Window>
      <g filter="url(#shadow-umrah)">
        <rect x="716" y="300" width="196" height="132" rx="16" fill={panel2} stroke={`${accent}80`} />
        <circle cx="768" cy="366" r="38" fill="none" stroke="#2a2925" strokeWidth="9" />
        <circle
          cx="768"
          cy="366"
          r="38"
          fill="none"
          stroke={accent}
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={`${ring * 0.72} ${ring}`}
          transform="rotate(-90 768 366)"
        />
        <T x={768} y={372} size={16} fill={ink} font={sans} weight={600} anchor="middle">
          72%
        </T>
        <T x={820} y={350} size={9.5} fill={muted}>
          DEPOSIT
        </T>
        <T x={820} y={372} size={13} fill={ink} weight={600}>
          Group 07
        </T>
        <T x={820} y={390} size={10} fill={soft}>
          16 of 22 paid
        </T>
      </g>
    </>
  )
}

// mancho.school: a course with lessons, and a code review comment
function School({ accent }: { accent: string }) {
  const lessons = [
    ["01", "HTML & CSS", "done"],
    ["02", "JavaScript", "done"],
    ["03", "React", "now"],
    ["04", "TypeScript", "next"],
    ["05", "GraphQL", "next"],
  ] as const
  const keyword = "#c792ea"
  const string = accent
  const code: [string, string][][] = [
    [[keyword, "const "], [ink, "useCourse "], [soft, "= ("], [ink, "id"], [soft, ") => {"]],
    [[keyword, "  const "], [soft, "{ "], [ink, "data"], [soft, " } = "], ["#82aaff", "useQuery"], [soft, "(COURSE, {"]],
    [[ink, "    variables"], [soft, ": { id },"]],
    [[soft, "  })"]],
    [[keyword, "  return "], [ink, "data"], [soft, "?.course"]],
    [[soft, "}"]],
    [],
    [[muted, "// lesson 03 · hooks"]],
    [[keyword, "export default "], [string, "useCourse"]],
  ]
  return (
    <>
      <Window id="school" url="mancho.school / course" accent={accent}>
        <rect x="96" y="80" width="250" height="376" fill={panel2} />
        <line x1="346" y1="80" x2="346" y2="456" stroke={line} />
        <T x={118} y={112} size={10} fill={muted}>
          SOFTWARE ENGINEERING
        </T>
        <T x={118} y={136} size={17} fill={ink} font={sans} weight={600}>
          Frontend course
        </T>
        <rect x="118" y="150" width="206" height="6" rx="3" fill="#2a2925" />
        <rect x="118" y="150" width="132" height="6" rx="3" fill={accent} />
        <T x={324} y={174} size={10} fill={soft} anchor="end">
          64%
        </T>
        {lessons.map(([number, title, state], i) => {
          const y = 192 + i * 46
          return (
            <g key={number}>
              {state === "now" && <rect x="106" y={y} width="230" height="38" rx="9" fill={`${accent}1f`} />}
              <T x={120} y={y + 24} size={10.5} fill={muted}>
                {number}
              </T>
              <T x={148} y={y + 24} size={12} fill={state === "next" ? muted : ink}>
                {title}
              </T>
              <circle
                cx="316"
                cy={y + 19}
                r="8"
                fill={state === "done" ? accent : "none"}
                stroke={state === "next" ? "#4a4740" : accent}
                strokeWidth="2"
              />
              {state === "done" && (
                <path d={`M 312 ${y + 19} l 3 3 l 5 -6`} fill="none" stroke="#121210" strokeWidth="2" strokeLinecap="round" />
              )}
            </g>
          )
        })}

        <rect x="346" y="80" width="518" height="30" fill="#161614" />
        <rect x="346" y="80" width="120" height="30" fill={panel} />
        <line x1="346" y1="109" x2="466" y2="109" stroke={accent} strokeWidth="2" />
        <T x={362} y={99} size={10.5} fill={ink}>
          useCourse.ts
        </T>
        {code.map((parts, row) => (
          <g key={row}>
            <T x={370} y={142 + row * 24} size={11} fill="#4a4740" anchor="end">
              {row + 1}
            </T>
            <text x={388} y={142 + row * 24} fontSize={12} fontFamily={mono}>
              {parts.map(([color, text], i) => (
                <tspan key={i} fill={color} xmlSpace="preserve">
                  {text}
                </tspan>
              ))}
            </text>
          </g>
        ))}
      </Window>
      <g filter="url(#shadow-school)">
        <rect x="560" y="336" width="340" height="96" rx="14" fill={panel2} stroke={`${accent}80`} />
        <circle cx="590" cy="366" r="14" fill={accent} />
        <T x={590} y={370} size={10} fill="#121210" weight={600} anchor="middle">
          AM
        </T>
        <T x={614} y={362} size={11.5} fill={ink} weight={600}>
          Mentor review
        </T>
        <T x={614} y={378} size={10} fill={muted}>
          line 2 · useQuery
        </T>
        <T x={580} y={410} size={12} fill={soft} font={sans}>
          Nice hook. Add a loading state too.
        </T>
        <Chip x={812} y={352} text="APPROVE" color={accent} />
      </g>
    </>
  )
}

const pictures: Record<string, (props: { accent: string }) => ReactNode> = {
  finik: Finik,
  slonexpress: Slon,
  umrahhajj: Umrah,
  "mancho-school": School,
}

export const hasProjectVisual = (slug: string) => Object.hasOwn(pictures, slug)

export function ProjectVisual({ slug, tone, title }: { slug: string; tone: Tone; title: string }) {
  const Picture = hasProjectVisual(slug) ? pictures[slug] : undefined
  if (!Picture) return null
  return (
    <svg
      viewBox="0 0 960 480"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={title}
      className="absolute inset-0 h-full w-full"
    >
      <Picture accent={toneAccent[tone]} />
    </svg>
  )
}
