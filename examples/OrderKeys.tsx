"use client";

import { useState } from "react";

const orders = [{ id: "A", memo: "문 앞" }, { id: "B", memo: "경비실" }, { id: "C", memo: "직접 전달" }];

// 변경: 동일 데이터를 두 목록에서 렌더링해 key 차이를 비교한다.
export default function OrderKeys() {
    const [start, setStart] = useState(0);
    const [revision, setRevision] = useState(0);
    return (
        <>
            <p>두 목록에서 B의 메모를 바꾼 뒤 첫 주문을 삭제해 보세요. 인덱스를 키로 쓴 쪽은 이전 행의 값을 물려받습니다.</p>
            <div className="compare" key={revision}>
                {["인덱스", "주문 ID"].map(mode => (
                    <fieldset key={mode}>
                        <legend>{mode}</legend>
                        {orders.slice(start).map((order, index) => (
                            <label key={mode === "인덱스" ? index : order.id}>
                                주문 {order.id}<input defaultValue={order.memo} />
                            </label>
                        ))}
                    </fieldset>
                ))}
            </div>
            <button onClick={() => setStart(start + 1)} disabled={start === orders.length - 1}>첫 주문 삭제</button>
            <button onClick={() => { setRevision(revision + 1); setStart(0); }}>처음부터</button>
        </>
    );
}
