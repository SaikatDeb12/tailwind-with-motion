import { cn } from "@/lib/utils";
import { LuAtom, LuBox, LuMessageSquareText, LuTimer } from "react-icons/lu";
import { IoCloseOutline } from "react-icons/io5";
import { TbBadgeSd } from "react-icons/tb";

export const Card = () => {
    // similar card component like that in clerk's website
    return (
        <div className="h-screen w-full flex justify-center items-center bg-neutral-50">
            <div
                className={cn(
                    "w-72 min-h-[26rem] rounded-2xl bg-white",
                    "shadow-[0_1px_1px_rgba(0,0,0,0.05),0_4px_6px_rgba(34,42,53,0.04),0_24px_68px_rgba(47,48,55,0.05),0_2px_3px_rgba(0,0,0,0.04)]",
                    "flex flex-col p-4",
                )}
            >
                <h2 className="font-bold text-[12px]">Awesome UI Components</h2>
                <p className="text-[10px] text-neutral-500 mt-2">
                    A collection of beautiful UI components, let's get on with
                    it.
                </p>
                <div className="flex items-center justify-center">
                    <button
                        className={cn(
                            "flex items-center justify-center gap-1 text-[16px] mt-4 rounded-xl px-2 py-1",
                            "shadow-[0_1px_1px_rgba(0,0,0,0.05),0_4px_6px_rgba(34,42,53,0.04),0_24px_68px_rgba(47,48,55,0.05),0_2px_3px_rgba(0,0,0,0.04)]",
                        )}
                    >
                        <TbBadgeSd />
                        <span className={cn("text-[10px] font-medium")}>
                            Awesome
                        </span>
                        <IoCloseOutline className="h-3 w-3 text-neutral-400" />
                    </button>
                </div>
                {/* inner box */}
                <div
                    className={cn(
                        "flex-1 bg-gray-50 rounded-lg mt-4 border border-dashed border-neutral-200 relative",
                    )}
                >
                    {/* use of divider  */}
                    <div className="absolute inset-0 h-full w-full rounded-lg divide-y divide-neutral-200 flex flex-col justify-around">
                        <div className="flex gap-2 p-4">
                            <div
                                className={cn(
                                    "h-7 w-7 flex-shrink-0 bg-gradient-to-br",
                                    "shadow-[0_1px_1px_rgba(0,0,0,0.05),0_4px_6px_rgba(34,42,53,0.04),0_24px_68px_rgba(47,48,55,0.05),0_2px_3px_rgba(0,0,0,0.04)]",
                                    "bg-white rounded-lg flex items-center justify-center",
                                )}
                            >
                                <LuMessageSquareText className="h-3 w-3 text-neutral-600" />
                            </div>
                            <div className="flex flex-col">
                                <p className="text-[8px] font-bold text-neutral-700">
                                    Awesome UI Components
                                </p>
                                <p className="text-[8px] text-neutral-600">
                                    A collection of UI components
                                </p>
                            </div>
                        </div>
                        <div className="flex gap-2 p-4">
                            <div
                                className={cn(
                                    "h-7 w-7 flex-shrink-0 bg-gradient-to-br",
                                    "shadow-[0_1px_1px_rgba(0,0,0,0.05),0_4px_6px_rgba(34,42,53,0.04),0_24px_68px_rgba(47,48,55,0.05),0_2px_3px_rgba(0,0,0,0.04)]",
                                    "bg-white rounded-lg flex items-center justify-center",
                                )}
                            >
                                <LuTimer className="h-3 w-3 text-neutral-600" />
                            </div>
                            <div className="flex flex-col">
                                <p className="text-[8px] font-bold text-neutral-700">
                                    Awesome UI Components
                                </p>
                                <p className="text-[8px] text-neutral-600">
                                    A collection of UI components
                                </p>
                            </div>
                        </div>
                        <div className="flex gap-2 p-4">
                            <div
                                className={cn(
                                    "h-7 w-7 flex-shrink-0 bg-gradient-to-br",
                                    "shadow-[0_1px_1px_rgba(0,0,0,0.05),0_4px_6px_rgba(34,42,53,0.04),0_24px_68px_rgba(47,48,55,0.05),0_2px_3px_rgba(0,0,0,0.04)]",
                                    "bg-white rounded-lg flex items-center justify-center",
                                )}
                            >
                                <LuAtom className="h-3 w-3 text-neutral-600" />
                            </div>
                            <div className="flex flex-col">
                                <p className="text-[8px] font-bold text-neutral-700">
                                    Awesome UI Components
                                </p>
                                <p className="text-[8px] text-neutral-600">
                                    A collection of UI components
                                </p>
                            </div>
                        </div>
                        <div className="flex gap-2 p-4">
                            <div
                                className={cn(
                                    "h-7 w-7 flex-shrink-0 bg-gradient-to-br",
                                    "shadow-[0_1px_1px_rgba(0,0,0,0.05),0_4px_6px_rgba(34,42,53,0.04),0_24px_68px_rgba(47,48,55,0.05),0_2px_3px_rgba(0,0,0,0.04)]",
                                    "bg-white rounded-lg flex items-center justify-center",
                                )}
                            >
                                <LuBox className="h-3 w-3 text-neutral-600" />
                            </div>
                            <div className="flex flex-col">
                                <p className="text-[8px] font-bold text-neutral-700">
                                    Awesome UI Components
                                </p>
                                <p className="text-[8px] text-neutral-600">
                                    A collection of UI components
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
