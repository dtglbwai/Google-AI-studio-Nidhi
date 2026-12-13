
import React from 'react';
import { BrainCircuitIcon, DelegationIcon, StrategyPyramidIcon, SettingsIcon } from '../components/icons';
import type { LearningModule } from '../types';

export const LEARNING_MODULES: LearningModule[] = [
  {
    id: 'intro-digital-health',
    title: 'Introduction to Digital Health',
    description: 'Understand the fundamentals and scope of digital health and its key domains.',
    icon: BrainCircuitIcon,
    content: `
# Module 1: Introduction to Digital Health

This module provides a foundational understanding of digital health, its evolution, and its critical role in strengthening health systems.

## Key Learning Objectives
- Define digital health and understand its core components.
- Describe the value proposition of digital health for improving health outcomes.
- Identify the key domains of digital health applications (e.g., mHealth, telehealth, EHRs).
- Recognize the global context and key stakeholders in the digital health ecosystem.

---

## What is Digital Health?
Digital health is a broad, multidisciplinary concept that includes concepts from an intersection between technology, health, healthcare, living, and society to enhance the efficiency of healthcare delivery and to make medicine more personalized and precise. It is the use of information and communication technologies (ICT) for health.

### Core Components:
*   **Electronic Health Records (EHRs):** Digital versions of a patient's paper chart.
*   **Mobile Health (mHealth):** Use of mobile devices to support public health and clinical practice.
*   **Telehealth/Telemedicine:** Delivery of health care services at a distance using technology.
*   **Health Information Systems (HIS):** Systems that capture, store, manage and transmit health-related information.
*   **Big Data and Analytics:** Using large datasets to find patterns and improve health outcomes.
`
  },
  {
    id: 'strategy-governance',
    title: 'Strategy and Governance',
    description: 'Learn about creating national digital health strategies and governance structures.',
    icon: StrategyPyramidIcon,
    content: `
# Module 2: Strategy and Governance

This module focuses on the importance of a national vision and a robust governance framework for a sustainable digital health ecosystem.

## Key Learning Objectives
- Understand the components of a national digital health strategy.
- Appreciate the importance of leadership and governance in digital health initiatives.
- Identify key principles for developing legal and regulatory frameworks.
- Learn about investment planning and financial sustainability for digital health.

---

## National Digital Health Strategy
A national digital health strategy provides a vision and a plan for how a country will use digital technologies to improve health services and outcomes. It ensures that investments are coordinated, aligned with national health priorities, and sustainable over the long term.

### Key Components:
1.  **Vision & Mission:** A clear statement of the desired future state.
2.  **Strategic Objectives:** High-level goals that the strategy aims to achieve.
3.  **Action Plan:** Concrete steps, timelines, and responsibilities.
4.  **Monitoring & Evaluation Framework:** Metrics to track progress and impact.

## Governance
Effective governance is essential for overseeing the implementation of the strategy. This includes:
*   Establishing clear leadership roles (e.g., a national digital health agency).
*   Creating multi-stakeholder committees to ensure broad participation.
*   Developing policies for data privacy, security, and consent.
`
  },
  {
    id: 'standards-interoperability',
    title: 'Standards and Interoperability',
    description: 'Explore the critical role of standards in enabling different health systems to connect.',
    icon: DelegationIcon,
    content: `
# Module 3: Standards and Interoperability

This module covers the technical foundation that allows different digital health systems to communicate and exchange data seamlessly.

## Key Learning Objectives
- Define interoperability and its importance for a connected health ecosystem.
- Identify different types of standards (e.g., data, technical, terminology).
- Understand the role of health information exchanges (HIEs).
- Learn about key international standards like HL7 FHIR, ICD, and SNOMED CT.

---

## What is Interoperability?
Interoperability is the ability of different information systems, devices and applications ('systems') to access, exchange, integrate and cooperatively use data in a coordinated manner, within and across organizational, regional and national boundaries, to provide timely and seamless portability of information and optimize the health of individuals and populations globally.

### Levels of Interoperability:
*   **Foundational:** Allows data exchange from one system to be received by another.
*   **Structural:** Defines the structure or format of data exchange (syntax).
*   **Semantic:** Ensures that the meaning of the data is understood by both systems.

### Key Standards:
*   **HL7 FHIR (Fast Healthcare Interoperability Resources):** A modern standard for exchanging healthcare information electronically.
*   **ICD-11 (International Classification of Diseases):** A global standard for diagnostic health information.
*   **SNOMED CT:** A comprehensive, multilingual clinical healthcare terminology.
`
  },
    {
    id: 'ethics-security',
    title: 'Ethics, Security, and Privacy',
    description: 'Address the ethical considerations, data security, and patient privacy in digital health.',
    icon: SettingsIcon,
    content: `
# Module 4: Ethics, Security, and Privacy

This module explores the critical non-technical aspects of digital health implementation, focusing on building trust and protecting patient rights.

## Key Learning Objectives
- Understand the core ethical principles applicable to digital health.
- Identify key threats to health data security and corresponding mitigation strategies.
- Learn about the principles of data privacy and the importance of patient consent.
- Recognize the legal and regulatory requirements for protecting health information.

---

## Core Ethical Principles
*   **Beneficence:** Digital health solutions should aim to do good and benefit patients.
*   **Non-maleficence:** They should not cause harm.
*   **Autonomy:** Patients should have control over their data and health decisions.
*   **Justice:** The benefits of digital health should be distributed fairly, avoiding digital divides.

## Security vs. Privacy
*   **Security:** Refers to the technical and administrative safeguards put in place to protect health data from unauthorized access, use, disclosure, alteration, or destruction. Examples include encryption, access controls, and firewalls.
*   **Privacy:** Refers to an individual's right to control their personal information. It's about setting the rules for how data is collected, used, and shared.

Strong security is a necessary prerequisite for ensuring privacy.
`
  },
];
