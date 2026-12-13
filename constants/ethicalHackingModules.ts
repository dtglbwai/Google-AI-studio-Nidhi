
import React from 'react';
import { 
    BrainCircuitIcon, WrenchScrewdriverIcon, DelegationIcon, StrategyPyramidIcon, 
    BuildIcon, RobotIcon, CodeIcon, ShieldIcon 
} from '../components/icons';
// FIX: Corrected import path for LearningModule type
import type { LearningModule } from '../types';

const ROADMAP_IMAGE_1 = "https://scontent.fhyd1-2.fna.fbcdn.net/v/t39.30808-6/438495039_122161401340002512_8283595594002773531_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=5f2048&_nc_ohc=a-H7z1Xg-o8Q7kNvgE86hGz&_nc_ht=scontent.fhyd1-2.fna&oh=00_AYC3z2z8z-K8_F-B0y9p_b9V-Q8w-e1r6s-Z_e3s_h7H_w&oe=669E4F1C";
const ROADMAP_IMAGE_2 = "https://scontent.fhyd1-2.fna.fbcdn.net/v/t39.30808-6/438459439_122161401352002512_2783307584100411132_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=5f2048&_nc_ohc=Q9l_m_g2F_sQ7kNvgG1v3I-&_nc_ht=scontent.fhyd1-2.fna&oh=00_AYD7X-r2Z-y3K8f-j_Z0j-H2T8Z-t-J-N_q_q7J-r-W_w&oe=669E62F4";
const ROADMAP_IMAGE_3 = "https://scontent.fhyd1-1.fna.fbcdn.net/v/t39.30808-6/438458732_122161401362002512_5393273187654763595_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=5f2048&_nc_ohc=L2k3vj3H50MQ7kNvgEa5M93&_nc_ht=scontent.fhyd1-1.fna&oh=00_AYDo8T70v0eKzN015e5hCgYF4rYj2n8pX5-qW80rJc5uHw&oe=669E1475";
const ROADMAP_IMAGE_4 = "https://scontent.fhyd1-1.fna.fbcdn.net/v/t39.30808-6/438491039_122161401370002512_2142618991754020359_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=5f2048&_nc_ohc=f3L5i9z7z-0Q7kNvgH0h-G2&_nc_ht=scontent.fhyd1-1.fna&oh=00_AYAWwM9l-o_8L3yq6yH47w9i-3M6YF-Wc706kF13uN1KJA&oe=669E23D7";


export const ETHICAL_HACKING_MODULES: LearningModule[] = [
  {
    id: 'eh-01',
    title: 'Computer & Internet Fundamentals',
    description: 'The starting point. Understand the basic building blocks of computers and the internet.',
    icon: BrainCircuitIcon,
    content: `
# 1: Computer & Internet Fundamentals

This module covers the absolute basics of computing and the internet.

![Ethical Hacker's Roadmap Part 1](${ROADMAP_IMAGE_1})
`
  },
  {
    id: 'eh-02',
    title: 'Networking Essentials',
    description: 'Learn how devices communicate with each other over networks.',
    icon: DelegationIcon,
    content: `
# 2: Networking Essentials

This module explores the foundational models and protocols of networking.

![Ethical Hacker's Roadmap Part 1](${ROADMAP_IMAGE_1})
`
  },
  {
    id: 'eh-03',
    title: 'Linux & Command Line Basics',
    description: 'Get comfortable in the primary environment for security tools: the Linux command line.',
    icon: CodeIcon,
    content: `
# 3: Linux & Command Line Basics

Proficiency with the command line is a requirement for effective ethical hacking.

![Ethical Hacker's Roadmap Part 1](${ROADMAP_IMAGE_1})
`
  },
  {
    id: 'eh-04',
    title: 'Basic Programming',
    description: 'Learn to automate tasks and understand code by learning a scripting language.',
    icon: CodeIcon,
    content: `
# 4: Basic Programming

Programming allows you to automate repetitive tasks and create custom tools.

![Ethical Hacker's Roadmap Part 1](${ROADMAP_IMAGE_1})
`
  },
  {
    id: 'eh-05',
    title: 'Operating System Internals',
    description: 'Go deeper into how operating systems like Windows and Linux manage resources.',
    icon: BrainCircuitIcon,
    content: `
# 5: Operating System Internals

Understanding OS inner workings is key to finding and exploiting vulnerabilities.

![Ethical Hacker's Roadmap Part 1](${ROADMAP_IMAGE_1})
`
  },
  {
    id: 'eh-06',
    title: 'Web Technologies & HTTP Protocol',
    description: 'Learn the technologies that power the modern web, a primary target for hackers.',
    icon: WrenchScrewdriverIcon,
    content: `
# 6: Web Technologies & HTTP Protocol

This module breaks down the components that make the web work.

![Ethical Hacker's Roadmap Part 2](${ROADMAP_IMAGE_2})
`
  },
  {
    id: 'eh-07',
    title: 'Setup Lab Environment',
    description: 'Create a safe, isolated environment to practice your hacking skills legally.',
    icon: BuildIcon,
    content: `
# 7: Setup Lab Environment

Create a virtual lab where you can practice safely and legally.

![Ethical Hacker's Roadmap Part 2](${ROADMAP_IMAGE_2})
`
  },
  {
    id: 'eh-08',
    title: 'Introduction to Ethical Cybersecurity',
    description: 'Formalize your understanding of the phases and principles of ethical hacking.',
    icon: ShieldIcon,
    content: `
# 8: Introduction to Ethical Cybersecurity

This module introduces the formal methodology of ethical hacking.

![Ethical Hacker's Roadmap Part 2](${ROADMAP_IMAGE_2})
`
  },
  {
    id: 'eh-09',
    title: 'Information Gathering',
    description: 'The first phase: Learn to gather intelligence about your target passively and actively.',
    icon: WrenchScrewdriverIcon,
    content: `
# 9: Information Gathering (Reconnaissance)

This is one of the most important phases of any security assessment.

![Ethical Hacker's Roadmap Part 2](${ROADMAP_IMAGE_2})
`
  },
  {
    id: 'eh-10',
    title: 'Network Scanning',
    description: 'Actively probe a target network to discover live hosts, open ports, and running services.',
    icon: WrenchScrewdriverIcon,
    content: `
# 10: Network Scanning

The scanning phase involves actively probing targets to gather specific information.

![Ethical Hacker's Roadmap Part 2](${ROADMAP_IMAGE_2})
`
  },
  {
    id: 'eh-11',
    title: 'Enumeration Techniques',
    description: 'Extract detailed information like usernames, network shares, and services from a target.',
    icon: WrenchScrewdriverIcon,
    content: `
# 11: Enumeration Techniques

Enumeration is the process of extracting detailed information to find potential attack vectors.

![Ethical Hacker's Roadmap Part 3](${ROADMAP_IMAGE_3})
`
  },
  {
    id: 'eh-12',
    title: 'Vulnerability Assessment Tools',
    description: 'Use automated tools to scan systems for known vulnerabilities.',
    icon: RobotIcon,
    content: `
# 12: Vulnerability Assessment Tools

Use automated tools to compare a target against a database of known vulnerabilities.

![Ethical Hacker's Roadmap Part 3](${ROADMAP_IMAGE_3})
`
  },
  {
    id: 'eh-13',
    title: 'System Security Testing',
    description: 'The process of actively trying to "gain access" by exploiting identified vulnerabilities.',
    icon: ShieldIcon,
    content: `
# 13: System Security Testing (Exploitation)

This is where the "hacking" happens, attempting to exploit a vulnerability to gain access.

![Ethical Hacker's Roadmap Part 3](${ROADMAP_IMAGE_3})
`
  },
  {
    id: 'eh-14',
    title: 'Malware Concepts & Prevention',
    description: 'Understand different types of malicious software and how they work.',
    icon: RobotIcon,
    content: `
# 14: Malware Concepts & Prevention

Understanding how malware works is key to both using it and defending against it.

![Ethical Hacker's Roadmap Part 3](${ROADMAP_IMAGE_3})
`
  },
  {
    id: 'eh-15',
    title: 'Network Monitoring & Packet Analysis',
    description: 'Learn to capture and analyze network traffic to understand communications.',
    icon: DelegationIcon,
    content: `
# 15: Network Monitoring & Packet Analysis

Packet analysis is the art of capturing and dissecting network traffic.

![Ethical Hacker's Roadmap Part 3](${ROADMAP_IMAGE_3})
`
  },
  {
    id: 'eh-16',
    title: 'Social Engineering Awareness',
    description: 'Exploiting the weakest link: human psychology.',
    icon: BrainCircuitIcon,
    content: `
# 16: Social Engineering Awareness

Social engineering is the art of human hacking, often the easiest way into a secure system.

![Ethical Hacker's Roadmap Part 4](${ROADMAP_IMAGE_4})
`
  },
  {
    id: 'eh-17',
    title: 'Service Disruption Testing',
    description: 'Understand and test for Denial of Service (DoS) vulnerabilities.',
    icon: ShieldIcon,
    content: `
# 17: Service Disruption Testing

DoS attacks aim to make a service unavailable. Ethical hackers test for these vulnerabilities.

![Ethical Hacker's Roadmap Part 4](${ROADMAP_IMAGE_4})
`
  },
  {
    id: 'eh-18',
    title: 'Session Security & Spoofing',
    description: 'Learn techniques to hijack user sessions and impersonate other devices.',
    icon: WrenchScrewdriverIcon,
    content: `
# 18: Session Security & Spoofing

Hijacking a user session can grant an attacker access without needing a password.

![Ethical Hacker's Roadmap Part 4](${ROADMAP_IMAGE_4})
`
  },
  {
    id: 'eh-19',
    title: 'Web App Testing',
    description: 'Focus on finding vulnerabilities specific to web applications, like the OWASP Top 10.',
    icon: WrenchScrewdriverIcon,
    content: `
# 19: Web App Testing

This module focuses on the specific methodologies for web application security.

![Ethical Hacker's Roadmap Part 4](${ROADMAP_IMAGE_4})
`
  },
  {
    id: 'eh-20',
    title: 'Wireless Network Security',
    description: 'Learn the techniques to test and secure Wi-Fi networks.',
    icon: WrenchScrewdriverIcon,
    content: `
# 20: Wireless Network Security

Wireless networks are everywhere, and they represent a unique attack vector.

![Ethical Hacker's Roadmap Part 4](${ROADMAP_IMAGE_4})
`
  },
  {
    id: 'eh-21-sola-security',
    title: 'Sola.Security Platform',
    description: 'Explore Sola.Security for hands-on cybersecurity training and practical labs across various domains.',
    icon: ShieldIcon,
    content: `
# Sola.Security: Hands-On Cybersecurity Training

This module introduces [Sola.Security](https://sola.security), a platform dedicated to providing practical, hands-on training for cybersecurity professionals and enthusiasts.

## What is Sola.Security?

Sola.Security is an online learning platform that focuses on real-world cybersecurity skills. It moves beyond theory by offering interactive labs and challenges that simulate actual security scenarios. It's an excellent resource for anyone on the ethical hacking path who wants to apply their knowledge.

### Key Features:
*   **Practical Labs:** Engage with hands-on labs covering topics like penetration testing, web security, reverse engineering, and more.
*   **Real-World Scenarios:** The challenges are designed to mimic the problems and systems you would encounter in a professional security role.
*   **Skill Development:** Build and hone practical skills that are directly applicable to cybersecurity jobs.
*   **Continuous Learning:** The platform is regularly updated with new labs and content to keep your skills sharp.

---

## How to Get Started

1.  **Visit the website:** [https://sola.security](https://sola.security)
2.  **Explore the Labs:** Browse the available labs and challenges to find topics that interest you or align with your learning goals.
3.  **Start Hacking (Ethically):** Dive into the labs and start applying your knowledge in a safe and controlled environment.

For aspiring ethical hackers, platforms like Sola.Security are invaluable for bridging the gap between theoretical knowledge and practical application.
`
  },
];