import { motion } from "framer-motion";

export default function Services() {

    const services = [
        {
            name: 'Students Mentored',
            icon: './assets/training-icon.png',
            description:
                'Mentored engineering students and beginners through hands-on coding sessions, improving problem-solving skills and programming confidence.',
            link: '#',
        },
        {
            name: 'Programming & DSA Training',
            icon: './assets/code-icon.png',
            description:
                'Delivered structured training in Python, Java, and Data Structures & Algorithms with real-world examples and practical exercises.',
            link: '#',
        },
        {
            name: 'Interview Preparation & Mentorship',
            icon: './assets/mentor-icon.png',
            description:
                'Guided learners in technical interview preparation, coding strategies, and industry-ready skill development through personalized mentoring.',
            link: '#',
        }
    ];

    // container animation (stagger effect)
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.25
            }
        }
    };

    // card animation
    const item = {
        hidden: { opacity: 0, y: 50 },
        show: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" }
        }
    };

    return (
        <motion.div
            id="services"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={container}
            className="w-full px-[12%] py-10 scroll-mt-20"
        >

            {/* <motion.h4
                variants={item}
                className="text-center mb-2 text-lg font-Ovo"
            >
                What I offer
            </motion.h4> */}

            <motion.h2
                variants={item}
                className="text-center text-5xl font-Ovo"
            >
                My services
            </motion.h2>

            <motion.p
                variants={item}
                className="text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo"
            >
                I help students and professionals build strong programming,
                problem-solving, and industry-ready technical skills through
                practical training and mentorship.
            </motion.p>

            {/* Services Cards */}
            <motion.div
                variants={container}
                className="grid grid-cols-auto gap-6 my-10"
            >
                {services.map((service) => (
                    <motion.div
                        key={service.name}
                        variants={item}
                        whileHover={{
                            y: -12,
                            scale: 1.03
                        }}
                        transition={{ type: "spring", stiffness: 200 }}
                        className="border border-gray-300 dark:border-white/30 rounded-lg px-8 py-12 cursor-pointer hover:bg-lightHover dark:hover:bg-darkHover duration-300 hover:shadow-2xl"
                    >
                        {/* Icon Animation */}
                        <motion.img
                            src={service.icon}
                            alt=""
                            className="w-10"
                            whileHover={{
                                rotate: 10,
                                scale: 1.2
                            }}
                            transition={{ type: "spring", stiffness: 300 }}
                        />

                        <h3 className="text-lg my-4 text-gray-700 dark:text-white">
                            {service.name}
                        </h3>

                        <p className="text-sm text-gray-600 leading-5 dark:text-white/80">
                            {service.description}
                        </p>
                    </motion.div>
                ))}
            </motion.div>

        </motion.div>
    );
}
