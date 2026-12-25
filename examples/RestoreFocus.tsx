"use client";

import { useLayoutEffect, useRef, useState } from "react";

const addresses = ["집", "회사", "작업실"];

export default function RestoreFocus() {
    const [items, setItems] = useState(addresses);
    const container = useRef<HTMLDivElement>(null);
    const pending = useRef<number | null>(null);

    useLayoutEffect(() => {
        if (pending.current === null) return;
        const buttons = container.current?.querySelectorAll("button");
        buttons?.[Math.min(pending.current, Math.max(items.length - 1, 0))]?.focus();
        pending.current = null;
    }, [items]);

    return (
        <>
            <p>Tab과 Enter로 한 곳을 지워 보세요. 다음 버튼, 이전 버튼, 마지막에는 복원 버튼으로 포커스가 이동합니다.</p>
            <div ref={container} className="addresses">
                {items.map((item, index) => (
                    <button key={item} onClick={() => {
                        pending.current = index;
                        setItems(items.filter(value => value !== item));
                    }}>{item} 삭제</button>
                ))}
                <button onClick={() => setItems(addresses)}>목록 복원</button>
            </div>
        </>
    );
}
