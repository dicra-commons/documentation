import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';

import styles from './index.module.css';

const highlights = [
  {
    title: 'Policy-ready climate intelligence',
    body: 'Decision support for adaptation planning across districts and sectors.',
  },
  {
    title: 'Unified multi-portal experience',
    body: 'Geospatial, livestock, weather, and climate workflows in one platform.',
  },
  {
    title: 'Open standards and interoperability',
    body: 'API-first design with transparent data and governance principles.',
  },
];

const pillars = [
  {
    title: 'Geospatial',
    body: 'Interactive climate and geospatial layers for exploration and analysis.',
    link: 'docs/core-themes/overview#geospatial',
  },
  {
    title: 'Livestock',
    body: 'Heat impact and district livestock indicators for risk-aware planning.',
    link: 'docs/core-themes/overview#livestock',
  },
  {
    title: 'Weather',
    body: 'Forecasts, advisories, and alerts integrated for operational decisions.',
    link: 'docs/core-themes/overview#weather',
  },
  {
    title: 'Yield Estimation',
    body: 'Multi-season, village-level yield intelligence for planning and insurance.',
    link: 'docs/core-themes/overview#yield-estimation',
  },
  {
    title: 'Climate Dashboard',
    body: 'District-level risk patterns and indicator trends for long-term adaptation.',
    link: 'docs/core-themes/overview#climate-dashboard',
  },
  {
    title: 'PLP',
    body: 'Specialized decision-support workflows for NABARD-linked planning.',
    link: 'docs/core-themes/overview#plp-chatbot',
  },
  {
    title: 'Data Catalogue',
    body: 'Standardized catalog access for data discovery and downloads.',
    link: 'docs/core-themes/overview#data-catalogue',
  },
];

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={styles.hero}>
      <div className={styles.heroGlow} />
      <div className={styles.heroInner}>
        <div className={styles.partnerRow}>
          <div className={styles.partnerLogo}>
            <img src={useBaseUrl('/img/img_2.png')} alt="NABARD" />
          </div>
          <div className={styles.partnerLogo}>
            <img src={useBaseUrl('/img/img.png')} alt="UNDP" />
          </div>
          <div className={styles.partnerLogo}>
            <img src={useBaseUrl('/img/img_1.png')} alt="DiCRA" />
          </div>
        </div>
        <span className={styles.badge}>DiCRA Documentation</span>
        <Heading as="h1" className={styles.heroTitle}>
          {siteConfig.title}
        </Heading>
        <p className={styles.heroSubtitle}>{siteConfig.tagline}</p>
        <div className={styles.heroActions}>
          <Link className="button button--primary button--lg" to="docs">
            Explore docs
          </Link>
        </div>
        <div className={styles.highlightGrid}>
          {highlights.map((item) => (
            <div className={styles.highlightCard} key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="DiCRA Documentation"
      description="Official documentation for DiCRA: Data in Climate Resilient Agriculture.">
      <HomepageHeader />
      <main className={styles.main}>
        <section className={styles.structureSection}>
          <div>
            <Heading as="h2">Documentation structure</Heading>
            <p>
              The documentation is organized to support strategy, operations, and implementation
              workflows for climate-resilient agriculture programs.
            </p>
            <div className={styles.structureList}>
              <div>
                <span>Foundations</span>
                <p>Vision, background, and partner ecosystem.</p>
              </div>
              <div>
                <span>Core Projects</span>
                <p>Geospatial, livestock, weather, yield, climate, PLP, and STAC.</p>
              </div>
              <div>
                <span>User Workflows</span>
                <p>Step-by-step guides for portal usage and interpretation.</p>
              </div>
              <div>
                <span>Technology</span>
                <p>Architecture, APIs, datasets, and methodology.</p>
              </div>
            </div>
          </div>
          <div className={styles.structurePanel}>
            <p className={styles.panelTitle}>Navigation map</p>
            <div className={styles.treeBlock}>
              <div>What is DiCRA</div>
              <div className={styles.treeIndent}>Core Projects</div>
              <div className={styles.treeIndent}>User Guide</div>
              <div className={styles.treeIndent}>Technology</div>
              <div className={styles.treeIndentTwo}>Knowledge Hub</div>
              <div className={styles.treeIndentTwo}>Community Contributions</div>
              <div className={styles.treeIndentThree}>Open Source Standards</div>
            </div>
          </div>
        </section>

        <section className={styles.pillarsSection}>
          <Heading as="h2">Explore core projects</Heading>
          <div className={styles.pillarsGrid}>
            {pillars.map((pillar) => (
              <Link className={styles.pillarCard} to={pillar.link} key={pillar.title}>
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
                <span>Open section →</span>
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.ctaSection}>
          <div>
            <Heading as="h2">Work with DiCRA data</Heading>
            <p>
              Use the technical and user documentation to integrate data, build analyses, and
              contribute findings back to the DiCRA ecosystem.
            </p>
          </div>
          <Link className="button button--primary button--lg" to="docs/core-themes/overview#data-catalogue">
            Review Data Catalogue
          </Link>
        </section>
      </main>
    </Layout>
  );
}
