import { motion } from "framer-motion";

export default function Footer() {

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 30 },
        show: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 }
        }
    };

    return (
        <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={container}
            className="mt-20"
        >
            {/* Top Section */}
            <motion.div variants={item} className="text-center">

                {/* Logo */}
                <motion.a
                    href="#!"
                    whileHover={{ scale: 1.05 }}
                >
                    <motion.img
                        src="/assets/logo.png"
                        alt=""
                        className="w-36 mx-auto mb-2 dark:hidden"
                        animate={{ y: [0, -6, 0] }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />

                    <motion.img
                        src="/assets/logo_dark.png"
                        alt=""
                        className="w-36 mx-auto mb-2 hidden dark:block"
                        animate={{ y: [0, -6, 0] }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                </motion.a>

                {/* Email */}
                <motion.div
                    variants={item}
                    className="w-max flex items-center gap-2 mx-auto group"
                >
                    <img src="./assets/mail_icon.png" alt="" className="w-5 dark:hidden" />
                    <img src="./assets/mail_icon_dark.png" alt="" className="w-5 hidden dark:block" />

                    <a
                        href="mailto:aboopathi41@gmail.com"
                        className="transition duration-300 group-hover:text-purple-500"
                    >
                        aboopathi41@gmail.com
                    </a>
                </motion.div>
            </motion.div>

            {/* Bottom Section */}
            <motion.div
                variants={item}
                className="text-center sm:flex items-center justify-center border-t border-gray-400 mx-[10%] mt-12 py-3"
            >
                <ul className="flex items-center gap-10 justify-center mt-4 sm:mt-0">

                    {[
                        { name: "GitHub", link: "https://github.com/boopathialagar" },
                        { name: "LinkedIn", link: "https://www.linkedin.com/in/boopathi-alagar/" },
                        { name: "Leetcode", link: "https://leetcode.com/u/boopathi_7896/" }
                    ].map((social) => (
                        <motion.li
                            key={social.name}
                            whileHover={{ y: -4, scale: 1.1 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <a
                                href={social.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-purple-500 transition duration-300"
                            >
                                {social.name}
                            </a>
                        </motion.li>
                    ))}

                </ul>
            </motion.div>
        </motion.div>
    );
}
