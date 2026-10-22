import { motion } from "motion/react";
import { useState, useEffect } from "react";
import '../styles/navbar.css';

const navBar = () => {
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navItems = [
        { label: "Home", href: "#hero" },
        { label: "About", href: "#about" },
        { label: "Skills", href: "#skills" },
        { label: "Projects", href: "#projects" },
        { label: "Security", href: "#security" },
        { label: "Contact", href: "#contact" },
    ];

    return (
        <motion.nav
            initial = {{ y: -100 }}
            animate = {{ y: 0 }}
            className= {`container ${
                scrolled ? "scrolled" : "exposed"
            }`}
        >
            

        </motion.nav>
    );
}