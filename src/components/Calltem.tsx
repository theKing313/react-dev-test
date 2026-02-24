import React, { useCallback } from "react";
import { useUIStore } from "../store/uiStore";
import type { Call } from "../types";

export const CallItem = React.memo(function CallItem({ call }: { call: Call }) {
  const setSelectedCall = useUIStore((s) => s.setSelectedCall);

  const handleClick = useCallback(() => {
    setSelectedCall(call);
  }, [call, setSelectedCall]);

  return (
    <div onClick={handleClick} className="p-2 border-b cursor-pointer">
      <div>{call.phone}</div>
      <div>{call.status}</div>
    </div>
  );
});
