import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Contact() {

    const [result, setResult] = useState("");
    const [loading, setLoading] = useState(false);

    const onSubmit = async (event) => {
        event.preventDefault();
        setLoading(true);
        setResult("Sending...");

        const formData = new FormData(event.target);
        formData.append("access_key", "a7ee9649-6077-4b3e-bdfd-15e7019970e9");

        try {
            const response = await fetch(
                "https://api.web3forms.com/submit",
                {
                    method: "POST",
                    body: formData,
                }
            );

            const data = await response.json();

            if (data.success) {
                setResult("✅ Message sent successfully!");
                event.target.reset();
            } else {
                setResult("❌ Something went wrong.");
            }
        } catch (error) {
            setResult("⚠️ Network error. Try again.");
        }

        setLoading(false);
    };

    // animation variants
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 40 },
        show: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6 }
        }
    };

    return (
        <motion.div
            id="contact"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={container}
            className="w-full px-[12%] py-10 scroll-mt-20 bg-[url('./assets/footer-bg-color.png')] bg-no-repeat bg-[length:90%_auto] bg-center dark:bg-none"
        >

            <motion.h4 variants={item} className="text-center mb-2 text-lg font-Ovo">
                Connect with me
            </motion.h4>

            <motion.h2 variants={item} className="text-center text-5xl font-Ovo">
                Get in touch
            </motion.h2>

            <motion.p
                variants={item}
                className="text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo"
            >
                I&apos;d love to hear from you! Feel free to send me a message and I’ll get back to you soon.
            </motion.p>

            <motion.form
                variants={container}
                onSubmit={onSubmit}
                className="max-w-2xl mx-auto"
            >
                <input type="hidden" name="subject" value="Portfolio - New Form Submission" />

                <motion.div
                    variants={item}
                    className="grid grid-cols-auto gap-6 mt-10 mb-8"
                >
                    <input
                        type="text"
                        name="name"
                        required
                        placeholder="Enter your name"
                        className="flex-1 px-3 py-2 focus:ring-2 focus:ring-purple-400 outline-none border border-gray-300 dark:border-white/30 rounded-md bg-white dark:bg-darkHover/30"
                    />

                    <input
                        type="email"
                        name="email"
                        required
                        placeholder="Enter your email"
                        className="flex-1 px-3 py-2 focus:ring-2 focus:ring-purple-400 outline-none border border-gray-300 dark:border-white/30 rounded-md bg-white dark:bg-darkHover/30"
                    />
                </motion.div>

                <motion.textarea
                    variants={item}
                    rows="6"
                    name="message"
                    required
                    placeholder="Enter your message"
                    className="w-full px-4 py-2 focus:ring-2 focus:ring-purple-400 outline-none border border-gray-300 dark:border-white/30 rounded-md bg-white mb-6 dark:bg-darkHover/30"
                />

                <motion.div variants={item} className="h-captcha mb-6 max-w-full" data-captcha="true"></motion.div>

                {/* Submit Button */}
                <motion.button
                    type="submit"
                    whileHover={{ scale: 1.07 }}
                    whileTap={{ scale: 0.95 }}
                    disabled={loading}
                    className="py-2 px-8 w-max flex items-center justify-between gap-2 bg-black/80 text-white rounded-full mx-auto hover:bg-black duration-300 dark:bg-transparent dark:border dark:border-white/30 dark:hover:bg-darkHover"
                >
                    {loading ? "Sending..." : "Submit now"}
                    <img src="./assets/right-arrow-white.png" alt="" className="w-4" />
                </motion.button>

                {/* Animated Result Message */}
                <AnimatePresence>
                    {result && (
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="mt-4 text-center"
                        >
                            {result}
                        </motion.p>
                    )}
                </AnimatePresence>

            </motion.form>
        </motion.div>
    );
}
