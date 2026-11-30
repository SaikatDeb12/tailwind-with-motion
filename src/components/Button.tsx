import "../index.css";
import { motion } from "motion/react";

export function Button() {
    return (
        <div
            className="min-h-screen w-full bg-neutral-900 flex justify-center items-center"
            style={{
                backgroundImage: `radial-gradient(circle at 0.5px 0.5px, rgba(6, 182, 212, 0.2) 0.5px, transparent 0)`,
                backgroundSize: "8px 8px",
                backgroundRepeat: "repeat",
            }}
        >
            <motion.button
                whileHover={{
                    rotateX: 20,
                    rotateY: 20,
                    boxShadow: "4px 0px 10px 0px rgba(8, 112, 184, 0.7)",
                }}
                whileTap={{ y: -10 }}
                style={{ translateZ: 100 }}
                className="group relative cursor-pointer text-neutral-400 px-12 py-4 bg-black rounded-lg shadow-[0px_1px_2px_0px_rgba(255,255,255,0.1)_inset,0px_-1px_2px_0px_rgba(255,255,255,0.1)_inset] transition-colors hover:text-cyan-500"
            >
                Hello
                <span className="absolute inset-x-0 bottom-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent h-px w-3/4 mx-auto" />
                <span className="absolute opacity-0 group-hover:opacity-100 transition-opacity inset-x-0 bottom-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent h-[4px] w-full mx-auto blur-sm" />
            </motion.button>
        </div>
    );
}

// export function Button() {
//     return (
//         <div
//             className="min-h-screen w-full bg-neutral-900 flex justify-center items-center"
//             style={{
//                 backgroundImage: `radial-gradient(circle at 0.5px 0.5px, rgba(6, 182, 212, 0.2) 0.5px, transparent 0)`,
//                 backgroundSize: "8px 8px",
//                 backgroundRepeat: "repeat",
//             }}
//         >
//             <motion.button
//                 initial={{ rotate: 0 }}
//                 // divided into n key-frames
//                 // animate={{ rotate: 20 }}
//                 animate={{ rotate: [0, 20, 0, 10, 0, 5, 0] }}
//                 transition={{ duration: 0.8, ease: "easeInOut" }}
//                 type="button"
//                 className="group relative cursor-pointer text-neutral-400 px-12 py-4 bg-black rounded-lg shadow-[0px_1px_2px_0px_rgba(255,255,255,0.1)_inset,0px_-1px_2px_0px_rgba(255,255,255,0.1)_inset] transition-colors hover:text-neutral-200"
//             >
//                 Hello
//                 <span className="absolute inset-x-0 bottom-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent h-px w-3/4 mx-auto" />
//                 <span className="absolute opacity-0 group-hover:opacity-100 transition-opacity inset-x-0 bottom-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent h-[4px] w-full mx-auto blur-sm" />
//             </motion.button>
//         </div>
//     );
// }

export default Button;
