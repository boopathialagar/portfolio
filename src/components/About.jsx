import { motion } from "framer-motion";

export default function About() {

    const data = [
        {
            name: 'Programming Expertise',
            icon1: './assets/code-icon.png',
            icon2: './assets/code-icon-dark.png',
            description:
                'Proficient in C, Java, and Python with strong foundations in Data Structures, Problem Solving, and Object-Oriented Programming.',
        },
        {
            name: 'Education',
            icon1: './assets/edu-icon.png',
            icon2: './assets/edu-icon-dark.png',
            description:
                'B.Tech in Artificial Intelligence & Data Science with focus on Machine Learning, Databases, and Software Development.',
        },
        {
            name: 'Training & Projects',
            icon1: './assets/project-icon.png',
            icon2: './assets/project-icon-dark.png',
            description:
                'Delivered technical training programs and workshops across multiple engineering colleges, mentoring students through real-world projects.',
        },
    ];

    // container animation (stagger effect)
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.25,
            },
        },
    };

    // item animation
    const item = {
        hidden: { opacity: 0, y: 40 },
        show: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" },
        },
    };

    return (
        <motion.div
            id="about"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={container}
            className="w-full px-[12%] py-10 scroll-mt-20"
        >
            <motion.h4
                variants={item}
                className="text-center mb-2 text-lg font-Ovo"
            >
                Introduction
            </motion.h4>

            <motion.h2
                variants={item}
                className="text-center text-5xl font-Ovo"
            >
                About me
            </motion.h2>

            <div className="flex w-full flex-col lg:flex-row items-center gap-20 my-20">

                {/* Profile Image */}
                <motion.div
                    variants={item}
                    className="max-w-max mx-auto relative top-2"
                >
                    <motion.img
                        src='./assets/user_img.png'
                        alt=""
                        className="w-64 sm:w-80 rounded-full max-w-none"
                        animate={{ y: [0, -12, 0] }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                </motion.div>

                <motion.div variants={item} className="flex-1">
                    <p className="mb-10 max-w-2xl font-Ovo">
                        I am an experienced Technical Trainer with over 2 years of
                        professional expertise in the field. Throughout my career,
                        I have had the privilege of collaborating with prestigious
                        organizations and students, contributing to their success
                        and growth.
                    </p>

                    {/* Cards */}
                    <motion.ul
                        variants={container}
                        className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl"
                    >
                        {data.map((data) => (
                            <motion.li
                                key={data.name}
                                variants={item}
                                whileHover={{
                                    y: -10,
                                    scale: 1.03,
                                }}
                                transition={{ type: "spring", stiffness: 200 }}
                                className="border border-gray-300 dark:border-white/30 rounded-xl p-6 cursor-pointer hover:bg-lightHover dark:hover:bg-darkHover/50 duration-300 hover:shadow-xl"
                            >
                                <motion.img
                                    src={data.icon1}
                                    alt=""
                                    className="w-7 mt-3 dark:hidden"
                                    whileHover={{ rotate: 10, scale: 1.2 }}
                                />

                                <motion.img
                                    src={data.icon2}
                                    alt=""
                                    className="w-7 mt-3 hidden dark:block"
                                    whileHover={{ rotate: 10, scale: 1.2 }}
                                />

                                <h3 className="my-4 font-semibold text-gray-700 dark:text-white">
                                    {data.name}
                                </h3>

                                <p className="text-gray-600 text-sm dark:text-white/80">
                                    {data.description}
                                </p>
                            </motion.li>
                        ))}
                    </motion.ul>
                </motion.div>
            </div>
        </motion.div>
    );
}
