"use client";

import { useState } from "react";

export default function OrderTime() {
    const [minute, setMinute] = useState(30);
    const instant = new Date(Date.UTC(2025, 11, 31, 15, minute));
    return (
        <>
            <p>슬라이더를 움직여 서울 자정 전후 두 시간의 날짜를 비교해 보세요.</p>
            <input type="range" aria-label="서울 자정 기준 분" min="-60" max="60" value={minute}
                onChange={event => setMinute(Number(event.target.value))} />
            <div className="compare" aria-live="polite">
                {["UTC", "Asia/Seoul"].map(timeZone => (
                    <output key={timeZone}>
                        <strong>{timeZone}</strong>
                        {new Intl.DateTimeFormat("ko-KR", {
                            timeZone, dateStyle: "long", timeStyle: "short",
                        }).format(instant)}
                    </output>
                ))}
            </div>
        </>
    );
}
