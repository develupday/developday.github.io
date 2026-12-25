// 변경: 외부 이미지 요청 없이 표시되는 편집기 일러스트.
export default function CodeArt() {
    return (
        <svg className="art" viewBox="0 0 400 260" aria-hidden="true">
            <defs>
                <pattern id="dots" width="15" height="15" patternUnits="userSpaceOnUse">
                    <circle cx="3" cy="3" r="1.3" fill="#958aff"/>
                </pattern>
                <linearGradient id="screen" x2=".9" y2="1">
                    <stop stopColor="#7260ff"/><stop offset="1" stopColor="#4331cc"/>
                </linearGradient>
            </defs>
            <circle cx="201" cy="135" r="125" fill="url(#dots)" opacity=".6"/>
            <g transform="translate(76 55) rotate(-9 121 82)">
                <rect y="16" width="245" height="160" rx="17" fill="#9990fc" stroke="#5441cf" strokeWidth="2"/>
                <rect width="245" height="160" rx="17" fill="url(#screen)" stroke="#4433ca" strokeWidth="2"/>
                <path d="M0 32h245" stroke="#c5c0ff"/>
                {[19, 32, 45].map(x => <circle key={x} cx={x} cy="16" r="3.5" fill="#e5e1ff"/>)}
                <g fill="none" strokeWidth="7" strokeLinecap="round">
                    <path stroke="#bdb5ff" d="M26 58h43m15 0h22M46 78h66M46 98h23m13 0h40M26 118h15"/>
                    <path stroke="#9cf3e0" d="M121 58h31m-26 20h40m-28 20h53M54 118h37"/>
                </g>
            </g>
            <g transform="translate(243 36) rotate(10 50 40)">
                <rect width="105" height="77" y="6" rx="16" fill="#a69fff" stroke="#4535bf" strokeWidth="2"/>
                <rect width="105" height="77" rx="16" fill="#fbfaff" stroke="#4535bf" strokeWidth="2"/>
                <path d="M34 26 20 39l14 12m36-25 14 13-14 12M59 19 46 58" stroke="#5843de"
                    strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
            </g>
            <g stroke="#2d247d" strokeWidth="3" strokeLinejoin="round">
                <path d="m239 154 78 30-33 11 25 30-16 12-24-32-18 30Z" fill="#302585"/>
                <path d="m239 147 78 30-33 11 25 30-16 12-24-32-18 30Z" fill="#adffe6"/>
            </g>
            <path d="M55 32q0 21 21 21-21 0-21 21 0-21-21-21 21 0 21-21M353 124q0 15 15 15-15 0-15 15 0-15-15-15 15 0 15-15" fill="#8068ff"/>
        </svg>
    );
}
