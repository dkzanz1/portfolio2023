import React from "react";
import styles from "./SocialFollow.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLinkedin, faGithub } from "@fortawesome/free-brands-svg-icons";

function SocialFollow() {
  const icons = [
    {
      id: 1,
      href: "https://www.linkedin.com/in/paul-zolik-197898114/",
      icon: faLinkedin,
      label: "LinkedIn",
    },
    {
      id: 2,
      href: "https://github.com/dkzanz1",
      icon: faGithub,
      label: "GitHub",
    },
  ];

  return (
    <>
      <nav className={styles.iconContainer}>
        <h3 className={styles.socialContainerTitle}>Social media Links</h3>
        {icons.map((icon) => (
          <a
            key={icon.id}
            href={icon.href}
            className={styles.socialContainerIconLink}
            aria-label={icon.label} // Accessibility: Provides a label for screen readers
            target="_blank"
            rel="noopener noreferrer" // Standard security for external link
          >
            <FontAwesomeIcon icon={icon.icon} size="2x" />
          </a>
        ))}
      </nav>
    </>
  );
}
export default SocialFollow;
