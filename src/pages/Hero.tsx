import React, { useEffect, useState } from "react";
import { useInView } from "../components/CustomeRef";
import MatrixRain from "../components/MatrixRain";

function Hero() {
  const [ref, inView] = useInView(0.1);
  const [bootLines, setBootLines] = useState<string[]>([]);

  const bootSequence = [
    "$ initializing system...",
    "$ loading kernel modules... [OK]",
    "$ mounting /dev/portfolio... [OK]",
    "$ starting react-daemon... [OK]",
    "$ connecting to node-server:3000... [OK]",
    "$ mysql connection pool: established",
    "$ all systems operational. welcome.",
  ];

  useEffect(() => {
    bootSequence.forEach((line, i) => {
      setTimeout(() => {
        setBootLines((prev) => [...prev, line]);
      }, i * 500);
    });
  }, []);

  return (
    <section className="hero" id="hero" ref={ref}>
      <MatrixRain />
      <div className="scanline" />
      <div className={`hero_content ${inView ? "hero_content--visible" : ""}`}>
        <div className="hero_boot">
          {bootLines.map((line, i) => (
            <div
              key={i}
              className="hero_boot-line"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <span
                className={
                  line?.includes("[OK]")
                    ? "boot-ok"
                    : line?.includes("welcome")
                      ? "boot-welcome"
                      : "boot-cmd"
                }
              >
                {line}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
